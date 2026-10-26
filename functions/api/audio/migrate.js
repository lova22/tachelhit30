// POST /api/audio/migrate  (content manager session, or Authorization: Bearer <ADMIN_TOKEN>)
// One-time helper: copies old position keys (t1_0) to stable phrase ids (t1_p0). Old objects are kept.
// Safe to run twice: existing new-style keys are never overwritten.
import { requireAdminWrite } from '../../_lib/content-access.js';
export async function onRequestPost({ request, env }) {
  const blocked = await requireAdminWrite(env, request);
  if (blocked) return blocked;
  if (!env.AUDIO) return new Response('storage not configured', { status: 503 });
  const copied = [], skipped = []; let cursor;
  do {
    const r = await env.AUDIO.list({ cursor, limit: 1000 });
    for (const o of r.objects) {
      const m = /^([a-z0-9]{1,12})_(\d{1,3})$/.exec(o.key);
      if (!m) continue;
      const nk = m[1] + '_p' + m[2];
      if (await env.AUDIO.head(nk)) { skipped.push(nk); continue; }
      const src = await env.AUDIO.get(o.key);
      if (!src) continue;
      await env.AUDIO.put(nk, src.body, { httpMetadata: src.httpMetadata });
      copied.push(nk);
    }
    cursor = r.truncated ? r.cursor : undefined;
  } while (cursor);
  return Response.json({ copied, skipped });
}
