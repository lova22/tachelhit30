// All Better Auth routes: /api/auth/sign-up/email, /sign-in/email, /sign-in/social, /get-session, /sign-out, ...
import { getAuth } from '../../_lib/auth.js';

export async function onRequest({ request, env }) {
  if (!env.BETTER_AUTH_SECRET) return Response.json({ error: 'auth not configured' }, { status: 503 });
  return getAuth(env, request).handler(request);
}
