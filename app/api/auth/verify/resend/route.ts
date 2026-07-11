import { NextRequest, NextResponse } from "next/server";
import { query } from "@/lib/db";
import { authSchema } from "@/lib/validation";
import { issueVerificationToken, verificationLink } from "@/lib/verify";
import { sendVerificationEmail } from "@/lib/email";
import { rateLimit } from "@/lib/rateLimit";

export const dynamic = "force-dynamic";

export async function POST(req: NextRequest) {
  const ip =
    req.headers.get("x-forwarded-for")?.split(",")[0]?.trim() || "local";
  if (!rateLimit(`resend:${ip}`, 5, 60_000)) {
    return NextResponse.json(
      { error: "Too many attempts. Please try again later." },
      { status: 429 }
    );
  }

  let body: unknown;
  try {
    body = await req.json();
  } catch {
    return NextResponse.json({ error: "Invalid request body." }, { status: 400 });
  }

  const parsed = authSchema.pick({ email: true }).safeParse(body);
  if (!parsed.success) {
    return NextResponse.json({ error: "Enter a valid email." }, { status: 400 });
  }
  const { email } = parsed.data;

  // Generic response regardless of outcome to avoid account enumeration.
  const message =
    "If that email is registered and unverified, we just sent a new link.";

  const rows = await query<{ id: string; email: string; email_verified: boolean }>`
    SELECT id, email, email_verified FROM users WHERE email = ${email}
  `;
  const user = rows[0];

  if (user && !user.email_verified) {
    const { token, hash, expiresAt } = issueVerificationToken();
    await query`
      UPDATE users
      SET email_verify_token = ${hash}, email_verify_expires_at = ${expiresAt}
      WHERE id = ${user.id}
    `;
    await sendVerificationEmail(user.email, verificationLink(req.nextUrl.origin, token));
  }

  return NextResponse.json({ message });
}
