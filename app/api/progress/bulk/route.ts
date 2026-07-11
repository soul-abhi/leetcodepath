import { NextRequest, NextResponse } from "next/server";
import { query } from "@/lib/db";
import { progressBulkSchema } from "@/lib/validation";
import { getSession, assertCsrf } from "@/lib/auth";

export const dynamic = "force-dynamic";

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

  const parsed = progressBulkSchema.safeParse(body);
  if (!parsed.success) {
    return NextResponse.json({ error: "Invalid bulk payload." }, { status: 400 });
  }
  const { updates } = parsed.data;

  for (const u of updates) {
    await query<{ question_id: number; solved: boolean }>`
      INSERT INTO user_progress (user_id, question_id, solved, attempts, last_solved_at)
      VALUES (${session.id}, ${u.questionId}, ${u.solved}, 1, ${u.solved ? new Date() : null})
      ON CONFLICT (user_id, question_id) DO UPDATE SET
        solved = EXCLUDED.solved,
        last_solved_at = CASE WHEN EXCLUDED.solved THEN now() ELSE user_progress.last_solved_at END,
        updated_at = now()
    `;
  }

  return NextResponse.json({ ok: true });
}
