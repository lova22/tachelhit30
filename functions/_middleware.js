// The old *.pages.dev address redirects to the real domain (pages only; /api keeps working on both).
export async function onRequest({ request, next }) {
  const url = new URL(request.url);
  if (url.hostname === 'tachelhit30.pages.dev' && !url.pathname.startsWith('/api/') && (request.method === 'GET' || request.method === 'HEAD')) {
    return Response.redirect('https://azulamazigh.com' + url.pathname + url.search, 301);
  }
  return next();
}
