// POST /api/checkout { plan, provider: 'stripe' | 'paypal' | 'demo' } -> { url } to redirect to, or { ok: true } (demo, already granted)
import { getAuth } from '../_lib/auth.js';
import { PLANS, isPlan, dollars } from '../_lib/plans.js';
import { paymentRoutes, grant } from '../_lib/billing.js';
import { paypalBase, paypalToken } from '../_lib/paypal.js';

const json = (o, status = 200) => Response.json(o, { status });

export async function onRequestPost({ request, env }) {
  const session = await getAuth(env, request).api.getSession({ headers: request.headers });
  if (!session) return json({ error: 'unauthorized' }, 401);
  let body;
  try { body = await request.json(); } catch { return json({ error: 'bad input' }, 400); }
  const { plan, provider } = body;
  if (!isPlan(plan) || !['stripe', 'paypal', 'demo'].includes(provider)) return json({ error: 'bad input' }, 400);
  if (!paymentRoutes(env)[provider]) return json({ error: `${provider} payments are not available yet` }, 503);

  const uid = session.user.id, origin = new URL(request.url).origin, p = PLANS[plan];
  const renewsAt = p.kind === 'recurring' ? Date.now() + p.days * 864e5 : null;

  if (provider === 'demo') {
    await grant(env, { userId: uid, plan, provider: 'demo', ref: 'demo_' + crypto.randomUUID(), renewsAt });
    return json({ ok: true });
  }

  if (provider === 'stripe') {
    const f = new URLSearchParams();
    f.set('mode', p.kind === 'recurring' ? 'subscription' : 'payment');
    f.set('success_url', `${origin}/app/?paid=${plan}`);
    f.set('cancel_url', `${origin}/app/?canceled=1`);
    f.set('client_reference_id', uid);
    f.set('customer_email', session.user.email);
    f.set('line_items[0][quantity]', '1');
    f.set('line_items[0][price_data][currency]', 'usd');
    f.set('line_items[0][price_data][unit_amount]', String(p.cents));
    f.set('line_items[0][price_data][product_data][name]', p.name);
    if (p.kind === 'recurring') f.set('line_items[0][price_data][recurring][interval]', p.interval);
    const inner = p.kind === 'recurring' ? 'subscription_data[metadata]' : 'payment_intent_data[metadata]';
    for (const prefix of ['metadata', inner]) { f.set(prefix + '[user_id]', uid); f.set(prefix + '[plan]', plan); }
    const r = await fetch('https://api.stripe.com/v1/checkout/sessions', {
      method: 'POST', headers: { Authorization: 'Bearer ' + env.STRIPE_SECRET_KEY, 'Content-Type': 'application/x-www-form-urlencoded' }, body: f,
    });
    const d = await r.json();
    if (!r.ok || !d.url) return json({ error: 'could not start Stripe checkout' }, 502);
    return json({ url: d.url });
  }

  // PayPal: a one-time order. Academy plans are granted for the paid period when the order is captured.
  try {
    const token = await paypalToken(env);
    const r = await fetch(paypalBase(env) + '/v2/checkout/orders', {
      method: 'POST',
      headers: { Authorization: 'Bearer ' + token, 'Content-Type': 'application/json' },
      body: JSON.stringify({
        intent: 'CAPTURE',
        purchase_units: [{ custom_id: `${uid}:${plan}`, description: p.name, amount: { currency_code: 'USD', value: dollars(p.cents) } }],
        payment_source: { paypal: { experience_context: { user_action: 'PAY_NOW', return_url: `${origin}/api/paypal-return`, cancel_url: `${origin}/app/?canceled=1` } } },
      }),
    });
    const d = await r.json();
    const link = (d.links || []).find(l => l.rel === 'payer-action' || l.rel === 'approve');
    if (!r.ok || !link) return json({ error: 'could not start PayPal checkout' }, 502);
    return json({ url: link.href });
  } catch { return json({ error: 'could not start PayPal checkout' }, 502); }
}
