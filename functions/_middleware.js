const SUBDOMAIN_PAGES = {
  'draw.mapunity.com': '/draw',
  'twomaps.mapunity.com': '/twomaps',
};

export async function onRequest(context) {
  const url = new URL(context.request.url);

  const page =
    SUBDOMAIN_PAGES[url.hostname] ??
    (url.pathname === '/draw' || url.pathname.startsWith('/draw/') ? '/draw'
      : url.pathname === '/twomaps' || url.pathname.startsWith('/twomaps/') ? '/twomaps'
      : null);

  // Rewrite targets are extensionless on purpose: Pages redirects
  // /foo.html back to /foo, so fetching the .html path loops forever.
  if (page) return context.env.ASSETS.fetch(new URL(page, url));
  return context.next();
}
