// GET /api/tutoring-admin -> { total, rows }: the tutoring waiting list. Content manager only.
// DELETE /api/tutoring-admin?email=... removes one person (a privacy request).
import { requireAdminWrite } from '../_lib/content-access.js';

export async function onRequestGet({ request, env }) {
  const blocked = await requireAdminWrite(env, request); if (blocked) return blocked;
  const { results } = await env.DB.prepare('SELECT email, name, goal, level, message, created_at FROM tutoring_leads ORDER BY created_at DESC LIMIT 1000').all();
  return Response.json({ total: results.length, rows: results }, { headers: { 'Cache-Control': 'no-store' } });
}

export async function onRequestDelete({ request, env }) {
  const blocked = await requireAdminWrite(env, request); if (blocked) return blocked;
  const email = String(new URL(request.url).searchParams.get('email') || '').trim().toLowerCase();
  if (!email) return Response.json({ error: 'email' }, { status: 400 });
  const r = await env.DB.prepare('DELETE FROM tutoring_leads WHERE email = ?1').bind(email).run();
  return Response.json({ deleted: r.meta.changes });
}
