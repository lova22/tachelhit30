// GET /api/lesson/<id> -> the full body of one PAID lesson.
// 404 unknown (or free: free lessons ship in the page), 401 not signed in, 403 plan does not cover the lesson's track.
import { viewer, canReadTrack, deny, ok, C } from '../../_lib/content-access.js';

export async function onRequestGet({ params, request, env }) {
  const body = C.lessons[params.id];
  if (!body) return deny(404);
  const v = await viewer(env, request);
  if (!v.uid) return deny(401);
  if (!(await canReadTrack(env, v, body.track))) return deny(403);
  return ok(body);
}
