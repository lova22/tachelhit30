// Shared pieces for the server-rendered dictionary pages: the page frame, letters, themes, and a short edge cache.
// Every helper takes the language (en, fr or ar) so the pages exist in three versions.
import THEMES from '../../src/lib/dict-themes.json';
import { esc } from './dict.js';
import { DL, S, wordPath, letterPath, themePath, themeName } from './dict-i18n.js';

// URL key <-> value stored in the letter column. gh = ɣ and 3 = ɛ (the same keyboard spellings the search uses).
export const LETTERS = ['a','b','c','d','e','f','g','gh','h','i','j','k','l','m','n','q','r','s','t','u','w','x','y','z','3'];
export const letterDb = k => (k === 'gh' ? 'ɣ' : k === '3' ? 'ɛ' : k);
export const letterKey = d => (d === 'ɣ' ? 'gh' : d === 'ɛ' ? '3' : d);
export const letterLabel = k => (k === 'gh' ? 'ɣ' : k === '3' ? 'ɛ' : String(k).toUpperCase());
export const THEME = Object.fromEntries(THEMES.map(t => [t.key, t]));
export const PER_PAGE = 100;
export const SITEMAP_CHUNK = 5000;
// An entry is left out of Google (noindex, no sitemap) while it lacks a language or is waiting for review.
export const INDEXABLE_SQL = "fr != '' AND ar != '' AND en != '' AND needs_review = 0";

// First meaning only, without bracketed remarks, so titles stay short and never end inside a bracket.
export const first = (s, n = 26) => (String(s || '').replace(/\([^)]*\)?/g, ' ').replace(/\d+\s*[).]\s*/g, ';').split(/[;؛,،\/]/).map(x => x.replace(/\s+/g, ' ').trim()).find(Boolean) || '').slice(0, n);
export const jsonLd = o => '<script type="application/ld+json">' + JSON.stringify(o).replace(/</g, '\\u003c') + '</script>';

export function crumbs(origin, trail, lang = 'en') {
  const T = S[lang], D = DL[lang];
  const items = [{ name: T.home, path: D.home }, { name: T.dict, path: D.dict }, ...trail];
  const html = '<div class="crumbs">' + items.map((b, i) => (i === items.length - 1 ? `<span>${esc(b.name)}</span>` : `<a href="${b.path}">${esc(b.name)}</a>`)).join(' / ') + '</div>';
  const ld = jsonLd({ '@context': 'https://schema.org', '@type': 'BreadcrumbList', itemListElement: items.map((b, i) => ({ '@type': 'ListItem', position: i + 1, name: b.name, item: origin + b.path })) });
  return { html, ld };
}

export function alphabetNav(current, lang = 'en') {
  return `<nav class="alpha-nav" aria-label="${esc(S[lang].browseLetters)}">` + LETTERS.map(k => `<a href="${letterPath(lang, k)}"${k === current ? ' aria-current="page"' : ''}>${esc(letterLabel(k))}</a>`).join('') + '</nav>';
}
export function themeLinks(lang = 'en', limit = 60) {
  return '<ul class="taglist">' + THEMES.slice(0, limit).map(t => `<li><a href="${themePath(lang, t.key)}">${esc(themeName(lang, t))}</a></li>`).join('') + '</ul>';
}
// Meanings shown with the reader's own language first.
const ORDER = { en: ['en', 'fr', 'ar', 'es'], fr: ['fr', 'en', 'ar', 'es'], ar: ['ar', 'fr', 'en', 'es'], es: ['es', 'en', 'fr', 'ar'], zgh: ['en', 'fr', 'es', 'ar'] };
export const meaningOrder = lang => ORDER[lang] || ORDER.en;
export function hitRow(r, lang = 'en') {
  const part = k => (k === 'ar' ? `<span dir="rtl" lang="ar">${esc(first(r.ar, 60))}</span>` : k === lang ? `<b>${esc(first(r[k], 60))}</b>` : `<span>${esc(first(r[k], 60))}</span>`);
  return `<a class="hit" href="${wordPath(lang, r.slug)}"><div class="w"><span class="tif" lang="zgh">${esc(r.tif)}</span><small>${esc(r.latin)}</small></div><div class="m">${meaningOrder(lang).map(part).join(' · ')}</div></a>`;
}
export function pager(base, page, pages, lang = 'en') {
  if (pages <= 1) return '';
  const T = S[lang];
  const link = (p, t, cur) => `<a class="btn btn-sm${cur ? ' btn-primary' : ''}" href="${base}${p === 1 ? '' : p + '/'}"${cur ? ' aria-current="page"' : ''}>${t}</a>`;
  const set = new Set([1, pages, page - 2, page - 1, page, page + 1, page + 2]);
  const nums = [...set].filter(p => p >= 1 && p <= pages).sort((a, b) => a - b);
  let out = '', prev = 0;
  for (const p of nums) { if (prev && p - prev > 1) out += '<span class="muted">…</span>'; out += link(p, p, p === page); prev = p; }
  return `<nav class="pager row" aria-label="${esc(T.pages)}">${page > 1 ? link(page - 1, T.prev) : ''}${out}${page < pages ? link(page + 1, T.next) : ''}</nav>`;
}

// Page frame: the static template page of the language supplies header, footer and styles.
export async function frame(env, request, { title, desc, body, head = '', path, noindex = false, status = 200, maxAge = 86400, lang = 'en', alt = null }) {
  const origin = new URL(request.url).origin, tplPath = DL[lang].tpl;
  const tpl = await env.ASSETS.fetch(new URL(tplPath, origin));
  let html = await tpl.text();
  html = html.replace('%%ENTRY%%', () => body)
    .replaceAll('%%TITLE%%', () => esc(title)).replaceAll('%%DESC%%', () => esc(desc))
    .replaceAll(tplPath, path);
  // The language switcher in the header points to the same page in each language (or to that language's dictionary home).
  for (const l of ['en', 'fr', 'ar', 'es', 'zgh']) html = html.replaceAll(`%%ALT_${l.toUpperCase()}%%`, () => esc((alt && alt(l)) || DL[l].dict));
  if (head) html = html.replace('</head>', () => head + '</head>');
  const h = { 'Content-Type': 'text/html; charset=utf-8', 'Cache-Control': `public, max-age=${maxAge}, s-maxage=${maxAge}` };
  if (noindex) h['X-Robots-Tag'] = 'noindex, follow';
  return new Response(html, { status, headers: h });
}

// Edge cache keyed by path only, so query strings never create new cache entries.
// Bump CACHE_V after any change to the page layout so the edge serves the new HTML at once (a zone "Purge Everything" does not clear Cache API entries).
const CACHE_V = 'v31';
export async function cached(ctx, build) {
  const u = new URL(ctx.request.url);
  const key = new Request(u.origin + '/__dc/' + CACHE_V + u.pathname, { method: 'GET' });
  let cache = null; try { cache = caches.default; } catch {}
  if (cache) { const hit = await cache.match(key); if (hit) return hit; }
  const res = await build();
  if (cache && res.status === 200) ctx.waitUntil(cache.put(key, res.clone()));
  return res;
}
export const notFound = async (env, request, lang = 'en') => {
  const origin = new URL(request.url).origin;
  const nf = await env.ASSETS.fetch(new URL(DL[lang].dict, origin));
  return new Response(nf.body, { status: 404, headers: { 'Content-Type': 'text/html; charset=utf-8', 'X-Robots-Tag': 'noindex' } });
};
