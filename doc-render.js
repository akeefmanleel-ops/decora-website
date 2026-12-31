/* Decora documents: draws quotations, invoices and receipts. Used by the dashboard preview and the client page. */
(function(g){
const C=g.DecoraCalc,esc=s=>String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const day=x=>{const d=new Date(x);return x&&!isNaN(d)?d.toLocaleDateString('en-GB',{day:'numeric',month:'long',year:'numeric'}):''};
const url=u=>/^(https:\/\/|\/api\/media\/|[a-z0-9._-]+\.(jpg|png|webp|svg)$|data:image\/(jpeg|png|webp);base64,)/i.test(u||'')?u:'';
const lines=t=>String(t||'').split('\n').map(x=>x.trim()).filter(Boolean);
const list=t=>lines(t).length?`<ul>${lines(t).map(x=>`<li>${esc(x)}</li>`).join('')}</ul>`:'';
const kv=R=>`<table class="dk">${R.filter(r=>r.some(Boolean)).map(r=>`<tr>${r.map((x,i)=>i%2?`<td>${esc(x)}</td>`:`<th scope="row">${esc(x)}</th>`).join('')}</tr>`).join('')}</table>`;
const n2=(m,c)=>C.money(m,c).slice(c.length+1);
const col=c=>/^#[0-9a-f]{6}$/i.test(c||'')?c:'#5C1A2E';
function sizes(i,meas){if(i.m==='dim'){const L=[['W',i.w],['H',i.h],['D',i.d]].filter(x=>String(x[1]??'').trim()).map(x=>`${x[0]} ${x[1]}`),n=C.num(i.p);return[L.length?`Size: ${L.join(' × ')} ${meas}`:'',n!==null&&n!==1?`${n} pieces`:''].filter(Boolean).join(', ')}const u=meas==='ft'?'ft':'m',p=C.num(i.q);const x=p!==null&&p!==1?`, ${p} pieces`:'';return i.m==='len'?`${i.l} ${u}${x}`:i.m==='area'?`${i.w} × ${i.h} ${u}${x}`:''}
const UL={sqft:'Sq ft',sqm:'Sq m',rm:'Running m',rft:'Running ft',nos:'Nos',set:'Set',job:'Lump sum',point:'Point',visit:'Visit'};
const unit=(i,meas)=>i.m==='dim'?UL[i.u]||i.u:i.m==='len'?(meas==='ft'?'ft':'m'):i.m==='area'?(meas==='ft'?'sq ft':'sq m'):(i.u||'no.');
function html(d){const t=C.total(d),c=t.cur,I=d.issuer||{},K=d.client||{},m=x=>C.money(x,c),q=d.kind==='quote',inv=d.kind==='invoice',rc=d.kind==='receipt';let no=0;const H=x=>`<h2><i>${String(++no).padStart(2,'0')}</i>${x}</h2>`;
 const name=q?'Quotation':rc?'Receipt':(t.rate&&I.trn?'Tax invoice':'Invoice');
 const logo=url(I.logo)?`<img class="dl" src="${esc(I.logo)}" alt="${esc(I.name)}">`:`<b class="dn">${esc(I.name)}</b>`,photo=q&&url(d.photo);
 const from=[I.address,I.phone,I.email,I.web,I.trn?`${d.tax&&d.tax.idName||'TRN'} ${I.trn}`:''].filter(Boolean);
 const top=photo?`<section class="dc"><div class="dcp" style="background-image:url('${esc(photo)}')"><div class="dcl">${logo}</div></div><div class="dcb"><h1>${name}</h1><p>${esc(d.title)}</p></div>${kv([['Prepared for',K.name,'Number',d.no+(d.rev>1?`, revision ${d.rev}`:'')],['Project',d.title,'Date',day(d.date)],['Total',m(t.total),'Valid until',day(d.valid)]])}</section>`
 :`<header class="dh"><div>${logo}${from.length?`<p>${from.map(esc).join('<br>')}</p>`:''}</div><div class="dr"><h1>${name}</h1><p><b>${esc(d.no)}${d.rev>1?`, revision ${d.rev}`:''}</b><br>${day(d.date)}${q&&d.valid?`<br>Valid until ${day(d.valid)}`:''}${inv&&d.due?`<br>Due ${day(d.due)}`:''}</p></div></header>`;
 let b='';
 if(rc){const p=d.payment||{};return `<article class="doc" style="--dc:${col(I.color)}">${top}${kv([['Received from',K.name],['Amount received',m(p.amt)],['Date',day(p.date)],['Paid by',p.method],['Reference',p.ref],['For invoice',d.invoiceNo],['Invoice total',m(t.total)],['Balance left',m(p.left)]])}${foot(I)}</article>`}
 const kr=[['Client',K.name],['Phone',K.phone],['Address',K.address],['Area',K.site],['Email',K.email],['Company',K.company],...(K.extra||[]).map(x=>[x.l||'Note',x.v])].filter(r=>r[1]),pr=[['Project',d.title],['Type',d.home&&!String(d.title).includes(d.home)?d.home:'']].filter(r=>r[1]),al=[...kr.slice(0,1),...pr,...kr.slice(1)],K2=[];for(let i=0;i<al.length;i+=2)K2.push([...al[i],...(al[i+1]||['',''])]);
 b+=`<section>${H(q?'Client and project':'Bill to')}${kv(K2)}</section>`;
 const S=t.secs.filter(s=>s.items.some(i=>!i.opt)),O=t.secs.flatMap(s=>s.items.filter(i=>i.opt)),meas=d.meas;
 const rows=(L,k)=>L.map((i,j)=>`<tr><td class="c">${j+1}</td><td><b>${esc(i.n)}</b>${[i.s,sizes(i,meas)].filter(Boolean).map(x=>`<small>${esc(x)}</small>`).join('')}${url(i.img)?`<img class="di" src="${esc(url(i.img))}" alt="Design for ${esc(i.n)}">`:''}</td><td>${esc(unit(i,meas))}</td><td class="r">${i.qn.toLocaleString('en-US')}</td><td class="r${i.rate?' x':''}">${i.rate?n2(i.rate,c):''}</td><td class="r">${i.amt?n2(i.amt,c):'Included'}</td></tr>`).join('');
 const th=`<thead><tr><th class="c">No.</th><th>Description</th><th>Unit</th><th class="r">Qty</th><th class="r">Rate</th><th class="r">Amount (${esc(c)})</th></tr></thead>`;
 const band=(s,k)=>S.length>1||q?`<tr class="rb"><td colspan="5">${esc(s.name)}</td><td class="r">${n2(s.total,c)}</td></tr>`:'',M=S.filter(s=>s.t!=='service'),W=S.filter(s=>s.t==='service'),two=M.length&&W.length,grp=(L,n)=>L.map((s,k)=>`<tbody>${band(s,k)}${rows(s.items.filter(i=>!i.opt),k+1)}</tbody>`).join('')+(two&&L.length>1?`<tbody class="st"><tr><td colspan="5">${n}</td><td class="r">${n2(L.reduce((a,s)=>a+s.total,0),c)}</td></tr></tbody>`:'');
 b+=`<section>${H(q?'Quotation details':'Details')}<table class="dt">${th}${grp(M,'Interior work total')}${grp(W,'Service work total')}</table></section>`;
 if(q&&O.length)b+=`<section>${H('Optional items')}<p>Not included in the total. Tell us which ones you want.</p><table class="dt">${th}<tbody>${rows(O,'O')}</tbody></table></section>`;
 const paid=d.paid||0;
 b+=`<section class="keep">${H(q?'Price summary':'Amount due')}<table class="ds">${two?`<tr><td>Interior work</td><td class="r">${n2(t.main,c)}</td></tr><tr><td>Service work</td><td class="r">${n2(t.svc,c)}</td></tr>`:''}${t.disc?`<tr><td>Items total</td><td class="r">${n2(t.sub,c)}</td></tr><tr><td>Discount</td><td class="r">−${n2(t.disc,c)}</td></tr>`:''}${t.rate?`<tr><td>Total before ${esc(d.tax.name||'tax')}</td><td class="r">${n2(t.net,c)}</td></tr><tr><td>${esc(d.tax.name||'Tax')} ${t.rate}%</td><td class="r">${n2(t.tax,c)}</td></tr>`:''}${inv&&paid?`<tr><td>Invoice total</td><td class="r">${n2(t.total,c)}</td></tr><tr><td>Paid</td><td class="r">−${n2(paid,c)}</td></tr>`:''}</table><div class="dg"><span>${inv?(paid>=t.total&&t.total?'Paid in full':'Amount due'):'Grand total'}</span><b>${m(inv?Math.max(0,t.total-paid):t.total)}</b></div></section>`;
 if(q&&(d.plan||[]).length){const A=C.split(t.total,d.plan);b+=`<section class="keep">${H('Payment stages')}<table class="dt"><thead><tr><th>Stage</th><th>When</th><th class="r">Share</th><th class="r">Amount (${esc(c)})</th></tr></thead><tbody>${d.plan.map((p,k)=>`<tr><td><b>${esc(p.name)}</b></td><td>${esc(p.when)}</td><td class="r">${esc(p.pct)}%</td><td class="r">${n2(A[k],c)}</td></tr>`).join('')}</tbody></table></section>`}
 if(inv&&lines(d.bank).length)b+=`<section class="keep">${H('How to pay')}<p class="pre">${esc(d.bank)}</p></section>`;
 if(q&&lines(d.spec).length)b+=`<section class="keep">${H('Material specification')}${list(d.spec)}</section>`;
 if(q&&(lines(d.inc).length||lines(d.exc).length))b+=`<section class="keep">${H('What is included')}<div class="d2">${lines(d.inc).length?`<div><h3>Included</h3>${list(d.inc)}</div>`:''}${lines(d.exc).length?`<div><h3>Not included</h3>${list(d.exc)}</div>`:''}</div></section>`;
 if(lines(d.terms).length)b+=`<section>${H(q?'Terms':'Notes')}${list(d.terms)}</section>`;
 if(q)b+=`<section class="keep">${H('Acceptance')}${d.signed?`<p>Accepted by <b>${esc(d.signed.name)}</b> on ${day(d.signed.at)}.</p>`:`<div class="dsg"><div>Client: name, signature and date</div><div>${esc(I.name)}: name, signature and date</div></div>`}</section>`;
 return `<article class="doc" style="--dc:${col(I.color)}">${top}${b}${foot(I,photo?from:[])}</article>`}
const foot=(I,f=[])=>`<footer class="df">${esc([I.name,...f].filter(Boolean).join('  |  '))}</footer>`;
g.DecoraDoc={html,day,esc,url,unit};
})(typeof globalThis!=='undefined'?globalThis:window);
