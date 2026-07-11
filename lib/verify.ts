import { randomBytes, createHash } from "crypto";

/** Verification links are valid for 24 hours. */
export const VERIFY_TTL_MS = 24 * 60 * 60 * 1000;

/** Only the SHA-256 hash of the token is stored; the raw token lives only in the email link. */
export function sha256Token(token: string): string {
  return createHash("sha256").update(token).digest("hex");
}

export function issueVerificationToken(): {
  token: string;
  hash: string;
  expiresAt: Date;
} {
  const token = randomBytes(32).toString("hex"); // 64 hex chars, unguessable
  return {
    token,
    hash: sha256Token(token),
    expiresAt: new Date(Date.now() + VERIFY_TTL_MS),
  };
}

/** Build the verification URL from APP_URL when configured, else the request origin. */
export function verificationLink(origin: string, token: string): string {
  const base = process.env.APP_URL?.replace(/\/$/, "");
  return `${base || origin}/verify?token=${token}`;
}
