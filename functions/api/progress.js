// GET /api/progress  -> the signed-in member's completed lessons
// POST /api/progress -> { lessonId, score }
// TODO(phase 2): replace getUserId with Better Auth session lookup.
async function getUserId(request, env) {
  // Placeholder: refuse everything until auth is wired. Never trust a client-sent user id.
  return null;
}
export async function onRequestGet({ request, env }) {
  const uid = await getUserId(request, env);
  if (!uid) return Response.json({ error: 'unauthorized' }, { status: 401 });
  const { results } = await env.DB.prepare('SELECT lesson_id, score, completed_at FROM progress WHERE user_id = ?').bind(uid).all();
  return Response.json({ progress: results });
}
export async function onRequestPost({ request, env }) {
  const uid = await getUserId(request, env);
  if (!uid) return Response.json({ error: 'unauthorized' }, { status: 401 });
  const { lessonId, score } = await request.json();
  if (typeof lessonId !== 'string' || !Number.isInteger(score) || score < 0 || score > 100)
    return Response.json({ error: 'bad input' }, { status: 400 });
  await env.DB.prepare('INSERT INTO progress (user_id, lesson_id, score, completed_at) VALUES (?1,?2,?3,?4) ON CONFLICT(user_id, lesson_id) DO UPDATE SET score=MAX(score, ?3), completed_at=?4')
    .bind(uid, lessonId, score, Date.now()).run();
  return Response.json({ ok: true });
}
