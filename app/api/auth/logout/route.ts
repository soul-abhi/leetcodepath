import { NextResponse } from "next/server";
import { SESSION_COOKIE } from "@/lib/auth";

export const dynamic = "force-dynamic";

export async function POST() {
  // Clear the session by expiring the cookie on the response itself. Setting
  // it via `cookies().delete()` does not reliably emit a Set-Cookie from a
  // Route Handler, so we attach the deletion to the NextResponse directly.
  const res = NextResponse.json({ ok: true });
  res.cookies.set(SESSION_COOKIE, "", { path: "/", maxAge: 0 });
  return res;
}
