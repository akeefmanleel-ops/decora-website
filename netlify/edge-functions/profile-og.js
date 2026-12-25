// Gives each designer profile link (freelancer.html?p=ID) its own WhatsApp / social share card.
// Link previews are made by bots that don't run page scripts, so the tags are set here, on the server.
const P = {
  ashham: { t: 'Ashham Motiya has joined Decora as a founding designer', d: 'Interior design, architectural planning and 3D visualisation. See his portfolio on Decora.', i: 'og-ashham.jpg' },
  amwal: { t: 'Amwal Patel has joined Decora', d: 'Interior designer and interior architect · 6 years · design, 3D and turnkey. See his portfolio on Decora.', i: 'og-amwal.jpg' },
  khizer: { t: 'Khizer Khalifa has joined Decora', d: 'Interior designer · Bangalore · 8 years of residential interiors and turnkey execution. See his portfolio on Decora.', i: 'og-khizer.jpg' },
  nagaraj: { t: 'Nagaraj Magadum has joined Decora', d: 'Interior designer · Wood Theory, Bangalore · 6 years of theme-based interiors and exteriors.', i: 'og-nagaraj.jpg' }
};
const esc = s => s.replace(/&/g, '&amp;').replace(/"/g, '&quot;').replace(/</g, '&lt;');

export default async (request, context) => {
  const url = new URL(request.url);
  const id = (url.searchParams.get('p') || '').toLowerCase();
  const res = await context.next();
  const x = P[id];
  if (!x || !(res.headers.get('content-type') || '').includes('text/html')) return res;
  const img = 'https://decorastudio.space/' + x.i;
  const link = 'https://decorastudio.space/freelancer.html?p=' + id;
  const tags = `<meta property="og:type" content="profile"><meta property="og:site_name" content="Decora"><meta property="og:title" content="${esc(x.t)}"><meta property="og:description" content="${esc(x.d)}"><meta property="og:url" content="${link}"><meta property="og:image" content="${img}"><meta property="og:image:width" content="1200"><meta property="og:image:height" content="630"><meta name="twitter:card" content="summary_large_image"><meta name="twitter:image" content="${img}">`;
  let html = await res.text();
  html = html.replace(/<title>[^<]*<\/title>/, `<title>${esc(x.t)}</title>`)
             .replace(/<meta name="description"[^>]*>/, `<meta name="description" content="${esc(x.d)}">`)
             .replace(/<meta property="og:[^>]*>|<meta name="twitter:[^>]*>/g, '')
             .replace('</head>', tags + '</head>');
  const h = new Headers(res.headers); h.delete('content-length');
  return new Response(html, { status: res.status, headers: h });
};

export const config = { path: ['/freelancer.html', '/freelancer'] };
