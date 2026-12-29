// Gives each real studio page (studio.html?studio=ID) its own Google and WhatsApp tags.
// Sample studios stay out of search results. Add a line here when a new studio goes live.
const C = 'https://d33wubrfki0l68.cloudfront.net/';
const S = {
  redesign: { n: 'Re Design Interiors', city: 'Dubai', region: 'Dubai', country: 'AE', d: 'Interior design, fit-out and joinery by one team in Dubai, for homes, offices, shops and restaurants across the UAE.', i: 'https://decorastudio.space/redesign/restaurant.webp' },
  coreal: { n: 'Coreal Spaces', city: 'Byndoor', region: 'Karnataka', d: 'Interiors, renovation and fit-outs across coastal Karnataka and Bangalore, from concept and 3D design to execution and final décor.', i: C + '3dd72ef4-7a17-427b-b9b6-c7330a8f9b74/14.jpg' },
  mauve: { n: 'Mauve Interiors', city: 'Bengaluru', region: 'Karnataka', d: 'Homes and commercial interiors in Bengaluru by Ruchitha G, from space planning and 3D design to site supervision.', i: C + '0a1577ef-5dbd-4e53-b171-ac46818e5b64/filej.jpg' }
};
const esc = s => s.replace(/&/g, '&amp;').replace(/"/g, '&quot;').replace(/</g, '&lt;');

export default async (request, context) => {
  const id = (new URL(request.url).searchParams.get('studio') || '').toLowerCase();
  const res = await context.next();
  if (!(res.headers.get('content-type') || '').includes('text/html')) return res;
  const x = Object.hasOwn(S, id) ? S[id] : null;
  let html = await res.text();
  if (!x) {
    html = html.replace('</head>', '<meta name="robots" content="noindex"></head>');
  } else {
    const link = 'https://decorastudio.space/studio.html?studio=' + id;
    const title = `${x.n} · Interior design studio · ${x.city} | Decora`;
    const tags = `<meta property="og:type" content="profile"><meta property="og:site_name" content="Decora"><meta property="og:title" content="${esc(x.n)} · Interior design studio"><meta property="og:description" content="${esc(x.d)}"><meta property="og:url" content="${link}"><meta property="og:image" content="https://decorastudio.space/share/${id}.jpg"><meta property="og:image:width" content="1200"><meta property="og:image:height" content="630"><meta name="twitter:image" content="https://decorastudio.space/share/${id}.jpg"><meta name="twitter:card" content="summary_large_image"><link rel="canonical" href="${link}">`;
    const ld = { '@context': 'https://schema.org', '@type': 'ProfessionalService', name: x.n, url: link, image: x.i, description: x.d, address: { '@type': 'PostalAddress', addressLocality: x.city, addressRegion: x.region, addressCountry: x.country || 'IN' } };
    const seo = `<script type="application/ld+json">${JSON.stringify(ld).replace(/</g, '\\u003c')}</script>`;
    const ssr = `<noscript><h1>${esc(x.n)}</h1><p>Interior design studio · ${esc(x.city)}</p><p>${esc(x.d)}</p></noscript>`;
    html = html.replace(/<title>[^<]*<\/title>/, `<title>${esc(title)}</title>`)
               .replace(/<meta name="description"[^>]*>/, `<meta name="description" content="${esc(x.d)}">`)
               .replace(/<meta property="og:[^>]*>|<meta name="twitter:[^>]*>/g, '')
               .replace(/<link rel="canonical"[^>]*>/, '')
               .replace('</head>', tags + seo + '</head>')
               .replace(/<body([^>]*)>/, '<body$1>' + ssr);
  }
  const h = new Headers(res.headers); h.delete('content-length');
  return new Response(html, { status: res.status, headers: h });
};

export const config = { path: ['/studio.html', '/studio'] };
