// GET  /api/translation-request -> { files: boolean }   (can the form accept a file?)
// POST /api/translation-request  (multipart/form-data) -> { ok, ref }
// Fields: name, email, from, to, kind, deadline, purpose, body, file, consent, website (honeypot), cf-turnstile-response.
// A request is a row in D1; an attached file goes to a PRIVATE R2 bucket (binding FILES) and is never public.
import { EMAIL, LANGS, KINDS, MAX_CHARS, MAX_FILE, FILE_TYPES, LIMIT_PER_HOUR, hashIp, turnstileOk, safeName } from '../_lib/translation.js';

export async function onRequestGet({ env }) {
  return Response.json({ files: !!env.FILES, turnstile: !!env.TURNSTILE_SECRET }, { headers: { 'Cache-Control': 'no-store' } });
}

export async function onRequestPost({ request, env }) {
  const origin = request.headers.get('Origin');
  if (origin && origin !== new URL(request.url).origin) return Response.json({ error: 'forbidden' }, { status: 403 });
  let f; try { f = await request.formData(); } catch { return Response.json({ error: 'bad input' }, { status: 400 }); }
  if (f.get('website')) return Response.json({ ok: true, ref: 'ok' });          // honeypot
  const ip = request.headers.get('CF-Connecting-IP') || '';
  if (!(await turnstileOk(env, f.get('cf-turnstile-response'), ip))) return Response.json({ error: 'captcha' }, { status: 400 });
  const email = String(f.get('email') || '').trim().toLowerCase();
  if (email.length > 254 || !EMAIL.test(email)) return Response.json({ error: 'bad email' }, { status: 400 });
  if (!f.get('consent')) return Response.json({ error: 'consent' }, { status: 400 });
  const from = String(f.get('from') || ''), to = String(f.get('to') || '');
  if (!LANGS.includes(from) || !LANGS.includes(to) || from === to) return Response.json({ error: 'languages' }, { status: 400 });
  const kind = KINDS.includes(f.get('kind')) ? f.get('kind') : 'text';
  const body = String(f.get('body') || '').trim().slice(0, MAX_CHARS);
  const file = f.get('file');
  const hasFile = file && typeof file === 'object' && file.size > 0;
  if (!body && !hasFile) return Response.json({ error: 'empty' }, { status: 400 });
  if (hasFile) {
    if (!env.FILES) return Response.json({ error: 'files unavailable' }, { status: 400 });
    const ext = (String(file.name || '').split('.').pop() || '').toLowerCase();
    if (!FILE_TYPES[ext]) return Response.json({ error: 'file type' }, { status: 415 });
    if (file.size > MAX_FILE) return Response.json({ error: 'file size' }, { status: 413 });
  }
  const ipHash = await hashIp(env, ip), now = Date.now();
  try {
    const n = await env.DB.prepare('SELECT count(*) c FROM translation_requests WHERE ip_hash = ?1 AND created_at > ?2').bind(ipHash, now - 3600000).first();
    if (n && n.c >= LIMIT_PER_HOUR) return Response.json({ error: 'rate' }, { status: 429 });
    const id = crypto.randomUUID();
    let fileKey = '', fileName = '';
    if (hasFile) {
      fileName = safeName(file.name); fileKey = 'tr/' + id + '/' + fileName;
      const ext = fileName.split('.').pop().toLowerCase();
      await env.FILES.put(fileKey, await file.arrayBuffer(), { httpMetadata: { contentType: FILE_TYPES[ext] } });
    }
    await env.DB.prepare(
      `INSERT INTO translation_requests (id, name, email, from_lang, to_lang, kind, deadline, purpose, body, file_key, file_name, status, ip_hash, created_at, updated_at)
       VALUES (?1,?2,?3,?4,?5,?6,?7,?8,?9,?10,?11,'new',?12,?13,?13)`
    ).bind(id, String(f.get('name') || '').trim().slice(0, 80), email, from, to, kind, String(f.get('deadline') || '').trim().slice(0, 60), String(f.get('purpose') || '').trim().slice(0, 600), body, fileKey, fileName, ipHash, now).run();
    return Response.json({ ok: true, ref: id.slice(0, 8) });
  } catch (e) { return Response.json({ error: 'unavailable' }, { status: 503 }); }
}
