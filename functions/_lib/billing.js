import { PLANS } from './plans.js';
import { FREE_MODE } from './free-mode.js';

// Which payment routes are open. 'demo' exists only where PAYMENTS_MODE=demo (never set on production).
export function paymentRoutes(env) {
  return {
    stripe: !!env.STRIPE_SECRET_KEY,
    paypal: !!(env.PAYPAL_CLIENT_ID && env.PAYPAL_CLIENT_SECRET),
    demo: env.PAYMENTS_MODE === 'demo',
  };
}

// Insert or update one subscription, keyed by (provider, provider_ref) so webhook retries never duplicate.
export async function grant(env, { userId, plan, provider, ref, status = 'active', renewsAt = null }) {
  if (!PLANS[plan]) throw new Error('unknown plan ' + plan);
  await env.DB.prepare(
    `INSERT INTO subscriptions (id, user_id, plan, provider, provider_ref, status, renews_at, created_at)
     VALUES (?1,?2,?3,?4,?5,?6,?7,?8)
     ON CONFLICT(provider, provider_ref) DO UPDATE SET status=excluded.status, renews_at=excluded.renews_at, plan=excluded.plan`
  ).bind(crypto.randomUUID(), userId, plan, provider, ref, status, renewsAt, Date.now()).run();
}

// Records an event id once. Returns false when it was already processed.
export async function firstTime(env, provider, eventId) {
  const r = await env.DB.prepare('INSERT OR IGNORE INTO payment_events (event_id, provider, received_at) VALUES (?1,?2,?3)')
    .bind(`${provider}:${eventId}`, provider, Date.now()).run();
  return r.meta.changes === 1;
}

// What this member can open, decided from the subscriptions table only.
export async function accessFor(env, userId) {
  if (FREE_MODE) return { plan: 'full', acad: { cycle: 'acad_year', renews: null } }; // free for everyone for now
  // Demo purchases count only where demo mode is on. Preview and production share one database,
  // so without this a demo "purchase" made on a preview would unlock paid content on the live site.
  const { results } = await env.DB.prepare(
    "SELECT plan, status, renews_at FROM subscriptions WHERE user_id = ?1 AND status = 'active' AND (provider != 'demo' OR ?2 = 1)"
  ).bind(userId, env.PAYMENTS_MODE === 'demo' ? 1 : 0).all();
  const now = Date.now();
  const live = results.filter(r => r.renews_at == null || r.renews_at > now);
  const spoken = live.some(r => r.plan === 'full') ? 'full' : live.some(r => r.plan === 'tourist') ? 'tourist' : null;
  const acadRows = live.filter(r => r.plan === 'acad_month' || r.plan === 'acad_year');
  const acad = acadRows.length ? acadRows.sort((a, b) => (b.renews_at || 0) - (a.renews_at || 0))[0] : null;
  return { plan: spoken, acad: acad ? { cycle: acad.plan, renews: acad.renews_at } : null };
}
