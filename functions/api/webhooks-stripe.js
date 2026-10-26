// POST /api/webhooks-stripe: the only place Stripe payments turn into access.
// Verifies the Stripe-Signature header (HMAC-SHA256, 5 minute tolerance), dedupes by event id, then upserts subscriptions.
import { PLANS, isPlan } from '../_lib/plans.js';
import { grant, firstTime } from '../_lib/billing.js';

const enc = new TextEncoder();
const hex = buf => [...new Uint8Array(buf)].map(b => b.toString(16).padStart(2, '0')).join('');

function safeEqual(a, b) {
  if (a.length !== b.length) return false;
  let diff = 0;
  for (let i = 0; i < a.length; i++) diff |= a.charCodeAt(i) ^ b.charCodeAt(i);
  return diff === 0;
}

async function verify(raw, header, secret) {
  const parts = Object.fromEntries((header || '').split(',').map(p => p.split('=')).filter(p => p.length === 2));
  const t = Number(parts.t);
  if (!t || Math.abs(Date.now() / 1000 - t) > 300) return false;
  const key = await crypto.subtle.importKey('raw', enc.encode(secret), { name: 'HMAC', hash: 'SHA-256' }, false, ['sign']);
  const expected = hex(await crypto.subtle.sign('HMAC', key, enc.encode(`${t}.${raw}`)));
  // Stripe may send several v1 values while a secret rolls; any match is fine.
  return (header.match(/v1=([0-9a-f]+)/g) || []).some(v => safeEqual(v.slice(3), expected));
}

const STATUS = { active: 'active', trialing: 'active', past_due: 'past_due', unpaid: 'past_due', canceled: 'canceled', incomplete_expired: 'canceled' };

export async function onRequestPost({ request, env }) {
  if (!env.STRIPE_WEBHOOK_SECRET) return new Response('webhook not configured', { status: 503 });
  const raw = await request.text();
  if (!(await verify(raw, request.headers.get('Stripe-Signature'), env.STRIPE_WEBHOOK_SECRET))) return new Response('bad signature', { status: 400 });

  let event;
  try { event = JSON.parse(raw); } catch { return new Response('bad json', { status: 400 }); }
  if (!(await firstTime(env, 'stripe', event.id))) return Response.json({ ok: true, duplicate: true });

  const obj = event.data && event.data.object;
  try {
    if (event.type === 'checkout.session.completed' && obj.mode === 'payment' && obj.payment_status === 'paid') {
      const { user_id: userId, plan } = obj.metadata || {};
      if (userId && isPlan(plan) && PLANS[plan].kind === 'once' && obj.client_reference_id === userId) {
        await grant(env, { userId, plan, provider: 'stripe', ref: obj.payment_intent || obj.id });
      }
    } else if (/^customer\.subscription\.(created|updated|deleted)$/.test(event.type)) {
      const { user_id: userId, plan } = obj.metadata || {};
      if (userId && isPlan(plan) && PLANS[plan].kind === 'recurring') {
        const end = obj.current_period_end || (obj.items && obj.items.data[0] && obj.items.data[0].current_period_end);
        await grant(env, {
          userId, plan, provider: 'stripe', ref: obj.id,
          status: event.type.endsWith('deleted') ? 'canceled' : (STATUS[obj.status] || 'past_due'),
          renewsAt: end ? end * 1000 : null,
        });
      }
    }
  } catch (e) {
    // Let Stripe retry: forget this event so the retry is processed.
    await env.DB.prepare('DELETE FROM payment_events WHERE event_id = ?').bind('stripe:' + event.id).run();
    return new Response('processing error', { status: 500 });
  }
  return Response.json({ ok: true });
}
