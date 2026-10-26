// GET  /api/progress -> the signed-in member's completed lessons
// POST /api/progress -> { lessonId, score }  or  { items: [{ lessonId, score, at? }] } (bulk sync after login)
import { getUserId } from '../_lib/auth.js';

const okScore = s => Number.isInteger(s) && s >= 0 && s <= 100;

export async function onRequestGet({ request, env }) {
  const uid = await getUserId(request, env);
  if (!uid) return Response.json({ error: 'unauthorized' }, { status: 401 });
  const { results } = await env.DB.prepare('SELECT lesson_id, score, completed_at FROM progress WHERE user_id = ?').bind(uid).all();
  return Response.json({ progress: results });
}

export async function onRequestPost({ request, env }) {
  const uid = await getUserId(request, env);
  if (!uid) return Response.json({ error: 'unauthorized' }, { status: 401 });
  let body;
  try { body = await request.json(); } catch { return Response.json({ error: 'bad input' }, { status: 400 }); }
  const items = Array.isArray(body.items) ? body.items : [body];
  if (items.length < 1 || items.length > 200) return Response.json({ error: 'bad input' }, { status: 400 });
  const now = Date.now();
  for (const it of items) if (typeof it.lessonId !== 'string' || !okScore(it.score)) return Response.json({ error: 'bad input' }, { status: 400 });
  // Only known lessons are stored, so a client cannot fill the table with junk ids.
  const ids = items.map(it => it.lessonId);
  const known = new Set((await env.DB.prepare(`SELECT id FROM lessons WHERE id IN (${ids.map(() => '?').join(',')})`).bind(...ids).all()).results.map(r => r.id));
  const stmt = env.DB.prepare('INSERT INTO progress (user_id, lesson_id, score, completed_at) VALUES (?1,?2,?3,?4) ON CONFLICT(user_id, lesson_id) DO UPDATE SET score=MAX(score, ?3), completed_at=MAX(completed_at, ?4)');
  const batch = items.filter(it => known.has(it.lessonId))
    .map(it => stmt.bind(uid, it.lessonId, it.score, Number.isFinite(it.at) && it.at > 0 && it.at <= now ? it.at : now));
  if (batch.length) await env.DB.batch(batch);
  return Response.json({ ok: true, saved: batch.length, skipped: items.length - batch.length });
}
