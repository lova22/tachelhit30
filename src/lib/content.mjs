// Loads the course content (content/*.js) at build time. The files stay the single source of truth.
import { readFileSync } from 'node:fs';
import vm from 'node:vm';
let cache;
export function loadContent() {
  if (cache) return cache;
  const ctx = {}; ctx.window = ctx; vm.createContext(ctx);
  for (const f of ['content.js', 'acad.js', 'bridge.js']) vm.runInContext(readFileSync('content/' + f, 'utf8'), ctx, { filename: f });
  cache = { TRACKS: ctx.TRACKS, LESSONS: ctx.LESSONS };
  return cache;
}
