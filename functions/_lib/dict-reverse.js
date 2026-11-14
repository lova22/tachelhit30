// Reverse pages: /dictionary/translate/<word>/ (and the French and Arabic versions). One page per English, French or Arabic
// word, listing the Amazigh entries that carry it as a meaning. Off until the REVERSE_PAGES variable is "1" and the
// dictionary_terms table is filled (db/012-dictionary-terms.sql + scripts/build-terms.mjs).
import { esc } from './dict.js';
import { frame, cached, notFound, crumbs, jsonLd, hitRow, INDEXABLE_SQL } from './dict-page.js';
import { DL, S, termPath, altLinks, wordPath } from './dict-i18n.js';
import { slugToTerm, termToSlug, normTerm } from './dict-terms.js';

export async function reversePage(ctx, lang) {
  const { params, request, env } = ctx;
  if (env.REVERSE_PAGES !== '1') return notFound(env, request, lang);
  let raw = String(params.term || ''); try { raw = decodeURIComponent(raw); } catch {}
  const term = normTerm(lang, slugToTerm(raw)), slug = termToSlug(term);
  if (!term || term.length > 40) return notFound(env, request, lang);
  if (slug !== raw) return Response.redirect(new URL(termPath(lang, slug), request.url).href, 301);
  const T = S[lang];
  return cached(ctx, async () => {
    let rows = [];
    try {
      rows = (await env.DB.prepare(`SELECT e.slug, e.latin, e.tif, e.fr, e.ar, e.en, e.es FROM dictionary_terms t JOIN dictionary_entries e ON e.slug = t.slug WHERE t.lang = ?1 AND t.term = ?2 AND e.status = 'published' AND e.kind = 'word' AND ${INDEXABLE_SQL.replace(/\b(fr|ar|en|needs_review)\b/g, 'e.$1')} ORDER BY e.skel_latin LIMIT 40`).bind(lang, term).all()).results;
    } catch { return new Response('unavailable', { status: 503 }); }
    if (!rows.length) return notFound(env, request, lang);
    const origin = new URL(request.url).origin, path = termPath(lang, slug);
    const latins = rows.slice(0, 3).map(r => r.latin).join(', ');
    const bc = crumbs(origin, [{ name: T.rLabel + ': ' + term, path }], lang);
    const list = jsonLd({ '@context': 'https://schema.org', '@type': 'ItemList', name: T.rH1(term), itemListElement: rows.map((r, i) => ({ '@type': 'ListItem', position: i + 1, name: r.latin, url: origin + DL[lang].dict + r.slug + '/' })) });
    const body = `${bc.html}<h1>${esc(T.rH1(term))}</h1>
<p class="lead">${esc(T.rLead(term, rows.length, rows[0]))}</p>
<div class="res">${rows.map(r => hitRow(r, lang)).join('')}</div>
<section class="rel"><h2>${esc(T.search)}</h2><p><a class="btn btn-sm" href="${DL[lang].dict}">${esc(T.dict)}</a></p></section>`;
    return frame(env, request, { title: T.rTitle(term, latins), desc: T.rDesc(term, rows.length, latins).slice(0, 300), body, head: bc.ld + list, path, alt: rows.length === 1 ? (l => wordPath(l, rows[0].slug)) : null, lang });
  });
}
