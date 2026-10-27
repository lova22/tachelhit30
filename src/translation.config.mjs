// Translation settings. Nothing here is secret.
// TURNSTILE_SITEKEY: the public site key of a Cloudflare Turnstile widget (Cloudflare dashboard > Turnstile).
// Leave it empty until you have one. The matching secret key goes in Cloudflare as TURNSTILE_SECRET, never here.
export const TURNSTILE_SITEKEY = '';
export const LANGS = [
  ['tashelhit', 'Tashelhit'],
  ['standard', 'Standard Amazigh'],
  ['arabic', 'Arabic'],
  ['french', 'French'],
  ['english', 'English'],
  ['other', 'Other (write it in the notes)'],
];
export const KINDS = [['text', 'A short text'], ['document', 'A document (file)'], ['other', 'Something else']];
export const MAX_CHARS = 6000;
export const MAX_FILE_MB = 5;
