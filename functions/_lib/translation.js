export const STATUSES = ['new', 'quoted', 'accepted', 'in_progress', 'delivered', 'declined'];
export const LANGS = ['tashelhit', 'standard', 'arabic', 'french', 'english', 'other'];
export const KINDS = ['text', 'document', 'other'];
export const EMAIL = /^[^\s@]{1,64}@[^\s@]{1,190}\.[^\s@]{2,}$/;
export const MAX_CHARS = 6000;
export const MAX_FILE = 5 * 1024 * 1024;
export const FILE_TYPES = {
  pdf: 'application/pdf', txt: 'text/plain', docx: 'application/vnd.openxmlformats-officedocument.wordprocessingml.document',
  odt: 'application/vnd.oasis.opendocument.text', jpg: 'image/jpeg', jpeg: 'image/jpeg', png: 'image/png',
};
export const LIMIT_PER_HOUR = 5;

export async function hashIp(env, ip) {
  const data = new TextEncoder().encode((env.BETTER_AUTH_SECRET || 'x') + '|' + (ip || ''));
  const h = await crypto.subtle.digest('SHA-256', data);
  return [...new Uint8Array(h)].slice(0, 12).map(b => b.toString(16).padStart(2, '0')).join('');
}

// Cloudflare Turnstile: checked only when TURNSTILE_SECRET is set in Cloudflare.
export async function turnstileOk(env, token, ip) {
  if (!env.TURNSTILE_SECRET) return true;
  if (!token) return false;
  try {
    const f = new FormData(); f.append('secret', env.TURNSTILE_SECRET); f.append('response', token); if (ip) f.append('remoteip', ip);
    const r = await fetch('https://challenges.cloudflare.com/turnstile/v0/siteverify', { method: 'POST', body: f });
    const j = await r.json(); return !!j.success;
  } catch (e) { return false; }
}

export const safeName = n => String(n || 'file').replace(/[^\w.\-]+/g, '_').slice(-80) || 'file';
