// GET /api/config: tells the app which sign-in options are switched on (no secrets).
export function onRequestGet({ env }) {
  return Response.json({
    auth: !!env.BETTER_AUTH_SECRET,
    google: !!(env.GOOGLE_CLIENT_ID && env.GOOGLE_CLIENT_SECRET),
    apple: !!(env.APPLE_CLIENT_ID && env.APPLE_CLIENT_SECRET),
  });
}
