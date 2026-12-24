// Runs by itself each time a Netlify form on decorastudio.space receives a verified submission.
// 1) Saves the submission to the private "decora-intake" store, so admin.html can list and approve it.
// 2) Sends an instant email alert IF the owner has added RESEND_API_KEY and ALERT_EMAIL in Netlify
//    (Project configuration → Environment variables). Without them, step 2 is skipped quietly.
import { getStore } from '@netlify/blobs';

const LABELS = {
  'designer-intake': 'New designer application',
  'studio-registration': 'New studio registration',
  'account-signup': 'New account sign-up',
  'quote-request': 'New quote request',
  'consultation': 'New consultation request'
};
const esc = s => String(s ?? '').replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));

export default async (req) => {
  let body;
  try { body = await req.json(); } catch { return new Response('bad request', { status: 400 }); }
  const p = body && body.payload;
  if (!p || !p.id) return new Response('no payload', { status: 400 });

  const rec = {
    id: String(p.id),
    form: String(p.form_name || p.data?.['form-name'] || 'form'),
    created_at: p.created_at || new Date().toISOString(),
    data: p.data || {},
    status: 'new'
  };
  delete rec.data.ip; delete rec.data.user_agent; delete rec.data.referrer;
  await getStore('decora-intake').setJSON('sub/' + rec.id, rec);

  const key = process.env.RESEND_API_KEY, to = process.env.ALERT_EMAIL;
  if (key && to) {
    const d = rec.data;
    const name = d.name || d.full_name || d.studio || d.business || 'Someone';
    const rows = Object.entries(d)
      .filter(([k, v]) => typeof v === 'string' && v && !/^project\d+$/.test(k) && k !== 'form-name')
      .slice(0, 25)
      .map(([k, v]) => `<tr><td style="padding:4px 10px;color:#5F5458">${esc(k)}</td><td style="padding:4px 10px"><b>${esc(v).slice(0, 400)}</b></td></tr>`).join('');
    const photos = Object.keys(d).filter(k => /^project\d+$/.test(k) && d[k]).length;
    const html = `<div style="font-family:Arial,sans-serif;color:#2B1B20"><h2 style="color:#5C1A2E">${esc(LABELS[rec.form] || 'New form submission')}</h2>
<p>${esc(name)} just sent the <b>${esc(rec.form)}</b> form on decorastudio.space${photos ? ` with ${photos} photos` : ''}.</p>
<table style="border-collapse:collapse;font-size:14px">${rows}</table>
<p style="margin-top:18px"><a href="https://decorastudio.space/admin.html" style="background:#5C1A2E;color:#fff;padding:10px 18px;border-radius:8px;text-decoration:none">Open admin to approve</a></p></div>`;
    try {
      await fetch('https://api.resend.com/emails', {
        method: 'POST',
        headers: { authorization: 'Bearer ' + key, 'content-type': 'application/json' },
        body: JSON.stringify({ from: process.env.ALERT_FROM || 'Decora Alerts <onboarding@resend.dev>', to: [to], subject: `${LABELS[rec.form] || 'New submission'}: ${name}`, html })
      });
    } catch { /* the submission is still saved */ }
  }
  return new Response('ok');
};
