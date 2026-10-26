// GET /api/paypal-return?token=<orderId>: PayPal sends the buyer here after approval.
// We capture on the server, then check status, owner and amount before granting anything.
import { getAuth } from '../_lib/auth.js';
import { PLANS, isPlan, dollars } from '../_lib/plans.js';
import { grant, firstTime } from '../_lib/billing.js';
import { paypalBase, paypalToken } from '../_lib/paypal.js';

const back = (origin, q) => Response.redirect(`${origin}/app/?${q}`, 303);

export async function onRequestGet({ request, env }) {
  const url = new URL(request.url), origin = url.origin;
  const orderId = url.searchParams.get('token');
  const session = await getAuth(env, request).api.getSession({ headers: request.headers });
  if (!session || !orderId || !/^[A-Za-z0-9-]{5,40}$/.test(orderId)) return back(origin, 'canceled=1');
  try {
    const token = await paypalToken(env);
    const r = await fetch(`${paypalBase(env)}/v2/checkout/orders/${orderId}/capture`, {
      method: 'POST', headers: { Authorization: 'Bearer ' + token, 'Content-Type': 'application/json' },
    });
    const d = await r.json();
    const unit = (d.purchase_units || [])[0] || {};
    const cap = ((unit.payments || {}).captures || [])[0];
    const [owner, plan] = String((cap && cap.custom_id) || unit.custom_id || '').split(':');
    const valid = d.status === 'COMPLETED' && cap && cap.status === 'COMPLETED' && owner === session.user.id && isPlan(plan)
      && cap.amount.currency_code === 'USD' && cap.amount.value === dollars(PLANS[plan].cents);
    if (!valid) return back(origin, 'canceled=1');
    if (await firstTime(env, 'paypal', cap.id)) {
      const p = PLANS[plan];
      await grant(env, { userId: owner, plan, provider: 'paypal', ref: orderId, renewsAt: p.kind === 'recurring' ? Date.now() + p.days * 864e5 : null });
    }
    return back(origin, 'paid=' + plan);
  } catch { return back(origin, 'canceled=1'); }
}
