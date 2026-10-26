// GET /api/audio/:key  -> streams the recording
// PUT /api/audio/:key  -> content manager only (Authorization: Bearer <ADMIN_TOKEN>)
// Keys look like t1_0 (lessonId_phraseIndex). Phase 3 replaces ADMIN_TOKEN with the Better Auth admin role.
const KEY = /^[a-z0-9]{1,12}_\d{1,3}$/;
const MAX = 2 * 1024 * 1024; // 2 MB is plenty for a short phrase

// Constant-time string comparison, so the token cannot be guessed by timing.
function same(a, b) {
  if (typeof a !== 'string' || typeof b !== 'string' || a.length !== b.length) return false;
  let d = 0;
  for (let i = 0; i < a.length; i++) d |= a.charCodeAt(i) ^ b.charCodeAt(i);
  return d === 0;
}

export async function onRequestGet({ params, env }) {
  if (!env.AUDIO) return new Response('storage not configured', { status: 503 });
  if (!KEY.test(params.key)) return new Response('bad key', { status: 400 });
  const o = await env.AUDIO.get(params.key);
  if (!o) return new Response('not found', { status: 404 });
  return new Response(o.body, { headers: { 'Content-Type': o.httpMetadata?.contentType || 'audio/webm', 'Cache-Control': 'public, max-age=3600' } });
}

export async function onRequestPut({ params, request, env }) {
  if (!env.ADMIN_TOKEN || !same(request.headers.get('Authorization') || '', 'Bearer ' + env.ADMIN_TOKEN))
    return new Response('unauthorized', { status: 401 });
  if (!env.AUDIO) return new Response('storage not configured', { status: 503 });
  if (!KEY.test(params.key)) return new Response('bad key', { status: 400 });
  const type = (request.headers.get('Content-Type') || '').split(';')[0];
  if (!type.startsWith('audio/')) return new Response('audio only', { status: 415 });
  const buf = await request.arrayBuffer();
  if (buf.byteLength === 0 || buf.byteLength > MAX) return new Response('size', { status: 413 });
  await env.AUDIO.put(params.key, buf, { httpMetadata: { contentType: type } });
  return Response.json({ ok: true });
}
