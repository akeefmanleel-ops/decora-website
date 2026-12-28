// Tells the page which country the visitor is in, so prices show in the right currency.
export default (request, context) => Response.json(
  { country: (context.geo && context.geo.country && context.geo.country.code) || '' },
  { headers: { 'cache-control': 'private, no-store' } }
);
export const config = { path: '/api/geo' };
