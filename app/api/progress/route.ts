import { NextRequest, NextResponse } from "next/server";
import { query } from "@/lib/db";
import { progressSchema } from "@/lib/validation";
import { getSession, assertCsrf } from "@/lib/auth";

export const dynamic = "force-dynamic";

export async function GET() {
  const session = await getSession();
  if (!session) {
    return NextResponse.json({ error: "Not authenticated." }, { status: 401 });
  }

  const rows = await query<{ question_id: number; solved: boolean }>`
    SELECT question_id, solved FROM user_progress WHERE user_id = ${session.id}
  `;

  const solved: Record<number, true> = {};
  for (const r of rows) {
    if (r.solved) solved[r.question_id] = true;
  }
  return NextResponse.json({ solved });
}

export async function POST(req: NextRequest) {
  const session = await getSession();
  if (!session) {
    return NextResponse.json({ error: "Not authenticated." }, { status: 401 });
  }
  if (!assertCsrf(session, req)) {
    return NextResponse.json(
      { error: "Invalid or missing CSRF token." },
      { status: 403 }
    );
  }

  let body: unknown;
  try {
    body = await req.json();
  } catch {
    return NextResponse.json({ error: "Invalid request body." }, { status: 400 });
  }

  const parsed = progressSchema.safeParse(body);
  if (!parsed.success) {
    return NextResponse.json({ error: "Invalid progress payload." }, { status: 400 });
  }
  const { questionId, solved } = parsed.data;

  const rows = await query<{ question_id: number; solved: boolean }>`
    INSERT INTO user_progress (user_id, question_id, solved, attempts, last_solved_at)
    VALUES (${session.id}, ${questionId}, ${solved}, 1, ${solved ? new Date() : null})
    ON CONFLICT (user_id, question_id) DO UPDATE SET
      solved = EXCLUDED.solved,
      attempts = user_progress.attempts + 1,
      last_solved_at = CASE WHEN EXCLUDED.solved THEN now() ELSE user_progress.last_solved_at END,
      updated_at = now()
    RETURNING question_id, solved
  `;
  const row = rows[0];
  return NextResponse.json({ questionId: row.question_id, solved: row.solved });
}
