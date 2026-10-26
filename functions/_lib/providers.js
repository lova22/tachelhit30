// Social sign-in providers. Each turns on when BOTH its id and secret exist in the environment.
export const PROVIDERS = {
  google: { id: 'GOOGLE_CLIENT_ID', secret: 'GOOGLE_CLIENT_SECRET' },
  apple: { id: 'APPLE_CLIENT_ID', secret: 'APPLE_CLIENT_SECRET', extra: env => ({ appBundleIdentifier: env.APPLE_APP_BUNDLE_ID }) },
  facebook: { id: 'FACEBOOK_CLIENT_ID', secret: 'FACEBOOK_CLIENT_SECRET' },
  microsoft: { id: 'MICROSOFT_CLIENT_ID', secret: 'MICROSOFT_CLIENT_SECRET' },
};

export function enabledProviders(env) {
  return Object.keys(PROVIDERS).filter(k => env[PROVIDERS[k].id] && env[PROVIDERS[k].secret]);
}

export function socialConfig(env) {
  const out = {};
  for (const k of enabledProviders(env)) {
    const p = PROVIDERS[k];
    out[k] = { clientId: env[p.id], clientSecret: env[p.secret], ...(p.extra ? p.extra(env) : {}) };
  }
  return out;
}
