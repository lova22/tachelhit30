// GET  /api/state -> { state: {...} | null, updatedAt }
// PUT/POST /api/state -> { state } : stores the member's study state (cards, certificates, points, streak, activity).
// The browser merges before it saves, so this endpoint only checks shape and size.
import { getUserId } from '../_lib/auth.js';

const MAX = 400000;
const isObj = v => v && typeof v === 'object' && !Array.isArray(v);

export async function onRequestGet({ request, env }) {
  const uid = await getUserId(request, env);
  if (!uid) return Response.json({ error: 'unauthorized' }, { status: 401, headers: { 'Cache-Control': 'no-store' } });
  const row = await env.DB.prepare('SELECT data, updated_at FROM user_state WHERE user_id = ?1').bind(uid).first();
  let state = null;
  if (row) { try { state = JSON.parse(row.data); } catch { state = null; } }
  return Response.json({ state, updatedAt: row ? row.updated_at : 0 }, { headers: { 'Cache-Control': 'no-store' } });
}

export async function onRequestPost({ request, env }) {
  const uid = await getUserId(request, env);
  if (!uid) return Response.json({ error: 'unauthorized' }, { status: 401 });
  const origin = request.headers.get('Origin');
  if (origin && origin !== new URL(request.url).origin) return Response.json({ error: 'forbidden' }, { status: 403 });
  const text = await request.text();
  if (text.length > MAX) return Response.json({ error: 'too large' }, { status: 413 });
  let body;
  try { body = JSON.parse(text); } catch { return Response.json({ error: 'bad input' }, { status: 400 }); }
  const s = body && body.state;
  if (!isObj(s)) return Response.json({ error: 'bad input' }, { status: 400 });
  const keep = {
    cards: isObj(s.cards) ? s.cards : {},
    certs: isObj(s.certs) ? s.certs : {},
    activity: isObj(s.activity) ? s.activity : {},
    rate: isObj(s.rate) ? s.rate : {},
    xp: Number.isFinite(s.xp) ? s.xp : 0,
    streak: isObj(s.streak) ? s.streak : { n: 0, last: '' },
    goal: Number.isInteger(s.goal) && s.goal >= 0 && s.goal <= 3 ? s.goal : 0,
  };
  const now = Date.now();
  await env.DB.prepare('INSERT INTO user_state (user_id, data, updated_at) VALUES (?1,?2,?3) ON CONFLICT(user_id) DO UPDATE SET data=?2, updated_at=?3')
    .bind(uid, JSON.stringify(keep), now).run();
  return Response.json({ ok: true, updatedAt: now });
}
