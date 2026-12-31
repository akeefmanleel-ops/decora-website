/* Decora documents: draws quotations, invoices and receipts. Used by the dashboard preview and the client page. */
(function(g){
const C=g.DecoraCalc,esc=s=>String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const day=x=>{const d=new Date(x);return x&&!isNaN(d)?d.toLocaleDateString('en-GB',{day:'numeric',month:'long',year:'numeric'}):''};
const url=u=>/^(https:\/\/|\/api\/media\/|[a-z0-9._-]+\.(jpg|png|webp|svg)$|data:image\/(jpeg|png|webp);base64,)/i.test(u||'')?u:'';
const lines=t=>String(t||'').split('\n').map(x=>x.trim()).filter(Boolean);
const list=t=>lines(t).length?`<ul>${lines(t).map(x=>`<li>${esc(x)}</li>`).join('')}</ul>`:'';
const n2=(m,c)=>C.money(m,c).slice(c.length+1);
const col=c=>/^#[0-9a-f]{6}$/i.test(c||'')?c:'#5C1A2E';
function sizes(i,meas){if(i.m==='dim'){const L=[['W',i.w],['H',i.h],['D',i.d]].filter(x=>String(x[1]??'').trim()).map(x=>`${x[0]} ${x[1]}`),n=C.num(i.p);return[L.length?`Size: ${L.join(' × ')} ${meas}`:'',n!==null&&n!==1?`${n} pieces`:''].filter(Boolean).join(', ')}const u=meas==='ft'?'ft':'m',p=C.num(i.q);const x=p!==null&&p!==1?`, ${p} pieces`:'';return i.m==='len'?`${i.l} ${u}${x}`:i.m==='area'?`${i.w} × ${i.h} ${u}${x}`:''}
const UL={sqft:'Sq ft',sqm:'Sq m',rm:'Running m',rft:'Running ft',nos:'Nos',set:'Set',job:'Lump sum',point:'Point',visit:'Visit'};
const unit=(i,meas)=>i.m==='dim'?UL[i.u]||i.u:i.m==='len'?(meas==='ft'?'ft':'m'):i.m==='area'?(meas==='ft'?'sq ft':'sq m'):(i.u||'no.');
/* amount in words, in lakh and crore for rupees */
const W1='zero one two three four five six seven eight nine ten eleven twelve thirteen fourteen fifteen sixteen seventeen eighteen nineteen'.split(' '),W10='x x twenty thirty forty fifty sixty seventy eighty ninety'.split(' ');
const under=n=>n<20?W1[n]:n<100?W10[n/10|0]+(n%10?'-'+W1[n%10]:''):W1[n/100|0]+' hundred'+(n%100?' and '+under(n%100):'');
function say(n,ind){if(!n)return'zero';const P=ind?[[1e7,'crore'],[1e5,'lakh'],[1e3,'thousand']]:[[1e9,'billion'],[1e6,'million'],[1e3,'thousand']];let o=[];for(const [v,w] of P){const k=Math.floor(n/v);if(k){o.push((k<1000?under(k):say(k,ind))+' '+w);n%=v}}if(n)o.push(under(n));return o.join(' ')}
const CW={AED:['dirhams','fils'],INR:['rupees','paise'],SAR:['Saudi riyals','halalas'],QAR:['Qatari riyals','dirhams'],KWD:['Kuwaiti dinars','fils'],BHD:['Bahraini dinars','fils'],OMR:['Omani rials','baisa'],USD:['US dollars','cents'],EUR:['euros','cents'],GBP:['pounds','pence']};
function words(m,c){const p=C.pow(c),w=CW[c]||[c,''],i=Math.floor(m/p),f=m%p,t=`${say(i,c==='INR')} ${i===1?w[0].replace(/s$/,''):w[0]}${f?` and ${say(f,false)} ${w[1]}`:''} only`;return t[0].toUpperCase()+t.slice(1)}
const strip=L=>{L=L.filter(x=>x&&x[1]);return `<dl class="dm" style="--n:${L.length}">${L.map(x=>`<div${x[2]?' class="tt"':''}><dt>${esc(x[0])}</dt><dd>${esc(x[1])}</dd></div>`).join('')}</dl>`};
const party=(h,n,L)=>`<div><h4>${h}</h4><b>${esc(n)}</b>${L.filter(Boolean).map(x=>`<span>${esc(x)}</span>`).join('')}</div>`;
const blk=(h,t)=>lines(t).length?`<div><h2>${h}</h2>${list(t)}</div>`:'';
function html(d){const t=C.total(d),c=t.cur,I=d.issuer||{},K=d.client||{},m=x=>C.money(x,c),q=d.kind==='quote',inv=d.kind==='invoice',rc=d.kind==='receipt',meas=d.meas,paid=d.paid||0,due=Math.max(0,t.total-paid);
 const name=q?'Quotation':rc?'Receipt':(t.rate&&I.trn?'Tax invoice':'Invoice'),no=d.no+(d.rev>1?`, revision ${d.rev}`:'');
 const logo=url(I.logo)?`<img class="dl" src="${esc(I.logo)}" alt="${esc(I.name)}">`:`<b class="dn">${esc(I.name)}</b>`,photo=q&&url(d.photo);
 const from=[url(I.logo)?I.name:'',I.address,I.phone,I.email,I.web,I.trn?`${d.tax&&d.tax.idName||'TRN'} ${I.trn}`:''].filter(Boolean);
 const safe=x=>String(x||'').replace(/[\\"<>\n\r]/g,' ').slice(0,90);
 const page=`<style>@media print{@page{@bottom-left{content:"${safe(I.name)}, ${name} ${safe(d.no)}"}}}</style>`;
 const M=q?[['Quotation no.',no],['Date',day(d.date)],['Valid until',day(d.valid)],['Grand total',m(t.total),1]]:inv?[['Invoice no.',no],['Date',day(d.date)],['Due date',day(d.due)],[due||!t.total?'Amount due':'Status',due||!t.total?m(due):'Paid in full',1]]:[['Receipt no.',no],['Date',day((d.payment||{}).date||d.date)],['For invoice',d.invoiceNo],['Amount received',m((d.payment||{}).amt),1]];
 const open=`<article class="doc" style="--dc:${col(I.color)}">${page}`,top=`<header class="dh"><div>${logo}</div><p>${from.map(esc).join('<br>')}</p></header>`;
 const people=`<section class="dp">${party(q?'Prepared for':rc?'Received from':'Bill to',K.name,[K.company,K.phone,K.email])}${party('Project',d.title||d.home||K.site||'',[d.home&&!String(d.title||'').includes(d.home)?d.home:'',K.address,d.title||d.home?K.site:'',...(K.extra||[]).map(x=>`${x.l||'Note'}: ${x.v}`)])}</section>`;
 const cover=photo?`<section class="dc">${`<div class="dcl">${logo}</div>`}<img src="${esc(photo)}" alt=""><h1>${esc(d.title||name)}</h1><p>${name} for ${esc(K.name)}</p>${strip(M)}</section>`:'';
 const intro=`${top}<h1>${name}</h1>${strip(M)}`;
 if(rc){const p=d.payment||{};return `${open}${intro}${people}<section class="keep"><table class="dr2">${[['Amount received',m(p.amt)],['In words',words(p.amt||0,c)],['Paid by',p.method],['Reference',p.ref],['Invoice total',m(t.total)],['Balance left',m(p.left)]].filter(r=>r[1]).map(r=>`<tr><th scope="row">${r[0]}</th><td>${esc(r[1])}</td></tr>`).join('')}</table></section>${foot(I)}</article>`}
 const S=t.secs.filter(s=>s.items.some(i=>!i.opt)),O=t.secs.flatMap(s=>s.items.filter(i=>i.opt));
 const cell=i=>{const im=url(i.img),x=`<b>${esc(i.n)}</b>${[i.s,sizes(i,meas)].filter(Boolean).map(v=>`<small>${esc(v)}</small>`).join('')}`;return im?`<div class="wi"><img src="${esc(im)}" alt="Design for ${esc(i.n)}"><div>${x}</div></div>`:x};
 const rows=L=>L.map((i,j)=>`<tr><td class="c">${j+1}</td><td>${cell(i)}</td><td>${esc(unit(i,meas))}</td><td class="r">${i.qn.toLocaleString('en-US')}</td><td class="r${i.rate?' x':''}">${i.rate?n2(i.rate,c):''}</td><td class="r a">${i.amt?n2(i.amt,c):'Included'}</td></tr>`).join('');
 const th=`<thead><tr><th class="c">No.</th><th>Description</th><th>Unit</th><th class="r">Qty</th><th class="r">Rate</th><th class="r">Amount (${esc(c)})</th></tr></thead>`,band=(n,v)=>`<tr class="rb"><td colspan="5">${esc(n)}</td><td class="r">${v}</td></tr>`;
 let b=`${people}<section><table class="dt">${th}${S.map(s=>{const R=rows(s.items.filter(i=>!i.opt)),k=R.indexOf('</tr>')+5;return S.length>1||q?`<tbody>${band(s.name,n2(s.total,c))}${R}</tbody>`:`<tbody>${R}</tbody>`}).join('')}</table></section>`;
 const two=t.main&&t.svc,sum=[...(two?[['Interior work',n2(t.main,c)],['Service work',n2(t.svc,c)]]:t.disc||t.rate?[['Items total',n2(t.sub,c)]]:[]),...(t.disc?[['Discount','−'+n2(t.disc,c)]]:[]),...(t.rate?[...(t.disc||two?[[`Total before ${(d.tax||{}).name||'tax'}`,n2(t.net,c)]]:[]),[`${(d.tax||{}).name||'Tax'} ${t.rate}%`,n2(t.tax,c)]]:[]),...(inv&&paid?[['Invoice total',n2(t.total,c)],['Paid','−'+n2(paid,c)]]:[])];
 const big=inv?due:t.total,pay=inv&&(lines(d.bank).length||link(d.payLink))&&due;
 b+=`<section class="keep dq"><div>${pay?`<h2>How to pay</h2>${lines(d.bank).length?`<p class="pre">${esc(d.bank)}</p>`:''}${link(d.payLink)?`<p><a href="${esc(link(d.payLink))}">Pay online</a></p>`:''}`:''}${big?`<h4>Amount in words</h4><p>${esc(words(big,c))}</p>`:''}</div><div><table class="ds">${sum.map(r=>`<tr><td>${esc(r[0])}</td><td class="r">${r[1]}</td></tr>`).join('')}</table><div class="dg"><span>${inv?(due||!t.total?'Amount due':'Paid in full'):'Grand total'}</span><b>${m(inv&&!due&&t.total?t.total:big)}</b></div></div></section>`;
 if(q&&O.length)b+=`<section><h2>Optional items</h2><p>Not included in the total. Tell us which ones you want.</p><table class="dt">${th}<tbody>${rows(O)}</tbody></table></section>`;
 if(q&&(d.plan||[]).length){const A=C.split(t.total,d.plan);b+=`<section class="keep"><h2>Payment stages</h2><div class="ps" style="--n:${d.plan.length>4?3:d.plan.length}">${d.plan.map((p,k)=>`<div><i>${esc(p.pct)}%</i><b>${esc(p.name)}</b><small>${esc(p.when)}</small><strong>${m(A[k])}</strong></div>`).join('')}</div></section>`}
 const D=[q?blk('Material specification',d.spec):'',q?blk('Included',d.inc):'',q?blk('Not included',d.exc):'',blk(q?'Terms':'Notes',d.terms)].filter(Boolean);
 if(D.length)b+=`<section class="d2${D.length===1?' one':''}">${D.join('')}</section>`;
 if(q)b+=`<section class="keep">${d.signed?`<div class="da">Accepted by <b>${esc(d.signed.name)}</b> on ${day(d.signed.at)}</div>`:`<div class="dsg"><div><b>${esc(K.name)}</b>Signature and date</div><div><b>${esc(I.name)}</b>Signature and date</div></div>`}</section>`;
 return `${open}${cover}${photo?`${top}<h1>${name}</h1>`:intro}${b}${foot(I)}</article>`}
const link=u=>{try{const x=new URL(u);return x.protocol==='https:'?x.href:''}catch(e){return''}};
const foot=I=>`<footer class="df">${esc(I.name)}</footer>`;
g.DecoraDoc={html,words,day,esc,url,unit};
})(typeof globalThis!=='undefined'?globalThis:window);
