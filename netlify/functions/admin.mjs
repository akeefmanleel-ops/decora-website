// Private admin API for admin.html. Every call must send the owner's admin key in the
// "x-admin-key" header. The key lives only in Netlify as the ADMIN_KEY environment variable,
// which the owner sets himself. With no ADMIN_KEY set, the API refuses everything.
import { getStore } from '@netlify/blobs';
import { timingSafeEqual } from 'node:crypto';
import { over, anon } from '../lib/limit.mjs';

const json = (b, s = 200) => new Response(JSON.stringify(b), { status: s, headers: { 'content-type': 'application/json', 'cache-control': 'no-store' } });
const STATUSES = ['new', 'approved', 'live', 'rejected'];

function allowed(req) {
  const want = process.env.ADMIN_KEY || '';
  const got = req.headers.get('x-admin-key') || '';
  if (want.length < 12 || got.length !== want.length) return false;
  return timingSafeEqual(Buffer.from(got), Buffer.from(want));
}

export default async (req, context) => {
  if (!process.env.ADMIN_KEY) return json({ error: 'ADMIN_KEY is not set in Netlify yet.' }, 503);
  if (!allowed(req)) {
    // slow down key guessing
    const ip = (context && context.ip) || 'x';
    if (await over('decora-limits', 'admin/' + anon(ip), 10, 900000)) return json({ error: 'Too many wrong keys. Try again in 15 minutes.' }, 429);
    await new Promise(r => setTimeout(r, 600));
    return json({ error: 'Wrong admin key.' }, 401);
  }
  const store = getStore('decora-intake');
  const docs = getStore({ name: 'decora-docs', consistency: 'strong' });

  // quotations that professionals prepared for Decora's own clients, waiting for approval
  if (req.method === 'GET' && new URL(req.url).searchParams.get('quotes')) {
    const { blobs } = await docs.list({ prefix: 'review/' });
    const items = (await Promise.all(blobs.slice(0, 100).map(b => docs.get('doc/' + b.key.slice(7), { type: 'json' })))).filter(r => r && r.state === 'review');
    items.sort((a, b) => String(a.at).localeCompare(String(b.at)));
    return json({ items: items.map(r => ({ token: r.token, at: r.at, from: r.ownerName, email: r.owner, doc: r.doc })) });
  }

  if (req.method === 'GET') {
    const { blobs } = await store.list({ prefix: 'sub/' });
    const items = (await Promise.all(blobs.map(b => store.get(b.key, { type: 'json' })))).filter(Boolean);
    items.sort((a, b) => String(b.created_at).localeCompare(String(a.created_at)));
    return json({ items });
  }
  if (req.method === 'POST') {
    let b; try { b = await req.json(); } catch { return json({ error: 'bad request' }, 400); }
    if (b.quote) {
      if (!/^[A-Za-z0-9_-]{32}$/.test(b.quote)) return json({ error: 'bad request' }, 400);
      const cur = await docs.getWithMetadata('doc/' + b.quote, { type: 'json' });
      if (!cur || cur.data.state !== 'review') return json({ error: 'This quote was changed or already decided.' }, 409);
      const r = cur.data, now = new Date().toISOString();
      r.state = b.approve === true ? 'sent' : 'returned';
      r.note = String(b.note ?? '').replace(/[<>]/g, '').slice(0, 800);
      (r.log = r.log || []).push({ at: now, what: b.approve === true ? 'approved by Decora' : 'returned by Decora' });
      const res = await docs.setJSON('doc/' + b.quote, r, { onlyIfMatch: cur.etag });
      if (res && res.modified === false) return json({ error: 'Please try again.' }, 409);
      await docs.delete('review/' + b.quote);
      return json({ ok: true, state: r.state });
    }
    const id = String(b.id || '').replace(/[^a-zA-Z0-9_-]/g, '').slice(0, 64);
    if (!id || !STATUSES.includes(b.status)) return json({ error: 'bad request' }, 400);
    const rec = await store.get('sub/' + id, { type: 'json' });
    if (!rec) return json({ error: 'not found' }, 404);
    rec.status = b.status;
    rec.note = String(b.note ?? rec.note ?? '').slice(0, 500);
    rec.updated_at = new Date().toISOString();
    await store.setJSON('sub/' + id, rec);
    return json({ ok: true, item: rec });
  }
  return json({ error: 'method not allowed' }, 405);
};

export const config = { path: '/api/admin' };
