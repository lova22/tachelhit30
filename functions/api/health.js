// GET /api/health: proves the D1 binding works.
export async function onRequestGet({ env }) {
  try {
    const r = await env.DB.prepare('SELECT COUNT(*) AS tracks FROM tracks').first();
    return Response.json({ ok: true, tracks: r.tracks });
  } catch (e) {
    return Response.json({ ok: false, error: String(e.message || e) }, { status: 500 });
  }
}
