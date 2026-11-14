// Content manager API for the dictionary (signed-in verified email in ADMIN_EMAILS, or Authorization: Bearer <ADMIN_TOKEN>).
//   GET  /api/dict-admin?status=draft|review|published|all&q=&limit=&offset=  -> { counts, total, rows }
//   POST /api/dict-admin { action:'save', entry:{ id?, latin, tif, pos, fr, ar, en, note, examples } } -> { entry }
//   POST /api/dict-admin { action:'status', ids:[1,2], status:'draft'|'review'|'published' } -> { changed, skipped:[{id, missing}] }
//   POST /api/dict-admin { action:'delete', id }   (drafts only)
// Publishing needs Latin, Tifinagh and at least one meaning (the 'Missing' hints still list every language). Nothing is published automatically.
//   GET  ...&review=1 -> only entries flagged for review (imported entries with a problem)
//   POST { action:'reviewed', ids:[...] } -> clears the review flag
import { requireAdminWrite, viewer } from '../../_lib/content-access.js';
import { cleanEntry, missing, missingMin, searchText, patterns, slugOf, skel, parseExamples, parseDialects } from '../../_lib/dict.js';
const like = s => s.replace(/[\\%_]/g, c => '\\' + c);
const full = r => ({ ...r, examples: parseExamples(r.examples), dialects: parseDialects(r.dialects), missing: missing(r) });

async function uniqueSlug(env, base, selfId) {
  let slug = base, n = 1;
  for (;;) {
    const r = await env.DB.prepare('SELECT id FROM dictionary_entries WHERE slug = ?1').bind(slug).first();
    if (!r || r.id === selfId) return slug;
    n += 1; slug = base + '-' + n;
  }
}

export async function onRequestGet({ request, env }) {
  const blocked = await requireAdminWrite(env, request); if (blocked) return blocked;
  const u = new URL(request.url);
  const status = u.searchParams.get('status') || 'all';
  const q = (u.searchParams.get('q') || '').trim().slice(0, 80);
  const limit = Math.min(Math.max(parseInt(u.searchParams.get('limit') || '50', 10) || 50, 1), 200);
  const offset = Math.max(parseInt(u.searchParams.get('offset') || '0', 10) || 0, 0);
  const conds = [], args = [];
  const kind = u.searchParams.get('kind');
  if (kind === 'word' || kind === 'phrase') { args.push(kind); conds.push('kind = ?' + args.length); }
  if (['draft', 'review', 'published'].includes(status)) { args.push(status); conds.push('status = ?' + args.length); }
  if (u.searchParams.get('review') === '1') conds.push('needs_review = 1');
  if (q) { const ps = patterns(q), idx = ps.map(p => { args.push('%' + like(p) + '%'); return args.length; }); conds.push('(' + idx.map(i => `search LIKE ?${i} ESCAPE '\\'`).join(' OR ') + ')'); }
  const where = conds.length ? 'WHERE ' + conds.join(' AND ') : '';
  const counts = { draft: 0, review: 0, published: 0 };
  const c = await env.DB.prepare('SELECT status, COUNT(*) n FROM dictionary_entries ' + (kind === 'word' || kind === 'phrase' ? "WHERE kind = '" + kind + "' " : '') + 'GROUP BY status').all();
  c.results.forEach(x => { counts[x.status] = x.n; });
  counts.needs_review = (await env.DB.prepare('SELECT COUNT(*) n FROM dictionary_entries WHERE needs_review = 1').first()).n;
  const t = await env.DB.prepare('SELECT COUNT(*) n FROM dictionary_entries ' + where).bind(...args).first();
  const { results } = await env.DB.prepare(`SELECT * FROM dictionary_entries ${where} ORDER BY skel_latin, id LIMIT ${limit} OFFSET ${offset}`).bind(...args).all();
  return Response.json({ counts, total: t.n, rows: results.map(full) });
}

export async function onRequestPost({ request, env }) {
  const blocked = await requireAdminWrite(env, request); if (blocked) return blocked;
  let b; try { b = await request.json(); } catch { return Response.json({ error: 'bad input' }, { status: 400 }); }
  const now = Date.now();

  if (b.action === 'save') {
    const e = cleanEntry(b.entry || {});
    if (!e.latin) return Response.json({ error: 'The Latin spelling is required.' }, { status: 400 });
    const id = parseInt(b.entry && b.entry.id, 10) || 0;
    const sk = skel(e.latin), st = searchText(e), ex = JSON.stringify(e.examples);
    if (id) {
      const old = await env.DB.prepare('SELECT * FROM dictionary_entries WHERE id = ?1').bind(id).first();
      if (!old) return Response.json({ error: 'not found' }, { status: 404 });
      // A published entry that stops being complete goes back to review, so incomplete text is never public.
      let status = old.status;
      if (status === 'published' && missingMin(e).length) status = 'review';
      const slug = sk === old.skel_latin ? old.slug : await uniqueSlug(env, slugOf(e.latin), id);
      await env.DB.prepare('UPDATE dictionary_entries SET slug=?1, latin=?2, tif=?3, pos=?4, fr=?5, ar=?6, en=?7, note=?8, examples=?9, skel_latin=?10, search=?11, status=?12, updated_at=?13, kind=?15, cat=?16, etymology=?17, forms=?18, dialects=?19, has_audio=?20, needs_review=0 WHERE id=?14')
        .bind(slug, e.latin, e.tif, e.pos, e.fr, e.ar, e.en, e.note, ex, sk, st, status, now, id, e.kind, e.cat, e.etymology, e.forms, JSON.stringify(e.dialects), e.has_audio).run();
      return Response.json({ entry: full(await env.DB.prepare('SELECT * FROM dictionary_entries WHERE id = ?1').bind(id).first()) });
    }
    const slug = await uniqueSlug(env, slugOf(e.latin), 0);
    const r = await env.DB.prepare('INSERT INTO dictionary_entries (slug, latin, tif, pos, fr, ar, en, note, examples, source, skel_latin, search, status, created_at, updated_at, kind, cat, etymology, forms, dialects, has_audio) VALUES (?1,?2,?3,?4,?5,?6,?7,?8,?9,?10,?11,?12,\'draft\',?13,?13,?14,?15,?16,?17,?18,?19)')
      .bind(slug, e.latin, e.tif, e.pos, e.fr, e.ar, e.en, e.note, ex, e.source || 'manual', sk, st, now, e.kind, e.cat, e.etymology, e.forms, JSON.stringify(e.dialects), e.has_audio).run();
    return Response.json({ entry: full(await env.DB.prepare('SELECT * FROM dictionary_entries WHERE id = ?1').bind(r.meta.last_row_id).first()) });
  }

  if (b.action === 'status') {
    const to = b.status;
    if (!['draft', 'review', 'published'].includes(to)) return Response.json({ error: 'bad status' }, { status: 400 });
    const ids = (Array.isArray(b.ids) ? b.ids : []).map(x => parseInt(x, 10)).filter(Boolean).slice(0, 200);
    const who = (await viewer(env, request)).uid ? 'content manager' : 'script';
    let changed = 0; const skipped = [];
    for (const id of ids) {
      const r = await env.DB.prepare('SELECT * FROM dictionary_entries WHERE id = ?1').bind(id).first();
      if (!r) continue;
      if (to === 'published') {
        const m = missingMin(r);
        if (m.length) { skipped.push({ id, latin: r.latin, missing: m }); continue; }
        await env.DB.prepare("UPDATE dictionary_entries SET status='published', reviewed_by=?1, reviewed_at=?2, updated_at=?2 WHERE id=?3").bind(who, now, id).run();
      } else {
        await env.DB.prepare('UPDATE dictionary_entries SET status=?1, updated_at=?2 WHERE id=?3').bind(to, now, id).run();
      }
      changed++;
    }
    return Response.json({ changed, skipped });
  }

  if (b.action === 'reviewed') {
    const ids = (Array.isArray(b.ids) ? b.ids : []).map(x => parseInt(x, 10)).filter(Boolean).slice(0, 200);
    const who = (await viewer(env, request)).uid ? 'content manager' : 'script', now2 = Date.now();
    for (const id of ids) await env.DB.prepare('UPDATE dictionary_entries SET needs_review = 0, reviewed_by = ?1, reviewed_at = ?2 WHERE id = ?3').bind(who, now2, id).run();
    return Response.json({ changed: ids.length });
  }

  if (b.action === 'delete') {
    const id = parseInt(b.id, 10) || 0;
    const r = await env.DB.prepare('SELECT status FROM dictionary_entries WHERE id = ?1').bind(id).first();
    if (!r) return Response.json({ error: 'not found' }, { status: 404 });
    if (r.status !== 'draft') return Response.json({ error: 'Only drafts can be deleted. Unpublish it first.' }, { status: 400 });
    await env.DB.prepare('DELETE FROM dictionary_entries WHERE id = ?1').bind(id).run();
    return Response.json({ ok: true });
  }
  return Response.json({ error: 'unknown action' }, { status: 400 });
}
