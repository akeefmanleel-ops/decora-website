// Serves portfolio photos uploaded by Decora accounts (stored in Netlify Blobs).
import { getStore } from '@netlify/blobs';
export default async (req) => {
  const id = new URL(req.url).pathname.split('/').pop();
  if (!/^[a-f0-9]{24}\.(jpg|png|webp)$/.test(id)) return new Response('Not found', { status: 404 });
  const r = await getStore('decora-media').getWithMetadata(id, { type: 'arrayBuffer' });
  if (!r) return new Response('Not found', { status: 404 });
  return new Response(r.data, { headers: { 'content-type': r.metadata?.type || 'image/jpeg', 'cache-control': 'public, max-age=31536000, immutable', 'x-content-type-options': 'nosniff' } });
};
export const config = { path: '/api/media/*' };
