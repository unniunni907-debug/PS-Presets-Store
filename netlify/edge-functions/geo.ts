interface NetlifyGeoContext {
  geo?: {
    country?: {
      code?: string;
      name?: string;
    };
  };
  next: () => Promise<Response>;
}

const STATIC_EXT_RE = /\.(?:js|css|mjs|map|webp|avif|png|jpg|jpeg|svg|ico|woff2?|ttf|xml|txt|json)$/i;

export default async function geoEdge(
  request: Request,
  context: NetlifyGeoContext
): Promise<Response> {
  const url = new URL(request.url);

  // Bypass static assets, APIs, and sitemaps cleanly without body buffering
  if (
    url.pathname.startsWith('/assets/') ||
    url.pathname.startsWith('/images/') ||
    url.pathname.startsWith('/fonts/') ||
    url.pathname.startsWith('/api/') ||
    url.pathname.startsWith('/.netlify/') ||
    STATIC_EXT_RE.test(url.pathname)
  ) {
    return context.next();
  }

  const response = await context.next();
  const rawCountry = context.geo?.country?.code?.trim().toUpperCase() || '';
  const countryCode = /^[A-Z]{2}$/.test(rawCountry) ? rawCountry : 'GLOBAL';

  const contentType = response.headers.get('content-type') || '';
  const nextHeaders = new Headers(response.headers);
  nextHeaders.set('x-ps-country', countryCode);

  if (countryCode !== 'GLOBAL') {
    nextHeaders.append(
      'Set-Cookie',
      `ps_country=${countryCode}; Path=/; Max-Age=86400; SameSite=Lax; Secure`
    );
  }

  // Inject edge-detected country directly into HTML responses so first paint knows country immediately
  if (contentType.includes('text/html')) {
    const html = await response.text();
    const cleanedHtml = html.replace(/<script>window\.__PS_GEO__=[\s\S]*?<\/script>\s*/gi, '');
    const geoScript = `<script>window.__PS_GEO__=${JSON.stringify({ country: countryCode })};</script>`;
    const updatedHtml = cleanedHtml.includes('</head>')
      ? cleanedHtml.replace('</head>', `    ${geoScript}\n  </head>`)
      : `${geoScript}${cleanedHtml}`;

    return new Response(updatedHtml, {
      status: response.status,
      statusText: response.statusText,
      headers: nextHeaders,
    });
  }

  return new Response(response.body, {
    status: response.status,
    statusText: response.statusText,
    headers: nextHeaders,
  });
}

export const config = {
  path: '/*',
};
