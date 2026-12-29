const SUBDOMAIN_PAGES = {
  'draw.mapunity.com': '/draw.html',
  'twomaps.mapunity.com': '/twomaps.html',
};

const PRETTY_PATHS = {
  '/draw': '/draw.html',
  '/twomaps': '/twomaps.html',
};

export async function onRequest(context) {
  const url = new URL(context.request.url);

  const page =
    SUBDOMAIN_PAGES[url.hostname] ??
    PRETTY_PATHS[url.pathname] ??
    (url.pathname.startsWith('/draw/') ? '/draw.html'
      : url.pathname.startsWith('/twomaps/') ? '/twomaps.html'
      : null);

  if (page) return context.env.ASSETS.fetch(new URL(page, url));
  return context.next();
}
