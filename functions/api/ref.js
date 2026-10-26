// GET /api/ref -> { grammar: {chapterId: {rules, table}}, verbs: {verb: {aor, acc, neg, ina}} }
// The paid part of the Academy grammar library and verb lab. Needs an Academy subscription.
import { viewer, canReadAcademy, deny, ok, C } from '../_lib/content-access.js';

export async function onRequestGet({ request, env }) {
  const v = await viewer(env, request);
  if (!v.uid) return deny(401);
  if (!(await canReadAcademy(env, v))) return deny(403);
  return ok({ grammar: C.grammar, verbs: C.verbs });
}
