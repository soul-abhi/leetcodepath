import { NextRequest, NextResponse } from "next/server";
import { query } from "@/lib/db";
import { authSchema } from "@/lib/validation";
import { hashPassword } from "@/lib/auth";
import { issueVerificationToken, verificationLink } from "@/lib/verify";
import { sendVerificationEmail } from "@/lib/email";
import { rateLimit } from "@/lib/rateLimit";

export const dynamic = "force-dynamic";

export async function POST(req: NextRequest) {
  const ip =
    req.headers.get("x-forwarded-for")?.split(",")[0]?.trim() || "local";
  if (!rateLimit(`signup:${ip}`, 10, 60_000)) {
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

  const parsed = authSchema.safeParse(body);
  if (!parsed.success) {
    return NextResponse.json(
      { error: "Enter a valid email and a password of 8-128 characters." },
      { status: 400 }
    );
  }
  const { email, password } = parsed.data;

  const existing = await query<{ id: string }>`
    SELECT id FROM users WHERE email = ${email}
  `;
  if (existing.length > 0) {
    return NextResponse.json(
      { error: "An account with this email already exists." },
      { status: 409 }
    );
  }

  const passwordHash = await hashPassword(password);
  const rows = await query<{ id: string; email: string }>`
    INSERT INTO users (email, password_hash)
    VALUES (${email}, ${passwordHash})
    RETURNING id, email
  `;
  const user = rows[0];

  // Issue a single-use, time-limited verification token (store only its hash).
  const { token, hash, expiresAt } = issueVerificationToken();
  await query`
    UPDATE users
    SET email_verify_token = ${hash}, email_verify_expires_at = ${expiresAt}
    WHERE id = ${user.id}
  `;

  // No session is created: the account stays unverified and cannot log in yet.
  await sendVerificationEmail(user.email, verificationLink(req.nextUrl.origin, token));

  return NextResponse.json(
    {
      message: "Check your email to verify your account before logging in.",
      email: user.email,
    },
    { status: 201 }
  );
}
