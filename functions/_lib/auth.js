import { betterAuth } from 'better-auth';
import { APIError } from 'better-auth/api';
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
    // "Delete my account": needs the password, or a session signed in within the last day (Google sign-in).
    user: {
      deleteUser: {
        enabled: true,
        // Never leave a recurring subscription billing after the account is gone.
        beforeDelete: async (user) => {
          const { results } = await env.DB.prepare(
            "SELECT 1 FROM subscriptions WHERE user_id = ?1 AND provider != 'demo' AND status IN ('active','past_due') AND plan IN ('acad_month','acad_year') LIMIT 1"
          ).bind(user.id).all();
          if (results.length) throw new APIError('BAD_REQUEST', { message: 'Cancel your Academy subscription first (in Stripe or PayPal, or write to us). Then you can delete your account and you will not be billed again.' });
        },
        // Remove everything we keep about the person (the sign-in rows are removed by Better Auth itself).
        afterDelete: async (user) => {
          await env.DB.batch([
            env.DB.prepare('DELETE FROM progress WHERE user_id = ?1').bind(user.id),
            env.DB.prepare('DELETE FROM cards WHERE user_id = ?1').bind(user.id),
            env.DB.prepare('DELETE FROM user_state WHERE user_id = ?1').bind(user.id),
            env.DB.prepare('DELETE FROM certificates WHERE user_id = ?1').bind(user.id),
            env.DB.prepare('DELETE FROM subscriptions WHERE user_id = ?1').bind(user.id),
            env.DB.prepare('DELETE FROM waitlist WHERE email = ?1').bind(String(user.email || '').toLowerCase()),
          ]);
        },
      },
    },
  });
}

// Returns the signed-in user's id from the session cookie, or null. Never trusts a client-sent id.
export async function getUserId(request, env) {
  const session = await getAuth(env, request).api.getSession({ headers: request.headers });
  return session ? session.user.id : null;
}
