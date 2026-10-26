// GET /api/lessons?track=<id> -> { lessons: [body, ...] }: every paid lesson of one track, for members who own it.
// The app calls this once per owned track so reviews, "my words" and the final test work without opening each lesson.
import { viewer, canReadTrack, deny, ok, C } from '../_lib/content-access.js';

export async function onRequestGet({ request, env }) {
  const track = new URL(request.url).searchParams.get('track') || '';
  if (!C.trackLessons[track]) return deny(404);
  const v = await viewer(env, request);
  if (!v.uid) return deny(401);
  if (!(await canReadTrack(env, v, track))) return deny(403);
  return ok({ lessons: C.trackLessons[track].filter(id => C.lessons[id]).map(id => C.lessons[id]) });
}
