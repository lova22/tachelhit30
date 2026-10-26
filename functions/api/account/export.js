// GET /api/account/export -> a JSON file with everything we store about the signed-in member.
// No password hashes or provider tokens: only what belongs to the person.
import { getAuth } from '../../_lib/auth.js';

export async function onRequestGet({ request, env }) {
  const s = await getAuth(env, request).api.getSession({ headers: request.headers });
  if (!s || !s.user) return Response.json({ error: 'unauthorized' }, { status: 401 });
  const id = s.user.id, email = String(s.user.email || '').toLowerCase();
  const all = (sql, ...b) => env.DB.prepare(sql).bind(...b).all().then(r => r.results);
  const data = {
    exportedAt: new Date().toISOString(),
    account: { id, name: s.user.name, email: s.user.email, emailVerified: !!s.user.emailVerified, createdAt: s.user.createdAt },
    signInMethods: (await all('SELECT providerId, createdAt FROM account WHERE userId = ?1', id)).map(a => ({ provider: a.providerId, since: a.createdAt })),
    progress: await all('SELECT lesson_id, score, completed_at FROM progress WHERE user_id = ?1', id),
    studyState: (await all('SELECT data, updated_at FROM user_state WHERE user_id = ?1', id))[0] || null,
    reviewCards: await all('SELECT card_key, box, due_at FROM cards WHERE user_id = ?1', id),
    certificates: await all('SELECT id, track_id, score, issued_at FROM certificates WHERE user_id = ?1', id),
    purchases: await all('SELECT plan, provider, status, renews_at, created_at FROM subscriptions WHERE user_id = ?1', id),
    waitlist: await all('SELECT plan, created_at FROM waitlist WHERE email = ?1', email).catch(() => []),
  };
  return new Response(JSON.stringify(data, null, 2), { headers: {
    'Content-Type': 'application/json; charset=utf-8',
    'Content-Disposition': 'attachment; filename="tachelhit30-my-data.json"',
    'Cache-Control': 'private, no-store',
  } });
}
