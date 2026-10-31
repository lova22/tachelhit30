// Content manager API for the suggestions and reports.
//   GET  /api/dict-feedback-admin?status=new|done|dismissed|all -> { counts, rows }
//   POST /api/dict-feedback-admin { action:'status', id, status:'new'|'done'|'dismissed' }
import { requireAdminWrite } from '../_lib/content-access.js';
export async function onRequestGet({ request, env }) {
  const blocked = await requireAdminWrite(env, request); if (blocked) return blocked;
  const status = new URL(request.url).searchParams.get('status') || 'new';
  const counts = { new: 0, done: 0, dismissed: 0 };
  (await env.DB.prepare('SELECT status, COUNT(*) n FROM dictionary_feedback GROUP BY status').all()).results.forEach(r => { counts[r.status] = r.n; });
  const where = ['new', 'done', 'dismissed'].includes(status) ? 'WHERE status = ?1' : '';
  const st = env.DB.prepare(`SELECT id, kind, slug, word, text, email, status, created_at FROM dictionary_feedback ${where} ORDER BY created_at DESC LIMIT 200`);
  const { results } = await (where ? st.bind(status) : st).all();
  return Response.json({ counts, rows: results });
}
export async function onRequestPost({ request, env }) {
  const blocked = await requireAdminWrite(env, request); if (blocked) return blocked;
  let b; try { b = await request.json(); } catch { return Response.json({ error: 'bad input' }, { status: 400 }); }
  if (b.action !== 'status' || !['new', 'done', 'dismissed'].includes(b.status)) return Response.json({ error: 'bad input' }, { status: 400 });
  await env.DB.prepare('UPDATE dictionary_feedback SET status = ?1, updated_at = ?2 WHERE id = ?3').bind(b.status, Date.now(), String(b.id || '')).run();
  return Response.json({ ok: true });
}
