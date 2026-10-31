// POST /api/dictionary-feedback  { kind:'add'|'report', slug?, word?, text, email?, website }  -> { ok:true }
// "Suggest a word" and "Report a problem". Nothing from here is ever published: it lands in the manager (/manage/feedback/).
// Protection: same-origin check, a hidden honeypot field, and 6 messages per hour per visitor (hashed IP).
import { hashIp, EMAIL } from '../_lib/translation.js';
const LIMIT = 6;
export async function onRequestPost({ request, env }) {
  const origin = request.headers.get('Origin');
  if (origin && origin !== new URL(request.url).origin) return Response.json({ error: 'forbidden' }, { status: 403 });
  let b; try { b = await request.json(); } catch { return Response.json({ error: 'bad input' }, { status: 400 }); }
  if (b.website) return Response.json({ ok: true });                          // honeypot
  const kind = b.kind === 'add' ? 'add' : 'report';
  const text = String(b.text || '').trim().slice(0, 1000), word = String(b.word || '').trim().slice(0, 120);
  const slug = /^[a-z0-9-]{1,70}$/.test(String(b.slug || '')) ? String(b.slug) : '';
  const email = String(b.email || '').trim().toLowerCase().slice(0, 254);
  if (text.length < 3) return Response.json({ error: 'empty' }, { status: 400 });
  if (kind === 'add' && !word) return Response.json({ error: 'word' }, { status: 400 });
  if (email && !EMAIL.test(email)) return Response.json({ error: 'bad email' }, { status: 400 });
  if (!env.DB) return Response.json({ error: 'unavailable' }, { status: 503 });
  const ipHash = await hashIp(env, request.headers.get('CF-Connecting-IP') || ''), now = Date.now();
  try {
    const n = await env.DB.prepare('SELECT COUNT(*) c FROM dictionary_feedback WHERE ip_hash = ?1 AND created_at > ?2').bind(ipHash, now - 3600000).first();
    if (n && n.c >= LIMIT) return Response.json({ error: 'rate' }, { status: 429 });
    await env.DB.prepare('INSERT INTO dictionary_feedback (id, kind, slug, word, text, email, status, ip_hash, created_at, updated_at) VALUES (?1,?2,?3,?4,?5,?6,\'new\',?7,?8,?8)')
      .bind(crypto.randomUUID(), kind, slug, word, text, email, ipHash, now).run();
    return Response.json({ ok: true });
  } catch { return Response.json({ error: 'unavailable' }, { status: 503 }); }
}
