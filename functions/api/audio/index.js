// GET /api/audio -> { keys: ["t1_0", ...] }  (public: learners need it to know which phrases have audio)
export async function onRequestGet({ env }) {
  if (!env.AUDIO) return Response.json({ keys: [] }, { status: 503 });
  const keys = []; let cursor;
  do {
    const r = await env.AUDIO.list({ cursor, limit: 1000 });
    r.objects.forEach(o => keys.push(o.key));
    cursor = r.truncated ? r.cursor : undefined;
  } while (cursor);
  return Response.json({ keys }, { headers: { 'Cache-Control': 'public, max-age=60' } });
}
