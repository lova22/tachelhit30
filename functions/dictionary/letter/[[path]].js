// GET /dictionary/letter/<key>/ and /dictionary/letter/<key>/<page>/ (see _lib/dict-handlers.js)
import { letterPage } from '../../_lib/dict-handlers.js';
export const onRequestGet = ctx => letterPage(ctx, 'en');
