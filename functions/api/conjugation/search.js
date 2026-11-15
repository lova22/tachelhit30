// GET /api/conjugation/search?q=&lang= -> small HTML list of verbs for the search box on the conjugation home page.
import { conjSearch } from '../../_lib/conj.js';
export const onRequestGet = ctx => conjSearch(ctx);
