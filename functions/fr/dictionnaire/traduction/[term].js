// GET reverse page (a meaning -> Amazigh words). Off until REVERSE_PAGES=1. Logic: _lib/dict-reverse.js
import { reversePage } from '../../../_lib/dict-reverse.js';
export const onRequestGet = ctx => reversePage(ctx, 'fr');
