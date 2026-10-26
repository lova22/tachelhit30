// POST /api/webhooks-stripe: placeholder. Phase 4: verify signature with env.STRIPE_WEBHOOK_SECRET,
// dedupe by event id in payment_events, then upsert subscriptions. Never grant access from the browser.
export async function onRequestPost() {
  return new Response('not implemented', { status: 501 });
}
