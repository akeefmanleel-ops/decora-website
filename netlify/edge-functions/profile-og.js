// Gives each designer profile link (freelancer.html?p=ID) its own WhatsApp / social share card.
// Link previews are made by bots that don't run page scripts, so the tags are set here, on the server.
const P = {
  ashham: { n: 'Ashham Motiya', job: 'Interior designer, architectural planning and 3D visualisation', city: 'Bhatkal', country: 'IN', img: 'ashham/headshot.webp', t: 'Ashham Motiya · Interior designer', d: 'Interior design, architectural planning and 3D visualisation. See his work on Decora.', i: 'share/ashham.jpg' },
  amwal: { n: 'Amwal Patel', job: 'Interior designer and interior architect', city: 'Bangalore', country: 'IN', img: 'amwal/headshot.webp', t: 'Amwal Patel · Interior designer', d: 'Interior designer and interior architect. Design, 3D and turnkey work. See his work on Decora.', i: 'share/amwal.jpg' },
  rizwan: { n: 'Rizwan Akrami', job: 'Interior designer and 3D visualiser', city: 'Bangalore', country: 'IN', img: 'rizwan/headshot.webp', t: 'Rizwan Akrami · 3D visuals and interiors', d: '3D visuals and modular interiors. Watch his 3D walkthroughs on Decora.', i: 'share/rizwan.jpg' },
  khizer: { n: 'Khizer Khalifa', job: 'Interior designer', city: 'Bangalore', country: 'IN', t: 'Khizer Khalifa · Interior designer', d: 'Residential interiors and turnkey execution. 8 years of experience. See his work on Decora.', i: 'share/khizer.jpg' },
  nagaraj: { n: 'Nagaraj Magadum', job: 'Interior designer', city: 'Bangalore', country: 'IN', t: 'Nagaraj Magadum · Interior designer', d: 'Theme-based interiors and exteriors. 6 years of experience. See his work on Decora.', i: 'share/nagaraj.jpg' },
  ruchitha: { n: 'Ruchitha G', job: 'Interior designer', city: 'Bengaluru', country: 'IN', t: 'Ruchitha G · Interior designer', d: 'Homes, kitchens and commercial interiors. See her work on Decora.', i: 'share/ruchitha.jpg' }
};
const esc = s => s.replace(/&/g, '&amp;').replace(/"/g, '&quot;').replace(/</g, '&lt;');

export default async (request, context) => {
  const url = new URL(request.url);
  const id = (url.searchParams.get('p') || '').toLowerCase();
  const res = await context.next();
  const x = P[id];
  if (!(res.headers.get('content-type') || '').includes('text/html')) return res;
  if (!x) { // sample or unknown profile: keep it out of search results
    let h = await res.text();
    h = h.replace('</head>', '<meta name="robots" content="noindex"></head>');
    const hh = new Headers(res.headers); hh.delete('content-length');
    return new Response(h, { status: res.status, headers: hh });
  }
  const img = 'https://decorastudio.space/' + x.i;
  const link = 'https://decorastudio.space/freelancer.html?p=' + id;
  const tags = `<meta property="og:type" content="profile"><meta property="og:site_name" content="Decora"><meta property="og:title" content="${esc(x.t)}"><meta property="og:description" content="${esc(x.d)}"><meta property="og:url" content="${link}"><meta property="og:image" content="${img}"><meta property="og:image:width" content="1200"><meta property="og:image:height" content="630"><meta name="twitter:card" content="summary_large_image"><meta name="twitter:image" content="${img}">`;
  const ld = [{ '@context': 'https://schema.org', '@type': 'Person', name: x.n, jobTitle: x.job, url: link, image: x.img ? 'https://decorastudio.space/' + x.img : img, address: { '@type': 'PostalAddress', addressLocality: x.city, addressCountry: x.country }, description: x.d, worksFor: { '@type': 'Organization', name: 'Decora', url: 'https://decorastudio.space/' } },
    { '@context': 'https://schema.org', '@type': 'BreadcrumbList', itemListElement: [{ '@type': 'ListItem', position: 1, name: 'Decora', item: 'https://decorastudio.space/' }, { '@type': 'ListItem', position: 2, name: 'Interior designers', item: 'https://decorastudio.space/freelancers.html' }, { '@type': 'ListItem', position: 3, name: x.n, item: link }] }];
  const seo = `<link rel="canonical" href="${link}"><script type="application/ld+json">${JSON.stringify(ld).replace(/</g, '\\u003c')}</script>`;
  const ssr = `<noscript><h1>${esc(x.n)}</h1><p>${esc(x.job)} · ${esc(x.city)}</p><p>${esc(x.d)}</p><p><a href="https://decorastudio.space/request-quote.html?to=${encodeURIComponent(x.n)}">Request a quote</a></p></noscript>`;
  let html = await res.text();
  html = html.replace(/<title>[^<]*<\/title>/, `<title>${esc(x.n)} · ${esc(x.job)} · ${esc(x.city)} | Decora</title>`)
             .replace(/<meta name="description"[^>]*>/, `<meta name="description" content="${esc(x.d)}">`)
             .replace(/<meta property="og:[^>]*>|<meta name="twitter:[^>]*>/g, '')
             .replace(/<link rel="canonical"[^>]*>/, '')
             .replace('</head>', tags + seo + '</head>')
             .replace(/<body([^>]*)>/, '<body$1>' + ssr);
  const h = new Headers(res.headers); h.delete('content-length');
  return new Response(html, { status: res.status, headers: h });
};

export const config = { path: ['/freelancer.html', '/freelancer'] };
