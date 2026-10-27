// Content manager API for translation requests (verified email in ADMIN_EMAILS, or Authorization: Bearer <ADMIN_TOKEN>).
//   GET  /api/translation-admin?status=all|new|...        -> { counts, rows }
//   GET  /api/translation-admin?file=<id>                 -> the attached file (download)
//   POST /api/translation-admin { action:'update', id, status?, quote?, note? }
//   POST /api/translation-admin { action:'cleanup' }      -> deletes files of delivered/declined requests older than 30 days
//   DELETE /api/translation-admin?id=<id>                 -> deletes the request and its file
import { requireAdminWrite } from '../_lib/content-access.js';
import { STATUSES } from '../_lib/translation.js';
const DAY = 86400000;

export async function onRequestGet({ request, env }) {
  const blocked = await requireAdminWrite(env, request); if (blocked) return blocked;
  const u = new URL(request.url);
  const fileId = u.searchParams.get('file');
  if (fileId) {
    const r = await env.DB.prepare('SELECT file_key, file_name FROM translation_requests WHERE id = ?1').bind(fileId).first();
    if (!r || !r.file_key || !env.FILES) return new Response('not found', { status: 404 });
    const o = await env.FILES.get(r.file_key); if (!o) return new Response('not found', { status: 404 });
    return new Response(o.body, { headers: { 'Content-Type': o.httpMetadata?.contentType || 'application/octet-stream', 'Content-Disposition': 'attachment; filename="' + r.file_name.replace(/"/g, '') + '"', 'Cache-Control': 'no-store' } });
  }
  const status = u.searchParams.get('status') || 'all';
  const cs = await env.DB.prepare('SELECT status, count(*) n FROM translation_requests GROUP BY status').all();
  const counts = { all: 0 }; cs.results.forEach(r => { counts[r.status] = r.n; counts.all += r.n; });
  const q = STATUSES.includes(status)
    ? env.DB.prepare('SELECT id,name,email,from_lang,to_lang,kind,deadline,purpose,body,file_name,status,quote,note,created_at FROM translation_requests WHERE status = ?1 ORDER BY created_at DESC LIMIT 200').bind(status)
    : env.DB.prepare('SELECT id,name,email,from_lang,to_lang,kind,deadline,purpose,body,file_name,status,quote,note,created_at FROM translation_requests ORDER BY created_at DESC LIMIT 200');
  const { results } = await q.all();
  return Response.json({ counts, rows: results }, { headers: { 'Cache-Control': 'no-store' } });
}

async function dropFile(env, key) { if (key && env.FILES) { try { await env.FILES.delete(key); } catch (e) {} } }

export async function onRequestPost({ request, env }) {
  const blocked = await requireAdminWrite(env, request); if (blocked) return blocked;
  let b; try { b = await request.json(); } catch { return Response.json({ error: 'bad input' }, { status: 400 }); }
  if (b.action === 'update') {
    const r = await env.DB.prepare('SELECT id FROM translation_requests WHERE id = ?1').bind(String(b.id || '')).first();
    if (!r) return Response.json({ error: 'not found' }, { status: 404 });
    const status = STATUSES.includes(b.status) ? b.status : null;
    await env.DB.prepare('UPDATE translation_requests SET status = COALESCE(?2, status), quote = COALESCE(?3, quote), note = COALESCE(?4, note), updated_at = ?5 WHERE id = ?1')
      .bind(r.id, status, b.quote == null ? null : String(b.quote).slice(0, 200), b.note == null ? null : String(b.note).slice(0, 1000), Date.now()).run();
    return Response.json({ ok: true });
  }
  if (b.action === 'cleanup') {
    const { results } = await env.DB.prepare("SELECT id, file_key FROM translation_requests WHERE file_key != '' AND status IN ('delivered','declined') AND updated_at < ?1").bind(Date.now() - 30 * DAY).all();
    for (const r of results) { await dropFile(env, r.file_key); await env.DB.prepare("UPDATE translation_requests SET file_key = '', file_name = '' WHERE id = ?1").bind(r.id).run(); }
    return Response.json({ cleaned: results.length });
  }
  return Response.json({ error: 'unknown action' }, { status: 400 });
}

export async function onRequestDelete({ request, env }) {
  const blocked = await requireAdminWrite(env, request); if (blocked) return blocked;
  const id = new URL(request.url).searchParams.get('id') || '';
  const r = await env.DB.prepare('SELECT file_key FROM translation_requests WHERE id = ?1').bind(id).first();
  if (!r) return Response.json({ deleted: 0 });
  await dropFile(env, r.file_key);
  await env.DB.prepare('DELETE FROM translation_requests WHERE id = ?1').bind(id).run();
  return Response.json({ deleted: 1 });
}
