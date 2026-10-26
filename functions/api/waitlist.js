// POST /api/waitlist { email, plan } -> { ok: true }
// "Tell me when paid plans open." One row per email; asking twice changes nothing. Same-origin only.
const OK_PLANS = ['tourist', 'full', 'acad_month', 'acad_year'];
const EMAIL = /^[^\s@]{1,64}@[^\s@]{1,190}\.[^\s@]{2,}$/;

export async function onRequestPost({ request, env }) {
  const origin = request.headers.get('Origin');
  if (origin && origin !== new URL(request.url).origin) return Response.json({ error: 'forbidden' }, { status: 403 });
  let b; try { b = await request.json(); } catch { return Response.json({ error: 'bad input' }, { status: 400 }); }
  if (b && b.website) return Response.json({ ok: true });            // honeypot: bots fill hidden fields
  const email = String(b && b.email || '').trim().toLowerCase();
  const plan = OK_PLANS.includes(b && b.plan) ? b.plan : null;
  if (email.length > 254 || !EMAIL.test(email)) return Response.json({ error: 'bad email' }, { status: 400 });
  try {
    await env.DB.prepare('INSERT OR IGNORE INTO waitlist (email, plan, created_at) VALUES (?1, ?2, ?3)').bind(email, plan, Date.now()).run();
  } catch (e) { return Response.json({ error: 'unavailable' }, { status: 503 }); }
  return Response.json({ ok: true });
}
