// GET /dictionary/theme/<key>/ and /dictionary/theme/<key>/<page>/ (see _lib/dict-handlers.js)
import { themePage } from '../../_lib/dict-handlers.js';
export const onRequestGet = ctx => themePage(ctx, 'en');
