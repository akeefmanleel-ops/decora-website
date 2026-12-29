// Counts attempts in Netlify Blobs, so limits hold across all servers and restarts.
// Each write only succeeds if nobody else changed the count, so many requests at once cannot slip through.
import { getStore } from '@netlify/blobs';
import { createHash } from 'node:crypto';

export const anon = v => createHash('sha256').update('decora:' + v).digest('hex').slice(0, 24); // never store a raw IP address

export async function over(storeName, key, max, windowMs) {
  const store = getStore({ name: storeName, consistency: 'strong' });
  for (let i = 0; i < 6; i++) {
    const now = Date.now();
    const cur = await store.getWithMetadata(key, { type: 'json' });
    const old = cur && cur.data;
    const c = old && now - old.t < windowMs ? { t: old.t, n: old.n } : { t: now, n: 0 };
    if (c.n >= max) return true;
    c.n++;
    const res = await store.setJSON(key, c, cur ? { onlyIfMatch: cur.etag } : { onlyIfNew: true });
    if (!res || res.modified !== false) return false;
    await new Promise(r => setTimeout(r, 15 + Math.random() * 60));
  }
  return true; // too many at the same moment
}
