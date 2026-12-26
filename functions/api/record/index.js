// Recording studio API (content manager only).
//   GET  /api/record?group=lessons|words|phrases            -> { sets:[{id,name,total,recorded}] }
//   GET  /api/record?group=..&set=ID&mission=N              -> { missions, mission, items:[{key,text,tif,meaning,label,state,v}] }
//   POST /api/record { action:'confirm'|'redo', key, v }    -> { state }
// States: missing (no audio), pending (audio, not checked), redo, confirmed.
// A new recording has a new version, so it goes back to pending by itself. Confirming a dictionary word shows it on its page.
import { requireAdminWrite, viewer } from '../../_lib/content-access.js';
import LESSONS from '../../_lib/record-lessons.js';
const SIZE = 50;
const json = (b, status = 200) => Response.json(b, { status, headers: { 'Cache-Control': 'private, no-store' } });
const WSET = "CASE WHEN theme = '' THEN 'letter:' || letter ELSE theme END";
// Only finished text is recorded: published and not waiting for a correction. Drafts and flagged words stay in the dictionary manager.
const READY = "status = 'published' AND COALESCE(needs_review, 0) = 0";
// Dictionary phrases are all drafts for now, so they can be recorded before publishing.
const ready = kind => kind === 'phrase' ? 'COALESCE(needs_review, 0) = 0' : READY;
const KEY = /^[a-z0-9]{1,12}_[a-z0-9]{1,16}$/;

async function recorded(env) {
  const m = new Map(); let cursor;
  do {
    const r = await env.AUDIO.list({ cursor, limit: 1000 });
    r.objects.forEach(o => m.set(o.key, (o.uploaded ? o.uploaded.getTime() : 0).toString(36)));
    cursor = r.truncated ? r.cursor : undefined;
  } while (cursor);
  return m;
}
const table = env => env.DB.prepare('CREATE TABLE IF NOT EXISTS audio_review (key TEXT PRIMARY KEY, v TEXT NOT NULL, state TEXT NOT NULL, by_user TEXT, at INTEGER NOT NULL)').run();

export async function onRequestGet({ request, env }) {
  const blocked = await requireAdminWrite(env, request); if (blocked) return blocked;
  if (!env.AUDIO) return json({ error: 'storage not configured' }, 503);
  await table(env);
  const u = new URL(request.url), group = u.searchParams.get('group') || 'lessons', set = u.searchParams.get('set');
  const audio = await recorded(env);
  const kind = group === 'phrases' ? 'phrase' : 'word';
  const expr = group === 'phrases' ? "CASE WHEN cat = '' THEN 'other' ELSE cat END" : WSET;

  if (!set) {
    if (group === 'lessons') {
      const m = new Map();
      for (const l of LESSONS) {
        const s = m.get(l.set) || { id: l.set, name: l.setName, total: 0, recorded: 0 };
        s.total += l.items.length; s.recorded += l.items.filter(i => audio.has(i[0])).length; m.set(l.set, s);
      }
      return json({ sets: [...m.values()] });
    }
    const ids = [...audio.keys()].map(k => /^d(\d+)_w$/.exec(k)).filter(Boolean).map(x => Number(x[1]));
    const all = await env.DB.prepare(`SELECT ${expr} s, COUNT(*) n FROM dictionary_entries WHERE kind = ?1 AND ${ready(kind)} GROUP BY s`).bind(kind).all();
    const done = await env.DB.prepare(`SELECT ${expr} s, COUNT(*) n FROM dictionary_entries WHERE kind = ?1 AND ${ready(kind)} AND id IN (SELECT value FROM json_each(?2)) GROUP BY s`).bind(kind, JSON.stringify(ids)).all();
    const d = Object.fromEntries(done.results.map(r => [r.s, r.n]));
    // Everyday themes first, then the other themes by size, then the words without a theme, letter by letter.
    const first = ['formules-de-politesse-et-salutations', 'les-nombres', 'la-famille-et-les-proches', 'les-aliments-et-denrees', 'la-maison-et-son-contenu', 'les-couleurs', 'le-temps-l-heure-la-duree', 'les-animaux'];
    const rank = s => first.includes(s) ? first.indexOf(s) : s.startsWith('letter:') ? 200 : 100;
    const sets = all.results.map(r => ({ id: r.s, name: r.s.startsWith('letter:') ? 'Letter ' + r.s.slice(7).toUpperCase() : r.s.replace(/-/g, ' '), total: r.n, recorded: d[r.s] || 0 }))
      .sort((a, b) => rank(a.id) - rank(b.id) || (rank(a.id) === 200 ? a.id.localeCompare(b.id) : b.total - a.total));
    return json({ sets });
  }

  let mission = Math.max(parseInt(u.searchParams.get('mission') || '1', 10) || 1, 1), total, items;
  if (group === 'lessons') {
    const all = LESSONS.filter(l => l.set === set).flatMap(l => l.items.map(([key, text, meaning]) => ({ key, text, meaning, tif: '', label: l.title })));
    total = all.length; items = all.slice((mission - 1) * SIZE, mission * SIZE);
  } else {
    total = (await env.DB.prepare(`SELECT COUNT(*) n FROM dictionary_entries WHERE kind = ?1 AND ${ready(kind)} AND ${expr} = ?2`).bind(kind, set).first()).n;
    const r = await env.DB.prepare(`SELECT id, latin, tif, en, fr, ar, status, has_audio FROM dictionary_entries WHERE kind = ?1 AND ${ready(kind)} AND ${expr} = ?2 ORDER BY id LIMIT ${SIZE} OFFSET ${(mission - 1) * SIZE}`).bind(kind, set).all();
    items = r.results.map(e => ({ key: `d${e.id}_w`, text: e.latin, tif: e.tif, meaning: [e.en, e.fr, e.ar].filter(Boolean).join(' · '), label: e.status === 'published' ? '' : e.status, shown: !!e.has_audio }));
  }
  const rv = await env.DB.prepare('SELECT key, v, state FROM audio_review WHERE key IN (SELECT value FROM json_each(?1))').bind(JSON.stringify(items.map(i => i.key))).all();
  const marks = Object.fromEntries(rv.results.map(r => [r.key, r]));
  items = items.map(({ shown, ...i }) => {
    const v = audio.get(i.key), m = marks[i.key];
    // A word already shown on its page before this screen existed counts as confirmed.
    return { ...i, v: v || '', state: !v ? 'missing' : m && m.v === v ? m.state : !m && shown ? 'confirmed' : 'pending' };
  });
  return json({ missions: Math.max(Math.ceil(total / SIZE), 1), mission, items });
}

export async function onRequestPost({ request, env }) {
  const blocked = await requireAdminWrite(env, request); if (blocked) return blocked;
  let b; try { b = await request.json(); } catch { return json({ error: 'bad input' }, 400); }
  const key = String(b.key || ''), state = b.action === 'confirm' ? 'confirmed' : b.action === 'redo' ? 'redo' : '';
  if (!KEY.test(key) || !state) return json({ error: 'bad input' }, 400);
  const o = env.AUDIO && await env.AUDIO.head(key);
  if (!o) return json({ error: 'no recording' }, 404);
  const v = (o.uploaded ? o.uploaded.getTime() : 0).toString(36);
  if (b.v && b.v !== v) return json({ error: 'The recording changed. Listen again.' }, 409);
  await table(env);
  const who = (await viewer(env, request)).uid || 'token';
  await env.DB.prepare('INSERT INTO audio_review (key, v, state, by_user, at) VALUES (?1, ?2, ?3, ?4, ?5) ON CONFLICT(key) DO UPDATE SET v = ?2, state = ?3, by_user = ?4, at = ?5').bind(key, v, state, who, Date.now()).run();
  const w = /^d(\d+)_w$/.exec(key);
  if (w) await env.DB.prepare('UPDATE dictionary_entries SET has_audio = ?1 WHERE id = ?2').bind(state === 'confirmed' ? 1 : 0, Number(w[1])).run();
  return json({ state });
}
