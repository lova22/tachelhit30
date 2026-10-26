// GET /api/config: tells the app which sign-in and payment options are switched on (no secrets).
import { PROVIDERS, enabledProviders } from '../_lib/providers.js';
import { paymentRoutes } from '../_lib/billing.js';

export function onRequestGet({ env }) {
  const on = new Set(enabledProviders(env));
  const out = { auth: !!env.BETTER_AUTH_SECRET, pay: paymentRoutes(env) };
  for (const k of Object.keys(PROVIDERS)) out[k] = on.has(k);
  return Response.json(out);
}
