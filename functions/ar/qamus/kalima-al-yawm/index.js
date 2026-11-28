// GET /ar/qamus/kalima-al-yawm/ (word of the day; see _lib/dict-handlers.js)
import { dailyPage } from '../../../_lib/dict-handlers.js';
export const onRequestGet = ctx => dailyPage(ctx, 'ar');
