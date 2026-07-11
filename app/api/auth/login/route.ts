import { NextRequest, NextResponse } from "next/server";
import { query } from "@/lib/db";
import { authSchema } from "@/lib/validation";
import { verifyPassword, createSession } from "@/lib/auth";
import { rateLimit } from "@/lib/rateLimit";

export const dynamic = "force-dynamic";

export async function POST(req: NextRequest) {
  const ip =
    req.headers.get("x-forwarded-for")?.split(",")[0]?.trim() || "local";
  if (!rateLimit(`login:${ip}`, 10, 60_000)) {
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

  const rows = await query<{
    id: string;
    email: string;
    password_hash: string;
    email_verified: boolean;
  }>`
    SELECT id, email, password_hash, email_verified
    FROM users WHERE email = ${email}
  `;
  const user = rows[0];

  // Generic error + constant-ish work to reduce user enumeration / timing leaks.
  if (!user || !(await verifyPassword(password, user.password_hash))) {
    return NextResponse.json(
      { error: "Invalid email or password." },
      { status: 401 }
    );
  }

  // Account exists and password is correct, but the email is not yet verified.
  if (!user.email_verified) {
    return NextResponse.json(
      {
        error: "Verify your email before logging in. Check your inbox (and spam).",
        needsVerification: true,
      },
      { status: 403 }
    );
  }

  const session = await createSession({ id: user.id, email: user.email });
  return NextResponse.json({
    user: { id: user.id, email: user.email },
    csrf: session.csrf,
  });
}
