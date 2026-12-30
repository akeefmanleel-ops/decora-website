// Reads the signed-in Decora account from the request. Same tokens that auth.mjs creates.
import { getStore } from '@netlify/blobs';
import { createHmac, timingSafeEqual } from 'node:crypto';
const HOSTS = ['decorastudio.space', 'www.decorastudio.space', 'lucky-selkie-4a3023.netlify.app'];
export const PRO_ROLES = ['studio', 'joinery', 'designer', 'architect', 'visualiser'];
export function fromDecora(req) {
  try { const h = new URL(req.headers.get('origin') || req.headers.get('referer') || '').hostname; return HOSTS.includes(h) || h.endsWith('--lucky-selkie-4a3023.netlify.app'); } catch { return false; }
}
export async function account(req) {
  const store = getStore('decora-auth'), key = await store.get('config/secret');
  const [body, sig] = (req.headers.get('authorization') || '').replace(/^Bearer /, '').split('.');
  if (!key || !body || !sig) return null;
  const want = createHmac('sha256', key).update(body).digest('base64url');
  if (want.length !== sig.length || !timingSafeEqual(Buffer.from(want), Buffer.from(sig))) return null;
  let p; try { p = JSON.parse(Buffer.from(body, 'base64url').toString()); } catch { return null; }
  if (!(p.exp > Date.now())) return null;
  return store.get('users/' + p.e, { type: 'json' });
}
