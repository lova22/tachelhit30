// GET /dictionary/<slug>/ -> server-rendered word page. Only 'published' words exist; anything else is a 404.
// The logic lives in _lib/dict-handlers.js (shared with the French and Arabic versions).
import { wordPage } from '../_lib/dict-handlers.js';
export const onRequestGet = ctx => wordPage(ctx, 'en');
