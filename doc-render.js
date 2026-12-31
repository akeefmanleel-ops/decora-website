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
function sizes(i,meas){if(i.m==='dim'){const L=[['W',i.w],['H',i.h],['D',i.d]].filter(x=>String(x[1]??'').trim()).map(x=>`${x[0]}\u00a0${x[1]}`),n=C.num(i.p);return[L.length?`${L.join('\u00a0× ')}\u00a0${meas}`:'',n!==null&&n!==1?`${n} pieces`:''].filter(Boolean).join(', ')}const u=meas==='ft'?'ft':'m',p=C.num(i.q);const x=p!==null&&p!==1?`, ${p} pieces`:'';return i.m==='len'?`${i.l} ${u}${x}`:i.m==='area'?`${i.w} × ${i.h} ${u}${x}`:''}
const UL={sqft:'Sq ft',sqm:'Sq m',rm:'Running m',rft:'Running ft',nos:'Nos',set:'Set',job:'Lump sum',point:'Point',visit:'Visit'};
const unit=(i,meas)=>i.m==='dim'?UL[i.u]||i.u:i.m==='len'?(meas==='ft'?'ft':'m'):i.m==='area'?(meas==='ft'?'sq ft':'sq m'):(i.u||'no.');
/* amount in words, in lakh and crore for rupees */
const W1='zero one two three four five six seven eight nine ten eleven twelve thirteen fourteen fifteen sixteen seventeen eighteen nineteen'.split(' '),W10='x x twenty thirty forty fifty sixty seventy eighty ninety'.split(' ');
const under=n=>n<20?W1[n]:n<100?W10[n/10|0]+(n%10?'-'+W1[n%10]:''):W1[n/100|0]+' hundred'+(n%100?' and '+under(n%100):'');
function say(n,ind){if(!n)return'zero';const P=ind?[[1e7,'crore'],[1e5,'lakh'],[1e3,'thousand']]:[[1e9,'billion'],[1e6,'million'],[1e3,'thousand']];let o=[];for(const [v,w] of P){const k=Math.floor(n/v);if(k){o.push((k<1000?under(k):say(k,ind))+' '+w);n%=v}}if(n)o.push(under(n));return o.join(' ')}
const CW={AED:['dirhams','fils'],INR:['rupees','paise'],SAR:['Saudi riyals','halalas'],QAR:['Qatari riyals','dirhams'],KWD:['Kuwaiti dinars','fils'],BHD:['Bahraini dinars','fils'],OMR:['Omani rials','baisa'],USD:['US dollars','cents'],EUR:['euros','cents'],GBP:['pounds','pence']};
function words(m,c){const p=C.pow(c),w=CW[c]||[c,''],i=Math.floor(m/p),f=m%p,t=`${say(i,c==='INR')} ${i===1?w[0].replace(/s$/,''):w[0]}${f?` and ${say(f,false)} ${w[1]}`:''} only`;return t[0].toUpperCase()+t.slice(1)}
function html(d){const t=C.total(d),c=t.cur,I=d.issuer||{},K=d.client||{},m=x=>C.money(x,c),q=d.kind==='quote',inv=d.kind==='invoice',rc=d.kind==='receipt';let no=0;const H=x=>`<h2><i>${String(++no).padStart(2,'0')}</i>${x}</h2>`;
 const name=q?'Quotation':rc?'Receipt':(t.rate&&I.trn?'Tax invoice':'Invoice');
 const logo=url(I.logo)?`<img class="dl" src="${esc(I.logo)}" alt="${esc(I.name)}">`:`<b class="dn">${esc(I.name)}</b>`,photo=q&&url(d.photo);
 const from=[I.address,I.phone,I.email,I.web,I.trn?`${d.tax&&d.tax.idName||'TRN'} ${I.trn}`:''].filter(Boolean);
 const top=photo?`<section class="dc"><div class="dcp" style="background-image:url('${esc(photo)}')"><div class="dcl">${logo}</div></div><div class="dcb"><h1>${name}</h1><p>${esc(d.title)}</p></div>${kv([['Prepared for',K.name,'Number',d.no+(d.rev>1?`, revision ${d.rev}`:'')],['Project',d.title,'Date',day(d.date)],['Total',m(t.total),'Valid until',day(d.valid)]])}</section>`
 :`<header class="dh"><div>${logo}${from.length?`<p>${from.map(esc).join('<br>')}</p>`:''}</div><div class="dr"><h1>${name}</h1><p><b>${esc(d.no)}${d.rev>1?`, revision ${d.rev}`:''}</b><br>${day(d.date)}${q&&d.valid?`<br>Valid until ${day(d.valid)}`:''}${inv&&d.due?`<br>Due ${day(d.due)}`:''}</p></div></header>`;
 let b='';
 if(rc){const p=d.payment||{};return `<article class="doc" style="--dc:${col(I.color)}">${top}${kv([['Received from',K.name],['Amount received',m(p.amt)],['In words',words(p.amt||0,c)],['Date',day(p.date)],['Paid by',p.method],['Reference',p.ref],['For invoice',d.invoiceNo],['Invoice total',m(t.total)],['Balance left',m(p.left)]])}${foot(I)}</article>`}
 const kr=[['Client',K.name],['Phone',K.phone],['Address',K.address],['Area',K.site],['Email',K.email],['Company',K.company],...(K.extra||[]).map(x=>[x.l||'Note',x.v])].filter(r=>r[1]),pr=[['Project',d.title],['Type',d.home&&!String(d.title).includes(d.home)?d.home:'']].filter(r=>r[1]),al=[...kr.slice(0,1),...pr,...kr.slice(1)],K2=[];for(let i=0;i<al.length;i+=2)K2.push([...al[i],...(al[i+1]||['',''])]);
 b+=`<section>${H(q?'Client and project':'Bill to')}${kv(K2)}</section>`;
 const S=t.secs.filter(s=>s.items.some(i=>!i.opt)),O=t.secs.flatMap(s=>s.items.filter(i=>i.opt)),meas=d.meas;
 const Z=t.secs.some(s=>s.items.some(i=>sizes(i,meas))),N=Z?6:5;
 const rows=L=>L.map((i,j)=>`<tr class="ki"><td class="c">${j+1}</td><td class="knm"><b>${esc(i.n)}</b>${i.s?`<small>${esc(i.s)}</small>`:''}${url(i.img)?`<img class="di" src="${esc(url(i.img))}" alt="Design for ${esc(i.n)}">`:''}</td>${Z?`<td class="ksz">${esc(sizes(i,meas))}</td>`:''}<td class="kun">${esc(unit(i,meas))}</td><td class="r kqy">${i.qn.toLocaleString('en-US')}</td><td class="r krt${i.rate?' x':''}">${i.rate?n2(i.rate,c):''}</td><td class="r kam">${i.amt?n2(i.amt,c):'Included'}</td></tr>`).join('');
 const th=`<thead><tr><th class="c">No.</th><th>Description</th>${Z?'<th>Size</th>':''}<th>Unit</th><th class="r">Qty</th><th class="r">Rate</th><th class="r">Amount (${esc(c)})</th></tr></thead>`;
 const M=S.filter(s=>s.t!=='service'),W=S.filter(s=>s.t==='service'),two=M.length&&W.length,grp=L=>L.map(s=>{const g=S.length>1||q;return `<tbody>${g?`<tr class="rb"><td colspan="${N+1}">${esc(s.name)}</td></tr>`:''}${rows(s.items.filter(i=>!i.opt))}${g?`<tr class="st"><td colspan="${N}">${esc(s.name)} total</td><td class="r">${n2(s.total,c)}</td></tr>`:''}</tbody>`}).join('');
 b+=`<section>${H(q?'Quotation details':'Details')}<table class="dt">${th}${grp(M)}${grp(W)}</table></section>`;
 if(q&&O.length)b+=`<section>${H('Optional items')}<p>Not included in the total. Tell us which ones you want.</p><table class="dt">${th}<tbody>${rows(O)}</tbody></table></section>`;
 const paid=d.paid||0,big=inv?Math.max(0,t.total-paid):t.total;
 b+=`<section class="keep">${H(q?'Price summary':'Amount due')}<table class="ds">${two?`<tr><td>Interior work</td><td class="r">${n2(t.main,c)}</td></tr><tr><td>Service work</td><td class="r">${n2(t.svc,c)}</td></tr>`:''}${t.disc?`<tr><td>Items total</td><td class="r">${n2(t.sub,c)}</td></tr><tr><td>Discount</td><td class="r">−${n2(t.disc,c)}</td></tr>`:''}${t.rate?`<tr><td>Total before ${esc(d.tax.name||'tax')}</td><td class="r">${n2(t.net,c)}</td></tr><tr><td>${esc(d.tax.name||'Tax')} ${t.rate}%</td><td class="r">${n2(t.tax,c)}</td></tr>`:''}${inv&&paid?`<tr><td>Invoice total</td><td class="r">${n2(t.total,c)}</td></tr><tr><td>Paid</td><td class="r">−${n2(paid,c)}</td></tr>`:''}</table><div class="dg"><span>${inv?(paid>=t.total&&t.total?'Paid in full':'Amount due'):'Grand total'}</span><b>${m(inv?Math.max(0,t.total-paid):t.total)}</b></div>${big?`<p class="dw">In words: <b>${esc(words(big,c))}</b></p>`:''}</section>`;
 if(q&&(d.plan||[]).length){const A=C.split(t.total,d.plan);b+=`<section class="keep">${H('Payment stages')}<table class="dt"><thead><tr><th>Stage</th><th>When</th><th class="r">Share</th><th class="r">Amount (${esc(c)})</th></tr></thead><tbody>${d.plan.map((p,k)=>`<tr class="kp"><td><b>${esc(p.name)}</b></td><td>${esc(p.when)}</td><td class="r">${esc(p.pct)}%</td><td class="r">${n2(A[k],c)}</td></tr>`).join('')}</tbody></table></section>`}
 if(inv&&lines(d.bank).length)b+=`<section class="keep">${H('How to pay')}<p class="pre">${esc(d.bank)}</p></section>`;
 if(q&&lines(d.spec).length)b+=`<section class="keep">${H('Material specification')}${list(d.spec)}</section>`;
 if(q&&(lines(d.inc).length||lines(d.exc).length))b+=`<section class="keep">${H('What is included')}<div class="d2">${lines(d.inc).length?`<div><h3>Included</h3>${list(d.inc)}</div>`:''}${lines(d.exc).length?`<div><h3>Not included</h3>${list(d.exc)}</div>`:''}</div></section>`;
 if(lines(d.terms).length)b+=`<section>${H(q?'Terms':'Notes')}${list(d.terms)}</section>`;
 if(q)b+=`<section class="keep">${H('Acceptance')}${d.signed?`<p>Accepted by <b>${esc(d.signed.name)}</b> on ${day(d.signed.at)}.</p>`:`<table class="dsx"><tr><th>Customer signature</th><th>Authorised signature</th></tr><tr><td></td><td></td></tr><tr><td><b>${esc(K.name)}</b><br>Date:</td><td><b>${esc(I.name)}</b><br>Date:</td></tr></table>`}</section>`;
 return `<article class="doc" style="--dc:${col(I.color)}">${top}${b}${foot(I,photo?from:[])}</article>`}
const foot=(I,f=[])=>`<footer class="df">${esc([I.name,...f].filter(Boolean).join('  |  '))}</footer>`;
g.DecoraDoc={html,words,day,esc,url,unit};
})(typeof globalThis!=='undefined'?globalThis:window);
