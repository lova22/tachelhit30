// POST /api/tutoring-lead { name, email, goal, level, message, consent } -> { ok: true }
// The tutoring waiting list. One row per email; asking again updates the same row. Same-origin only.
const EMAIL = /^[^\s@]{1,64}@[^\s@]{1,190}\.[^\s@]{2,}$/;
const GOALS = ['travel', 'family', 'school', 'tifinagh', 'other'];
const LEVELS = ['none', 'some', 'mid', 'adv'];

export async function onRequestPost({ request, env }) {
  const origin = request.headers.get('Origin');
  if (origin && origin !== new URL(request.url).origin) return Response.json({ error: 'forbidden' }, { status: 403 });
  let b; try { b = await request.json(); } catch { return Response.json({ error: 'bad input' }, { status: 400 }); }
  if (b && b.website) return Response.json({ ok: true });            // honeypot
  const email = String(b && b.email || '').trim().toLowerCase();
  if (email.length > 254 || !EMAIL.test(email)) return Response.json({ error: 'bad email' }, { status: 400 });
  if (!b.consent) return Response.json({ error: 'consent' }, { status: 400 });
  const name = String(b.name || '').trim().slice(0, 80);
  const goal = GOALS.includes(b.goal) ? b.goal : '';
  const level = LEVELS.includes(b.level) ? b.level : '';
  const message = String(b.message || '').trim().slice(0, 600);
  const now = Date.now();
  try {
    await env.DB.prepare(
      `INSERT INTO tutoring_leads (email, name, goal, level, message, created_at, updated_at) VALUES (?1,?2,?3,?4,?5,?6,?6)
       ON CONFLICT(email) DO UPDATE SET name=excluded.name, goal=excluded.goal, level=excluded.level, message=excluded.message, updated_at=excluded.updated_at`
    ).bind(email, name, goal, level, message, now).run();
  } catch (e) { return Response.json({ error: 'unavailable' }, { status: 503 }); }
  return Response.json({ ok: true });
}
