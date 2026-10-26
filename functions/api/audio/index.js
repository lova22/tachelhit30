// GET /api/audio -> { configured, keys: ["t1_p0", ...], versions: { "t1_p0": "lq3x9a" } }
// Public: learners need it to know which phrases have a recording. Never fails loudly:
// when the R2 binding is missing it answers 200 with an empty list and configured:false.
export async function onRequestGet({ env }) {
  if (!env.AUDIO) return Response.json({ configured: false, keys: [], versions: {} });
  const keys = [], versions = {}; let cursor;
  do {
    const r = await env.AUDIO.list({ cursor, limit: 1000 });
    r.objects.forEach(o => { keys.push(o.key); versions[o.key] = (o.uploaded ? o.uploaded.getTime() : 0).toString(36); });
    cursor = r.truncated ? r.cursor : undefined;
  } while (cursor);
  return Response.json({ configured: true, keys, versions }, { headers: { 'Cache-Control': 'public, max-age=60' } });
}
