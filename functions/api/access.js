// GET /api/access -> { plan, acad, routes }: what this member has paid for, from the subscriptions table.
import { getUserId } from '../_lib/auth.js';
import { accessFor, paymentRoutes } from '../_lib/billing.js';

export async function onRequestGet({ request, env }) {
  const uid = await getUserId(request, env);
  if (!uid) return Response.json({ error: 'unauthorized' }, { status: 401 });
  return Response.json({ ...(await accessFor(env, uid)), routes: paymentRoutes(env) });
}
