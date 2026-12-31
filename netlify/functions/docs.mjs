// Shared quotations, invoices and receipts. The professional shares a fixed copy; the client opens it with a private link.
// A shared copy never changes: a new revision gets a new link and the old link stops working.
// Quotes for Decora's own clients wait for Decora's approval before the client link opens.
import { getStore } from '@netlify/blobs';
import { randomBytes } from 'node:crypto';
import '../../doc-calc.js';
import { fromDecora, account, PRO_ROLES } from '../lib/session.mjs';
import { over, anon } from '../lib/limit.mjs';

const C = globalThis.DecoraCalc;
const json = (b, s = 200) => new Response(JSON.stringify(b), { status: s, headers: { 'content-type': 'application/json', 'cache-control': 'no-store', 'x-robots-tag': 'noindex' } });
const S = (v, n = 200) => String(v ?? '').replace(/[<>]/g, '').trim().slice(0, n);
const N = v => { const n = C.num(v); return n === null ? '' : String(Math.min(n, 1e9)); };
const TOKEN = /^[A-Za-z0-9_-]{32}$/;
const CUR = ['AED', 'INR', 'SAR', 'QAR', 'KWD', 'BHD', 'OMR', 'USD', 'EUR', 'GBP'];
const pic = u => /^\/api\/media\/[a-f0-9]{24}\.(jpg|png|webp)$/.test(u || '') || /^[a-z0-9_-]{1,40}\.(jpg|png|webp|svg)$/.test(u || '') ? u : '';
const iso = v => { const d = new Date(v); return v && !isNaN(d) ? d.toISOString().slice(0, 10) : ''; };
const link = u => { try { const x = new URL(u); return x.protocol === 'https:' && !x.username ? x.href.slice(0, 500) : ''; } catch { return ''; } };

// Only the fields a client may see are copied. Private notes and anything unknown are dropped here.
export function snapshot(d, viaDecora) {
  const I = d.issuer || {}, K = d.client || {}, kind = ['quote', 'invoice', 'receipt'].includes(d.kind) ? d.kind : null;
  if (!kind) return null;
  const o = {
    kind, no: S(d.no, 40), rev: Math.max(1, Math.min(99, parseInt(d.rev) || 1)), title: S(d.title, 140), date: iso(d.date), valid: iso(d.valid), due: iso(d.due),
    cur: CUR.includes(d.cur) ? d.cur : 'AED', meas: ['ft', 'in', 'cm', 'mm'].includes(d.meas) ? d.meas : 'm',
    issuer: { name: S(I.name, 100), logo: pic(I.logo), color: /^#[0-9a-f]{6}$/i.test(I.color || '') ? I.color : '#5C1A2E', trn: S(I.trn, 40),
      ...(viaDecora ? {} : { address: S(I.address, 200), phone: S(I.phone, 30), email: S(I.email, 120), web: S(I.web, 120) }) },
    client: { name: S(K.name, 100), company: S(K.company, 100), site: S(K.site, 160), ...(viaDecora ? {} : { phone: S(K.phone, 30), email: S(K.email, 120), address: S(K.address, 200), extra: (Array.isArray(K.extra) ? K.extra : []).slice(0, 8).map(x => ({ l: S(x && x.l, 40), v: S(x && x.v, 160) })).filter(x => x.v) }) },
    sections: (Array.isArray(d.sections) ? d.sections : []).slice(0, 40).map(s => ({ name: S(s.name, 80), t: S(s.t, 12), items: (Array.isArray(s.items) ? s.items : []).slice(0, 80).map(i => ({ n: S(i.n, 140), s: S(i.s, 400), img: pic(i.img), m: ['qty', 'len', 'area', 'dim'].includes(i.m) ? i.m : 'qty', u: S(i.u, 12), l: N(i.l), w: i.m === 'dim' ? S(i.w, 40) : N(i.w), h: i.m === 'dim' ? S(i.h, 40) : N(i.h), d: S(i.d, 40), p: N(i.p), qm: i.qm ? 1 : 0, q: N(i.q), r: N(i.r), opt: !!i.opt })) })),
    disc: N(d.disc), discT: d.discT === '%' ? '%' : 'amt', tax: { name: S(d.tax && d.tax.name, 12), rate: N(d.tax && d.tax.rate), idName: S(d.tax && d.tax.idName, 12) },
    plan: (Array.isArray(d.plan) ? d.plan : []).slice(0, 12).map(p => ({ name: S(p.name, 60), when: S(p.when, 120), pct: N(p.pct) })),
    inc: S(d.inc, 3000), exc: S(d.exc, 3000), terms: S(d.terms, 6000), spec: S(d.spec, 4000), home: S(d.home, 40), photo: pic(d.photo)
  };
  if (kind !== 'quote') Object.assign(o, { bank: S(d.bank, 800), payLink: link(d.payLink), paid: Math.max(0, Math.round(Number(d.paid) || 0)), invoiceNo: S(d.invoiceNo, 40) });
  if (kind === 'receipt') { const p = d.payment || {}; o.payment = { amt: Math.max(0, Math.round(Number(p.amt) || 0)), left: Math.max(0, Math.round(Number(p.left) || 0)), date: iso(p.date), method: S(p.method, 40), ref: S(p.ref, 80) }; }
  return o;
}
function problem(o) {
  const t = C.total(o);
  if (!o.no || !o.client.name || !o.issuer.name) return 'Add your business name and the client name first.';
  if (!t.n || t.bad) return 'Some items have no size or price.';
  if (o.kind === 'quote' && o.plan.length && Math.abs(o.plan.reduce((a, p) => a + Number(p.pct || 0), 0) - 100) > 0.001) return 'Payment stages must add up to 100%.';
  return '';
}
const status = r => ({ token: r.token, kind: r.doc.kind, ref: r.ref, state: r.state, seen: r.seen || null, answer: r.answer || null, note: r.note || '' });
const today = () => new Date().toISOString().slice(0, 10);

// change one record safely even if two people press at the same moment
async function change(store, token, fn) {
  for (let i = 0; i < 6; i++) {
    const cur = await store.getWithMetadata('doc/' + token, { type: 'json' });
    if (!cur) return { error: 'gone' };
    const r = cur.data, out = fn(r);
    if (out && out.error) return out;
    if (out === false) return { rec: r };
    const res = await store.setJSON('doc/' + token, r, { onlyIfMatch: cur.etag });
    if (!res || res.modified !== false) return { rec: r };
    await new Promise(x => setTimeout(x, 20 + Math.random() * 60));
  }
  return { error: 'busy' };
}

export default async (req, context) => {
  const store = getStore({ name: 'decora-docs', consistency: 'strong' }), ip = (context && context.ip) || 'x';

  if (req.method === 'GET') { // the client opens the link
    const t = new URL(req.url).searchParams.get('t') || '';
    if (!TOKEN.test(t)) return json({ error: 'gone' }, 404);
    if (await over('decora-limits', 'docs/view/' + anon(ip), 200, 900000)) return json({ error: 'slow' }, 429);
    const r = await store.get('doc/' + t, { type: 'json' });
    if (!r || r.state === 'withdrawn') return json({ error: 'gone' }, 404);
    if (r.state === 'review' || r.state === 'returned') return json({ error: 'review' }, 403);
    return json({ doc: r.doc, state: r.state, answer: r.answer ? { type: r.answer.type, name: r.answer.name, at: r.answer.at } : null, expired: r.doc.kind === 'quote' && !!r.doc.valid && r.doc.valid < today(), decora: r.via === 'decora' });
  }
  if (req.method !== 'POST') return json({ error: 'Method not allowed' }, 405);
  if (!fromDecora(req)) return json({ error: 'Not allowed' }, 403);
  let b; try { const raw = await req.text(); if (raw.length > 400000) return json({ error: 'This document is too long.' }, 413); b = JSON.parse(raw); } catch { return json({ error: 'Bad request' }, 400); }

  if (b.action === 'seen' || b.action === 'answer') { // from the client page
    if (!TOKEN.test(b.token || '')) return json({ error: 'gone' }, 404);
    if (await over('decora-limits', 'docs/' + b.action + '/' + anon(ip), 40, 900000)) return json({ error: 'Too many tries. Please wait a few minutes.' }, 429);
    if (b.action === 'seen') { const x = await change(store, b.token, r => { if (r.seen || r.state !== 'sent') return false; r.seen = new Date().toISOString(); }); return json({ ok: !x.error }); }
    const type = b.type, name = S(b.name, 80), msg = S(b.message, 1500);
    if (!['accepted', 'declined', 'change'].includes(type)) return json({ error: 'Bad request' }, 400);
    if (name.length < 2) return json({ error: 'Please type your full name.' }, 400);
    if (type === 'accepted' && b.agree !== true) return json({ error: 'Please tick the box to accept.' }, 400);
    if (type === 'change' && msg.length < 3) return json({ error: 'Please tell us what to change.' }, 400);
    const x = await change(store, b.token, r => {
      if (r.state === 'accepted' && type === 'accepted') return false;
      if (r.doc.kind !== 'quote' || r.state !== 'sent') return { error: 'This quotation can no longer be answered.' };
      if (r.doc.valid && r.doc.valid < today()) return { error: 'This quotation has expired. Please ask for a new one.' };
      r.state = type; r.answer = { type, name, message: msg, at: new Date().toISOString(), rev: r.doc.rev, total: C.total(r.doc).total };
      if (type === 'accepted') r.doc.signed = { name, at: r.answer.at };
      (r.log = r.log || []).push({ at: r.answer.at, what: type });
    });
    if (x.error) return json({ error: x.error === 'gone' ? 'This link is no longer active.' : x.error === 'busy' ? 'Please try again.' : x.error }, 409);
    return json({ ok: true, state: x.rec.state });
  }

  const user = await account(req);
  if (!user) return json({ error: 'signed_out' }, 401);
  if (!PRO_ROLES.includes(user.role)) return json({ error: 'This is for professional accounts.' }, 403);
  const me = user.email;

  if (b.action === 'share') {
    if (await over('decora-limits', 'docs/share/' + anon(me), 60, 900000)) return json({ error: 'Too many at once. Please wait a few minutes.' }, 429);
    const via = b.via === 'decora' ? 'decora' : 'own', doc = snapshot(b.doc || {}, via === 'decora');
    if (!doc) return json({ error: 'Bad request' }, 400);
    const bad = problem(doc); if (bad) return json({ error: bad }, 400);
    if (TOKEN.test(b.replaces || '')) { // the older link stops working, unless the client already accepted it
      const x = await change(store, b.replaces, r => { if (r.owner !== me) return { error: 'no' }; if (r.state === 'accepted') return { error: 'accepted' }; r.state = 'withdrawn'; });
      if (x.error === 'accepted') return json({ error: 'The client has already accepted the earlier version.' }, 409);
      if (x.rec) await store.delete('review/' + b.replaces);
    }
    const token = randomBytes(24).toString('base64url'), now = new Date().toISOString();
    const rec = { token, owner: me, ownerName: S(user.business || user.name, 100), ref: S(b.ref, 40), via, state: via === 'decora' && doc.kind === 'quote' ? 'review' : 'sent', doc, at: now, log: [{ at: now, what: 'shared' }] };
    await store.setJSON('doc/' + token, rec);
    if (rec.state === 'review') await store.setJSON('review/' + token, { at: now });
    return json(status(rec));
  }
  if (b.action === 'withdraw') {
    const x = await change(store, String(b.token || ''), r => { if (r.owner !== me) return { error: 'gone' }; if (r.state === 'accepted') return { error: 'accepted' }; r.state = 'withdrawn'; });
    if (x.rec) await store.delete('review/' + b.token);
    return x.error ? json({ error: x.error === 'accepted' ? 'The client has already accepted this.' : 'Not found' }, 409) : json(status(x.rec));
  }
  if (b.action === 'paid') { // keep the balance on the client's invoice page up to date
    const paid = Math.round(Number(b.paid));
    if (!(paid >= 0)) return json({ error: 'Bad request' }, 400);
    const x = await change(store, String(b.token || ''), r => { if (r.owner !== me || r.doc.kind !== 'invoice') return { error: 'gone' }; r.doc.paid = Math.min(paid, C.total(r.doc).total); });
    return x.error ? json({ error: 'Not found' }, 409) : json({ ok: true });
  }
  if (b.action === 'sync') {
    const T = (Array.isArray(b.tokens) ? b.tokens : []).filter(t => TOKEN.test(t)).slice(0, 60);
    const R = await Promise.all(T.map(t => store.get('doc/' + t, { type: 'json' })));
    return json({ items: R.filter(r => r && r.owner === me).map(status) });
  }
  return json({ error: 'Unknown action' }, 400);
};
export const config = { path: '/api/docs' };
