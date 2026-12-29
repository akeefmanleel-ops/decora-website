// Gives category links (category?c=ID) and registration links (register-studio?as=ID) their own share picture.
// Link previews are made by bots that don't run page scripts, so the tags are changed here, on the server.
const CAT = {"gypsum": ["Gypsum and ceilings", "False ceilings, partitions"], "glass": ["Glass and aluminium", "Doors, partitions, showers"], "steel": ["Stainless steel fabrication", "Railings, gates, metalwork"], "paint": ["Paint and wallpaper", "Painters and finishes"], "smart": ["Smart home", "Lighting, AC, security"], "lighting": ["Lighting", "Design and fittings"], "plywood": ["Plywood and boards", "Plywood, MDF, laminates"], "fixtures": ["Fixtures and sanitaryware", "Taps, basins, showers"], "flooring": ["Flooring and tiles", "Porcelain, wood, vinyl"], "stone": ["Marble and stone", "Worktops and cladding"], "furniture": ["Furniture", "Sofas, beds, dining"], "curtains": ["Curtains and blinds", "Made to measure"], "appliances": ["Appliances", "Built-in and freestanding"]};
const REG = {"studio": "Interior design studios", "architect": "Architecture firms", "joinery": "Kitchen and joinery makers", "gypsum": "Gypsum and ceilings", "glass": "Glass and aluminium", "steel": "Stainless steel companies", "paint": "Painters and wallpaper", "smart": "Smart home companies", "lighting": "Lighting suppliers", "plywood": "Plywood and board suppliers", "fixtures": "Sanitaryware suppliers", "flooring": "Flooring and tile suppliers", "stone": "Marble and stone suppliers", "furniture": "Furniture suppliers", "curtains": "Curtain and blind makers", "appliances": "Appliance suppliers"};
const D = 'https://decorastudio.space/';
const esc = s => s.replace(/&/g, '&amp;').replace(/"/g, '&quot;').replace(/</g, '&lt;');

export default async (request, context) => {
  const u = new URL(request.url), isCat = u.pathname.startsWith('/category');
  const id = (u.searchParams.get(isCat ? 'c' : 'as') || '').toLowerCase();
  let x = null;
  if (isCat && Object.hasOwn(CAT, id)) x = { t: CAT[id][0] + ' on Decora', d: CAT[id][1] + '. Compare and ask for a free quote.', i: 'cat-' + id, l: 'category?c=' + id };
  if (!isCat && Object.hasOwn(REG, id)) x = { t: REG[id] + ': register on Decora', d: 'For companies in the UAE, the Gulf and India. Free to list.', i: 'reg-' + id, l: 'register-studio?as=' + id };
  if (!isCat && id === 'designer') x = { t: 'Join Decora as a designer', d: 'Get your own portfolio page and client enquiries. Free to list.', i: 'designer', l: 'designer-form' };
  if (!x) return;
  const res = await context.next();
  if (!(res.headers.get('content-type') || '').includes('text/html')) return res;
  const set = (h, k, v) => h.replace(new RegExp('(<meta (?:property|name)="' + k + '" content=")[^"]*'), (m, a) => a + esc(v));
  let h = await res.text();
  h = set(h, 'og:title', x.t); h = set(h, 'og:description', x.d); h = set(h, 'og:url', D + x.l);
  h = set(h, 'og:image', D + 'share/' + x.i + '.jpg'); h = set(h, 'twitter:image', D + 'share/' + x.i + '.jpg');
  const hh = new Headers(res.headers); hh.delete('content-length'); hh.delete('etag');
  return new Response(h, { status: res.status, headers: hh });
};

export const config = { path: ['/category', '/category.html', '/register-studio', '/register-studio.html'] };
