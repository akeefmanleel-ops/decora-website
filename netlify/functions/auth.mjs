// Decora accounts (Netlify Function + Netlify Blobs). No extra service needed.
// Passwords are stored only as scrypt hashes. Sessions are signed tokens (HMAC-SHA256)
// with a secret generated on first use and kept in the private "decora-auth" store.
import { getStore } from '@netlify/blobs';
import { scryptSync, randomBytes, timingSafeEqual, createHmac } from 'node:crypto';
import { over, anon } from '../lib/limit.mjs';

const ALLOWED_HOSTS = ['decorastudio.space', 'www.decorastudio.space', 'lucky-selkie-4a3023.netlify.app'];
const ROLES = ['homeowner', 'business', 'studio', 'joinery', 'designer', 'architect', 'visualiser'];
const PROFILE_KEYS = ['role', 'kind', 'plans', 'emirate', 'property', 'timing', 'budget', 'styles', 'business', 'based', 'experience', 'team', 'services', 'website', 'whatsapp_updates'];
const DAYS30 = 30 * 86400000;

const json = (body, status = 200) => new Response(JSON.stringify(body), { status, headers: { 'content-type': 'application/json', 'cache-control': 'no-store' } });
const clean = (v, n = 200) => String(v ?? '').replace(/[<>]/g, '').trim().slice(0, n);
const validEmail = e => /^[^@\s]{1,64}@[^@\s]{1,190}\.[^@\s]{2,24}$/.test(e);

function fromDecora(req) {
  const src = req.headers.get('origin') || req.headers.get('referer') || '';
  try { const h = new URL(src).hostname; return ALLOWED_HOSTS.includes(h) || h.endsWith('--lucky-selkie-4a3023.netlify.app'); } catch { return false; }
}

async function secret(store) {
  let s = await store.get('config/secret');
  if (!s) { s = randomBytes(32).toString('hex'); await store.set('config/secret', s); }
  return s;
}
function sign(payload, key) {
  const body = Buffer.from(JSON.stringify(payload)).toString('base64url');
  return body + '.' + createHmac('sha256', key).update(body).digest('base64url');
}
function verify(token, key) {
  const [body, sig] = String(token || '').split('.');
  if (!body || !sig) return null;
  const want = createHmac('sha256', key).update(body).digest('base64url');
  if (want.length !== sig.length || !timingSafeEqual(Buffer.from(want), Buffer.from(sig))) return null;
  try { const p = JSON.parse(Buffer.from(body, 'base64url').toString()); return p.exp > Date.now() ? p : null; } catch { return null; }
}
const hashPw = (pw, salt) => scryptSync(pw, salt, 64).toString('hex');
const pub = u => { const { hash, salt, ...rest } = u; return rest; };
const strong = pw => typeof pw === 'string' && pw.length >= 8 && pw.length <= 200 && /\d/.test(pw) && /[a-z]/.test(pw) && /[A-Z]/.test(pw);

// 15-minute windows. Emails and IP addresses are stored only as short hashes.
const tooMany = (kind, who, max) => over('decora-limits', 'auth/' + kind + '/' + anon(who), max, 900000);
// checked when an email has no account, so both answers take the same time
const DUMMY = { salt: '00', hash: scryptSync('no-such-user', '00', 64).toString('hex') };

export default async (req, context) => {
  if (req.method !== 'POST') return json({ error: 'Method not allowed' }, 405);
  if (!fromDecora(req)) return json({ error: 'Not allowed' }, 403);
  let b; try { b = await req.json(); } catch { return json({ error: 'Bad request' }, 400); }
  const store = getStore('decora-auth');
  const key = await secret(store);
  const ip = context.ip || req.headers.get('x-nf-client-connection-ip') || 'x';
  const action = b.action;

  if (action === 'signup') {
    if (await tooMany('signup', ip, 8)) return json({ error: 'Too many sign-ups from this connection. Try again in 15 minutes.' }, 429);
    const email = clean(b.email, 254).toLowerCase(), name = clean(b.name, 80), phone = clean(b.phone, 30);
    if (!validEmail(email)) return json({ error: 'Please enter a valid email.' }, 400);
    if (name.length < 2) return json({ error: 'Please enter your full name.' }, 400);
    if (phone.replace(/\D/g, '').length < 7) return json({ error: 'Please enter a valid mobile number.' }, 400);
    if (!strong(b.password)) return json({ error: 'Password needs 8+ characters, a number, and upper and lower case.' }, 400);
    if (await store.get('users/' + email)) return json({ error: 'exists' }, 409);
    const salt = randomBytes(16).toString('hex');
    const user = { email, name, phone, country: clean(b.country, 60), created: new Date().toISOString(), hash: hashPw(b.password, salt), salt };
    const made = await store.setJSON('users/' + email, user, { onlyIfNew: true });
    if (made && made.modified === false) return json({ error: 'exists' }, 409);
    return json({ token: sign({ e: email, exp: Date.now() + DAYS30 }, key), user: pub(user) });
  }

  if (action === 'login') {
    const email = clean(b.email, 254).toLowerCase();
    if (await tooMany('loginip', ip, 30) || await tooMany('login', email, 10)) return json({ error: 'Too many attempts. Try again in 15 minutes.' }, 429);
    const user = await store.get('users/' + email, { type: 'json' });
    const pw = String(b.password || '').slice(0, 200);
    const u = user || DUMMY;
    const ok = timingSafeEqual(Buffer.from(hashPw(pw, u.salt), 'hex'), Buffer.from(u.hash, 'hex')) && !!user;
    // same answer for a wrong email and a wrong password, so nobody can check who has an account
    if (!ok) return json({ error: 'bad' }, 401);
    return json({ token: sign({ e: email, exp: Date.now() + DAYS30 }, key), user: pub(user) });
  }

  const tok = verify((req.headers.get('authorization') || '').replace(/^Bearer /, ''), key);
  if (!tok) return json({ error: 'signed_out' }, 401);
  const user = await store.get('users/' + tok.e, { type: 'json' });
  if (!user) return json({ error: 'signed_out' }, 401);

  if (action === 'me') return json({ user: pub(user) });

  if (action === 'update') {
    const p = b.profile || {};
    for (const k of PROFILE_KEYS) if (k in p) user[k] = clean(p[k], 400);
    if (user.role && !ROLES.includes(user.role)) delete user.role;
    user.updated = new Date().toISOString();
    await store.setJSON('users/' + user.email, user);
    return json({ user: pub(user) });
  }

  if (action === 'get-data') {
    const d = await store.get('data/' + user.email, { type: 'json' });
    const isPro = ['studio', 'joinery', 'designer', 'architect', 'visualiser'].includes(user.role);
    return json({ data: d || {}, plan: user.plan || (isPro ? 'pro' : 'listed'), founding: !user.plan && isPro });
  }

  if (action === 'set-data') {
    const k = String(b.key || '');
    if (!['pro', 'home'].includes(k)) return json({ error: 'Bad key' }, 400);
    const raw = JSON.stringify(b.value ?? null);
    if (raw.length > 1500000) return json({ error: 'Too much data. Remove some items and try again.' }, 413);
    if (await tooMany('save', user.email, 240)) return json({ error: 'Saving too often. Wait a minute.' }, 429);
    const d = (await store.get('data/' + user.email, { type: 'json' })) || {};
    d[k] = JSON.parse(raw); d.updated = new Date().toISOString();
    await store.setJSON('data/' + user.email, d);
    return json({ ok: true, updated: d.updated });
  }

  if (action === 'upload') {
    const m = /^data:image\/(jpeg|png|webp);base64,([A-Za-z0-9+/=]+)$/.exec(String(b.image || ''));
    if (!m) return json({ error: 'Please upload a JPG, PNG or WebP photo.' }, 400);
    const buf = Buffer.from(m[2], 'base64');
    if (buf.length > 1200000) return json({ error: 'Photo is too large.' }, 413);
    const count = Number(user.uploads || 0);
    if (count >= 150) return json({ error: 'Photo limit reached for this account.' }, 429);
    if (await tooMany('up', user.email, 60)) return json({ error: 'Too many uploads. Wait a few minutes.' }, 429);
    const id = randomBytes(12).toString('hex') + '.' + (m[1] === 'jpeg' ? 'jpg' : m[1]);
    await getStore('decora-media').set(id, buf, { metadata: { type: 'image/' + m[1], owner: user.email } });
    user.uploads = count + 1; await store.setJSON('users/' + user.email, user);
    return json({ url: '/api/media/' + id });
  }
  return json({ error: 'Unknown action' }, 400);
};

export const config = { path: '/api/auth' };
