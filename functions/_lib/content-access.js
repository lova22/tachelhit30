// Who may read paid course content? Decided here, on the server, from the session and the subscriptions table.
import { getAuth } from './auth.js';
import { accessFor } from './billing.js';
import C from './paid-content.js';

const COVERS = { tourist: ['tourist'], full: ['tourist', 'beg', 'int', 'adv'] }; // same as PLANS[...].covers in the app

// -> { uid, admin }. Admin = verified email listed in ADMIN_EMAILS (same rule as /api/me).
export async function viewer(env, request) {
  try {
    const s = await getAuth(env, request).api.getSession({ headers: request.headers });
    if (!s || !s.user) return { uid: null, admin: false };
    const list = String(env.ADMIN_EMAILS || '').split(',').map(x => x.trim().toLowerCase()).filter(Boolean);
    const admin = s.user.emailVerified === true && list.includes(String(s.user.email || '').toLowerCase());
    return { uid: s.user.id, admin };
  } catch (e) { return { uid: null, admin: false }; }
}

export async function canReadTrack(env, v, track) {
  if (v.admin) return true;
  if (!v.uid) return false;
  const info = C.trackInfo[track];
  if (!info) return false;
  const a = await accessFor(env, v.uid);
  if (info.acad) return !!a.acad;
  return !!a.plan && (COVERS[a.plan] || []).includes(track);
}

export async function canReadAcademy(env, v) {
  if (v.admin) return true;
  if (!v.uid) return false;
  return !!(await accessFor(env, v.uid)).acad;
}

// Who may change recordings? The content manager's own signed-in session (verified email in ADMIN_EMAILS),
// or, as a fallback for scripts, the ADMIN_TOKEN bearer. Returns a Response to send, or null when allowed.
function same(a, b) {
  if (typeof a !== 'string' || typeof b !== 'string' || a.length !== b.length) return false;
  let d = 0; for (let i = 0; i < a.length; i++) d |= a.charCodeAt(i) ^ b.charCodeAt(i); return d === 0;
}
export async function requireAdminWrite(env, request) {
  const auth = request.headers.get('Authorization') || '';
  if (auth && env.ADMIN_TOKEN && same(auth, 'Bearer ' + env.ADMIN_TOKEN)) return null;
  const v = await viewer(env, request);
  if (!v.uid) return new Response('unauthorized', { status: 401 });
  if (!v.admin) return new Response('forbidden', { status: 403 });
  // Cookie-based writes must come from this site itself.
  const origin = request.headers.get('Origin');
  if (origin && origin !== new URL(request.url).origin) return new Response('forbidden', { status: 403 });
  return null;
}

export const deny = status => Response.json({ error: status === 401 ? 'sign in required' : status === 403 ? 'not in your plan' : 'not found' }, { status, headers: { 'Cache-Control': 'no-store' } });
export const ok = body => Response.json(body, { headers: { 'Cache-Control': 'private, no-store', Vary: 'Cookie' } });
export { C };
