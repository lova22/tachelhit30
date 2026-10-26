// GET /api/me -> { admin: boolean }. The Content manager area is only for the emails listed in ADMIN_EMAILS
// (comma-separated, set in wrangler.toml [vars]). The email must be verified, so nobody can claim an admin
// address by registering it with a password. No list means nobody is admin.
import { getAuth } from '../_lib/auth.js';

export async function onRequestGet({ request, env }) {
  let admin = false;
  try {
    const s = await getAuth(env, request).api.getSession({ headers: request.headers });
    const list = String(env.ADMIN_EMAILS || '').split(',').map(x => x.trim().toLowerCase()).filter(Boolean);
    admin = !!(s && s.user && s.user.emailVerified === true && list.includes(String(s.user.email || '').toLowerCase()));
  } catch (e) { admin = false; }
  return Response.json({ admin }, { headers: { 'Cache-Control': 'no-store' } });
}
