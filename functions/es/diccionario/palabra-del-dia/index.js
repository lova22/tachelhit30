// GET /es/diccionario/palabra-del-dia/ (word of the day; see _lib/dict-handlers.js)
import { dailyPage } from '../../../_lib/dict-handlers.js';
export const onRequestGet = ctx => dailyPage(ctx, 'es');
