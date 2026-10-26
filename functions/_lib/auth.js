import { betterAuth } from 'better-auth';
import { socialConfig } from './providers.js';

// Built per request: Pages Functions get env (D1 binding, secrets) only at request time,
// and baseURL follows the host so production and preview deployments both work.
export function getAuth(env, request) {
  const origin = new URL(request.url).origin;
  return betterAuth({
    database: env.DB,
    baseURL: origin,
    secret: env.BETTER_AUTH_SECRET,
    trustedOrigins: [origin, 'https://appleid.apple.com'],
    emailAndPassword: { enabled: true, minPasswordLength: 8 },
    // Google verifies the email address, so a Google sign-in may attach to an existing account with the same email
    // (fixes ?error=account_not_linked for people who first registered with email and password).
    account: { accountLinking: { enabled: true, trustedProviders: ['google'] } },
    socialProviders: socialConfig(env),
  });
}

// Returns the signed-in user's id from the session cookie, or null. Never trusts a client-sent id.
export async function getUserId(request, env) {
  const session = await getAuth(env, request).api.getSession({ headers: request.headers });
  return session ? session.user.id : null;
}
