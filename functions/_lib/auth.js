import { betterAuth } from 'better-auth';

// Built per request: Pages Functions get env (D1 binding, secrets) only at request time,
// and baseURL follows the host so production and preview deployments both work.
export function getAuth(env, request) {
  const origin = new URL(request.url).origin;
  const google = env.GOOGLE_CLIENT_ID && env.GOOGLE_CLIENT_SECRET
    ? { google: { clientId: env.GOOGLE_CLIENT_ID, clientSecret: env.GOOGLE_CLIENT_SECRET } }
    : {};
  const apple = env.APPLE_CLIENT_ID && env.APPLE_CLIENT_SECRET
    ? { apple: { clientId: env.APPLE_CLIENT_ID, clientSecret: env.APPLE_CLIENT_SECRET, appBundleIdentifier: env.APPLE_APP_BUNDLE_ID } }
    : {};
  return betterAuth({
    database: env.DB,
    baseURL: origin,
    secret: env.BETTER_AUTH_SECRET,
    trustedOrigins: [origin, 'https://appleid.apple.com'],
    emailAndPassword: { enabled: true, minPasswordLength: 8 },
    socialProviders: { ...google, ...apple },
  });
}

// Returns the signed-in user's id from the session cookie, or null. Never trusts a client-sent id.
export async function getUserId(request, env) {
  const session = await getAuth(env, request).api.getSession({ headers: request.headers });
  return session ? session.user.id : null;
}
