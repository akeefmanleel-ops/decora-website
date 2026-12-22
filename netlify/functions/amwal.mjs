// Amwal Patel chat for decorastudio.space (Netlify Function).
// Needs one environment variable in Netlify: ANTHROPIC_API_KEY
// Optional: AMWAL_MODEL (default claude-haiku-5-5, fast and low cost)
const hits = new Map(); // simple per-IP limit: 30 requests per 10 minutes
export default async (req, context) => {
  if (req.method !== 'POST') return new Response('Method not allowed', { status: 405 });
  const ip = context.ip || 'x', now = Date.now();
  const list = (hits.get(ip) || []).filter(t => now - t < 600000);
  if (list.length >= 30) return new Response('Too many requests', { status: 429 });
  list.push(now); hits.set(ip, list);
  let body;
  try { body = await req.json(); } catch { return new Response('Bad request', { status: 400 }); }
  const messages = Array.isArray(body.messages) ? body.messages.slice(-16) : [];
  if (!messages.length) return new Response('Bad request', { status: 400 });
  const payload = {
    model: process.env.AMWAL_MODEL || 'claude-haiku-5-5',
    max_tokens: Math.min(Number(body.max_tokens) || 700, 1000),
    messages
  };
  if (typeof body.system === 'string') payload.system = body.system.slice(0, 20000);
  if (Array.isArray(body.tools)) payload.tools = body.tools.slice(0, 8);
  if (body.tool_choice && typeof body.tool_choice === 'object') payload.tool_choice = body.tool_choice;
  const r = await fetch('https://api.anthropic.com/v1/messages', {
    method: 'POST',
    headers: { 'content-type': 'application/json', 'x-api-key': process.env.ANTHROPIC_API_KEY, 'anthropic-version': '2023-06-01' },
    body: JSON.stringify(payload)
  });
  const out = await r.text();
  if (!r.ok) console.log('anthropic error', r.status, out.slice(0, 300));
  return new Response(out, { status: r.status, headers: { 'content-type': 'application/json' } });
};
export const config = { path: '/api/amwal' };
