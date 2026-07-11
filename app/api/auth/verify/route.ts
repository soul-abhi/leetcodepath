import { NextRequest, NextResponse } from "next/server";
import { query } from "@/lib/db";
import { sha256Token } from "@/lib/verify";
import { rateLimit } from "@/lib/rateLimit";

export const dynamic = "force-dynamic";

const TOKEN_RE = /^[a-f0-9]{64}$/;

export async function POST(req: NextRequest) {
  const ip =
    req.headers.get("x-forwarded-for")?.split(",")[0]?.trim() || "local";
  if (!rateLimit(`verify:${ip}`, 20, 60_000)) {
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

  const token = (body as { token?: unknown })?.token;
  if (typeof token !== "string" || !TOKEN_RE.test(token)) {
    return NextResponse.json(
      { error: "This verification link is invalid or has expired." },
      { status: 400 }
    );
  }

  const hash = sha256Token(token);
  const rows = await query<{ id: string }>`
    UPDATE users
    SET email_verified = true,
        email_verify_token = NULL,
        email_verify_expires_at = NULL,
        updated_at = now()
    WHERE email_verify_token = ${hash}
      AND email_verify_expires_at > now()
    RETURNING id
  `;

  if (rows.length === 0) {
    return NextResponse.json(
      { error: "This verification link is invalid or has expired." },
      { status: 400 }
    );
  }

  return NextResponse.json({ ok: true });
}
