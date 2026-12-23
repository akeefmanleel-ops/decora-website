/* My Decora: homeowner dashboard */
(async function(){
const D=window.DD,{esc,aed,kfmt,uid,ago,fdate,daysFrom,$,$$}=D;
const DIR=window.DIRECTORY||[],PROS=window.PROS||[];
const VB='<svg class="vtk" viewBox="0 0 24 24"><path d="M12 2l2.4 1.8 3-.2.9 2.9 2.5 1.7-1 2.8 1 2.8-2.5 1.7-.9 2.9-3-.2L12 22l-2.4-1.8-3 .2-.9-2.9-2.5-1.7 1-2.8-1-2.8 2.5-1.7.9-2.9 3 .2z" fill="#1D72D8"/><path d="M8 12l3 3 5-6" stroke="#fff" stroke-width="2.2" fill="none"/></svg>';
function seed(demo){const u=D.user||{};
 const prof={name:u.name||'',phone:u.phone||'',email:u.email||'',emirate:u.emirate||'Dubai',area:'',property:u.property||'Apartment',bedrooms:'',styles:(u.styles||'').split(',').map(s=>s.trim()).filter(Boolean),budget:u.budget||'',timing:u.timing||'',plans:u.plans||''};
 if(!demo)return{profile:prof,projects:[],quotes:[],savedIdeas:[],designs:[],settings:{wa:true,email:true,offers:false},created:new Date().toISOString()};
 const p1=uid(),p2=uid(),p3=uid();
 return{profile:{name:'Hana Rahman',phone:'+971 50 111 2233',email:'hana@example.com',emirate:'Dubai',area:'Dubai Hills',property:'Villa or townhouse',bedrooms:'4',styles:['Modern','Warm classic'],budget:'AED 50,000 – 150,000',timing:'Within 1 month',plans:'Kitchen, Wardrobes'},
  projects:[
   {id:p1,title:'Villa kitchen with island',need:'Kitchen',space:'Villa or townhouse',emirate:'Dubai',area:'Dubai Hills',budget:'AED 50,000 – 150,000',start:'Within 1 month',status:'quotes',at:daysFrom(-3),matched:['sample','s3','s2']},
   {id:p2,title:'Wardrobes, 3 bedrooms',need:'Wardrobes',space:'Villa or townhouse',emirate:'Dubai',area:'Dubai Hills',budget:'AED 10,000 – 50,000',start:'In 1 – 3 months',status:'matched',at:daysFrom(-1),matched:['s3','s4']},
   {id:p3,title:'Guest bathroom refresh',need:'Bathroom',space:'Villa or townhouse',emirate:'Dubai',area:'Dubai Hills',budget:'Under AED 25,000',start:'Done',status:'hired',at:daysFrom(-60),matched:['s2'],hired:'Casa Forma Interiors',hiredTotal:24150,payments:[{l:'Advance (50%)',a:12075,due:daysFrom(-58),paid:true},{l:'Before installation (40%)',a:9660,due:daysFrom(-20),paid:true},{l:'On handover (10%)',a:2415,due:daysFrom(5),paid:false}]}],
  quotes:[
   {id:uid(),projectId:p1,pro:'sample',total:58000,timeline:'8 weeks',valid:daysFrom(24),includes:['3D design and 2 revisions','Quartz worktop','Appliances package','Installation and clean-up'],status:'new',at:daysFrom(-1),note:'We can visit Saturday to measure.'},
   {id:uid(),projectId:p1,pro:'s3',total:52000,timeline:'6 weeks',valid:daysFrom(26),includes:['3D design','Factory-made cabinets','Quartz worktop','Installation'],status:'shortlisted',at:daysFrom(-2),note:'Price includes a 2-year cabinet warranty.'},
   {id:uid(),projectId:p1,pro:'s2',total:64000,timeline:'9 weeks',valid:daysFrom(20),includes:['3D design and 3 revisions','Premium hardware','Appliances package','Lighting design','Installation'],status:'new',at:daysFrom(-0.4),note:''}],
  savedIdeas:['k1-3.jpg','pantry.jpg','req-apartment.jpg','fridgewall.jpg','k2-4.jpg','hero-2.jpg'],
  designs:[{id:uid(),title:'L-shaped kitchen, walnut and white',shape:'L-shape · 3.0 × 2.4 m',est:'AED 48,000 – 56,000',img:'k1-3.jpg',at:daysFrom(-5)},{id:uid(),title:'Parallel kitchen with pantry',shape:'Parallel · 3.4 × 2.6 m',est:'AED 52,000 – 61,000',img:'pantry.jpg',at:daysFrom(-12)}],
  settings:{wa:true,email:true,offers:true},created:daysFrom(-70)};
}
const st=await D.init('home',seed);if(!st)return;
const S=()=>D.state,sum=a=>a.reduce((x,y)=>x+y,0);
const pro=id=>DIR.find(d=>d.id===id)||DIR.find(d=>d.name===id)||{name:id,type:'Studio',cover:'hero-1.jpg',rating:0,rev:0};
const lsGet=k=>{try{return JSON.parse(localStorage.getItem(k)||'[]')}catch(e){return[]}},lsPut=(k,v)=>{try{localStorage.setItem(k,JSON.stringify(v))}catch(e){}};
function savedStudios(){const ids=lsGet('decoraSaved');return (ids.length?ids:(D.demo?['sample','s3','royalfinish','s2']:[])).map(i=>DIR.find(d=>d.id===i)).filter(Boolean)}
function savedPros(){const ids=lsGet('decoraSavedPros');return (ids.length?ids:(D.demo?['sara','elena','karim']:[])).map(i=>PROS.find(p=>p.id===i)).filter(Boolean)}
const NAV=[['home','Home','home'],['projects','My projects','brief'],['quotes','Quotes','doc'],['saved','Saved','heart'],['designs','Kitchen designs','kit'],['profile','Profile','user']];
let route=(location.hash.slice(1)||'home');
const newQ=()=>S().quotes.filter(q=>q.status==='new').length;
function shell(){const p=S().profile;
 $('#sb').innerHTML=`<a class="lg" href="index.html"><img src="logo-white.svg" alt="Decora"></a><div class="who"><span class="av">${esc(D.initials(p.name||'You'))}</span><span><b>${esc(p.name||'My account')}</b><small>${esc([p.area,p.emirate].filter(Boolean).join(', ')||'Homeowner')}</small><br><span class="plan">Homeowner${D.demo?' · demo':''}</span></span></div>
 <nav>${NAV.map(n=>`<a data-r="${n[0]}" class="${route===n[0]?'on':''}">${D.ic(n[2])}${n[1]}${n[0]==='quotes'&&newQ()?`<span class="ct">${newQ()}</span>`:''}</a>`).join('')}</nav>
 <div class="upg"><b>Planning something new?</b>Send one brief and get up to 5 quotes from verified pros in 48 hours.<br><a href="request-quote.html">Get free quotes</a></div>
 <div class="bot"><nav><a href="studios.html">${D.ic('store')}Explore studios</a><a data-out>${D.ic('out')}Sign out</a></nav></div>`;
 $('#bn').innerHTML=[['home','Home','home'],['projects','Projects','brief'],['quotes','Quotes','doc'],['saved','Saved','heart'],['profile','Profile','user']].map(n=>`<a data-r="${n[0]}" class="${route===n[0]||(n[0]==='profile'&&route==='designs')?'on':''}">${D.ic(n[2])}${n[1]}${n[0]==='quotes'&&newQ()?`<span class="ct">${newQ()}</span>`:''}</a>`).join('');
 $('#tbr').innerHTML=`<a class="btn sm hm2" href="request-quote.html">${D.ic('plus')}New brief</a>`;
 if(D.demo)$('#demoBar').innerHTML=`<div class="demo"><span><b>Demo account</b> with sample data: how a homeowner's dashboard looks.</span><a href="join.html" style="color:#fff;font-weight:700;margin-left:auto">Create my free account →</a></div>`;
}
document.addEventListener('click',e=>{const r=e.target.closest('[data-r]');if(r){e.preventDefault();go(r.dataset.r)}if(e.target.closest('[data-out]'))D.signout();const a=e.target.closest('[data-act]');if(a&&ACT[a.dataset.act])ACT[a.dataset.act](a.dataset.id,a)});
function go(r){route=r;history.replaceState(null,'','#'+r);render();scrollTo({top:0})}
const T={home:['Home','Your home projects in one place'],projects:['My projects','Briefs, matches and progress'],quotes:['Quotes','Compare and choose'],saved:['Saved','Studios, designers and ideas you love'],designs:['Kitchen designs','Your designs with Amwi'],profile:['Profile','Your details and your home']};
function render(){if(!T[route])route='home';shell();$('#ttl').textContent=T[route][0];$('#sttl').textContent=T[route][1];document.title=T[route][0]+' · My Decora';V[route]()}
const V={},ACT={};
const STEPS=[['sent','Brief sent'],['matched','Matched'],['quotes','Quotes in'],['hired','Hired'],['done','Done']];
function stepper(s){const k=STEPS.findIndex(x=>x[0]===s);return `<div class="step">${STEPS.map((x,i)=>`<div class="${i<k?'dn':i===k?'cur':''}"><i>${i<k?'✓':i+1}</i>${x[1]}</div>`).join('')}</div>`}
/* HOME */
V.home=()=>{const s=S(),p=s.profile,act=s.projects.find(x=>x.status!=='hired'&&x.status!=='done')||s.projects[0],qs=act?s.quotes.filter(q=>q.projectId===act.id):[];
 const recs=DIR.filter(d=>['Interior design studio','Kitchen and joinery maker'].includes(d.type)).filter(d=>!p.emirate||d.em===p.emirate||d.em==='Outside UAE').slice(0,3);
 $('#view').innerHTML=`<div class="hero3"><div><div style="font-size:13px;font-weight:700;letter-spacing:.14em;color:var(--gold)">WELCOME${p.name?', '+esc(p.name.split(' ')[0]).toUpperCase():''}</div><h2>${act?esc(act.title):'Let\'s plan your home'}</h2><p>${act?(qs.length?`You have ${qs.length} quote${qs.length>1?'s':''} to compare${newQ()?`, ${newQ()} new`:''}.`:'Matched studios are preparing your quotes.'):'Send one brief and verified studios will send you quotes within 48 hours.'}</p>
 ${act?stepper(act.status).replace(/color:var\(--mute\)/g,''):''}<div style="display:flex;gap:10px;margin-top:16px;flex-wrap:wrap">${act&&qs.length?'<a class="btn" style="background:#fff;color:var(--m);border-color:#fff" data-r="quotes">Compare quotes</a>':'<a class="btn" style="background:#fff;color:var(--m);border-color:#fff" href="request-quote.html">Send a brief</a>'}<a class="btn" style="background:transparent;border-color:rgba(255,255,255,.5)" href="design-my-kitchen.html">Design my kitchen</a></div></div><div class="im" style="background-image:url(${act?pro(act.matched&&act.matched[0]).cover||'hero-1.jpg':'req-villa.jpg'})"></div></div>
 <div class="g g4" style="margin-top:16px"><div class="kpi" data-r="projects" style="cursor:pointer"><small>${D.ic('brief')}Projects</small><b>${s.projects.length}</b><span class="d" style="color:var(--mute)">${s.projects.filter(x=>x.status!=='done').length} active</span></div><div class="kpi" data-r="quotes" style="cursor:pointer"><small>${D.ic('doc')}Quotes received</small><b>${s.quotes.length}</b><span class="d up">${newQ()} new</span></div><div class="kpi" data-r="saved" style="cursor:pointer"><small>${D.ic('heart')}Saved</small><b>${savedStudios().length+savedPros().length}</b><span class="d" style="color:var(--mute)">studios and designers</span></div><div class="kpi" data-r="designs" style="cursor:pointer"><small>${D.ic('kit')}Kitchen designs</small><b>${s.designs.length}</b><span class="d" style="color:var(--mute)">with Amwi</span></div></div>
 <div class="g g21" style="margin-top:16px"><div class="card"><div class="ch"><h3>Recommended for you</h3><a class="lnk" href="studios.html">Explore all →</a></div><div class="sv">${recs.map(d=>studioCard(d)).join('')}</div></div>
 <div class="g" style="align-content:start"><div class="card"><h3>Need help choosing?</h3><p class="hs">Our team can review your quotes with you, free.</p><a class="btn wa" style="width:100%" target="_blank" rel="noopener" href="${D.wa('971502933886','Hi Decora, can you help me compare my quotes?')}">Chat with Decora</a></div>
 <div class="store"><span class="im"></span><div><span class="pill p-m">Coming 2027</span><b style="display:block;margin:6px 0 2px">Decora Store</b><span style="font-size:13px;color:#6b6064">Furniture and décor picked by your designer, delivered with your project.</span></div></div></div></div>`;
 bindHearts();
};
function studioCard(d,saved){return `<div class="svc"><div class="im" style="background-image:url(${esc(d.cover)})"></div><button class="hv" data-act="unsave" data-id="${d.id}" aria-label="Saved" ${saved?'':'style="display:none"'}>${D.ic('heart')}</button><div class="bd"><b>${esc(d.name)} ${VB}</b><small>${esc(d.type)} · ${esc(d.area||d.em)}</small><div style="font-size:13px;margin-top:6px"><b style="display:inline;color:#B8860B">★ ${d.rating?d.rating.toFixed(1):'New'}</b> <span style="color:var(--mute)">${d.from?'· from '+aed(d.from):''}</span></div><div style="display:grid;grid-template-columns:1fr 1fr;gap:6px;margin-top:10px"><a class="btn sm o" href="${d.href||'studio.html?studio=sample'}">Profile</a><a class="btn sm" href="request-quote.html?to=${encodeURIComponent(d.name)}">Quote</a></div></div></div>`}
function bindHearts(){}
/* PROJECTS */
V.projects=()=>{const s=S();
 $('#view').innerHTML=`<div class="row" style="margin-bottom:14px"><span style="color:var(--mute)">Every brief you send, with its matches, quotes and payments.</span><a class="btn sm" style="margin-left:auto" href="request-quote.html">${D.ic('plus')}New brief</a></div>
 ${s.projects.length?s.projects.map(p=>{const qs=s.quotes.filter(q=>q.projectId===p.id);return `<div class="prj"><div class="row" style="flex-wrap:wrap"><div><b style="font-size:17px">${esc(p.title)}</b><div style="color:var(--mute);font-size:13px">${esc(p.space)} · ${esc(p.area||p.emirate)} · ${esc(p.budget)} · sent ${ago(p.at)}</div></div><span style="margin-left:auto">${p.status==='hired'?`<span class="pill p-ok">Hired ${esc(p.hired)}</span>`:p.status==='quotes'?`<span class="pill p-warn">${qs.length} quotes to compare</span>`:'<span class="pill p-blue">Studios preparing quotes</span>'}</span></div>
  ${stepper(p.status)}
  ${p.matched&&p.matched.length?`<div style="display:flex;gap:8px;flex-wrap:wrap;margin-top:12px;align-items:center"><small style="color:var(--mute);font-weight:700">MATCHED WITH</small>${p.matched.map(id=>{const d=pro(id);return `<a class="pill p-grey" style="text-decoration:none" href="${d.href||'studio.html?studio=sample'}">${esc(d.name)}</a>`}).join('')}</div>`:''}
  ${p.payments?payPlan(p):''}
  <div style="display:flex;gap:8px;margin-top:14px;flex-wrap:wrap">${qs.length&&p.status!=='hired'?'<a class="btn sm" data-r="quotes">Compare quotes</a>':''}${p.status==='hired'?`<a class="btn sm wa" target="_blank" rel="noopener" href="${D.wa('971502933886','Hi, about my project: '+p.title)}">Message studio</a><a class="btn sm o" data-act="review" data-id="${p.id}">Leave a review</a>`:''}</div></div>`}).join(''):`<div class="card empty">${D.ic('brief')}<b>No projects yet</b>Describe your space once and get up to 5 quotes from verified studios in 48 hours.<div style="margin-top:14px"><a class="btn" href="request-quote.html">Send my first brief</a></div></div>`}`;
};
function payPlan(p){const paid=sum(p.payments.filter(x=>x.paid).map(x=>x.a));return `<div style="margin-top:16px;padding:14px;background:#FAF8F6;border-radius:14px"><div class="row"><b>Payment plan</b><span style="margin-left:auto;font-size:13px;color:var(--mute)">${aed(paid)} of ${aed(p.hiredTotal)} paid</span></div><div class="prog" style="margin:10px 0"><i style="width:${paid/p.hiredTotal*100}%;background:var(--ok)"></i></div>${p.payments.map((x,i)=>`<div class="pay"><input type="checkbox" data-pay="${p.id}:${i}" ${x.paid?'checked':''} aria-label="Paid"><span>${esc(x.l)}</span><span style="color:var(--mute);font-size:12.5px">${x.paid?'Paid':'Due '+fdate(x.due)}</span><b>${aed(x.a)}</b></div>`).join('')}</div>`}
document.addEventListener('change',e=>{const t=e.target;if(t.dataset.pay){const [pid,i]=t.dataset.pay.split(':');const p=S().projects.find(x=>x.id===pid);p.payments[+i].paid=t.checked;D.save(t.checked?'Marked as paid':'Marked as unpaid');render()}});
ACT.review=id=>{const p=S().projects.find(x=>x.id===id);const sh=D.sheet('Review '+p.hired,`<div class="fl"><label>Your rating</label><div class="chips">${[5,4,3,2,1].map(n=>`<label><input type="radio" name="rt" value="${n}" ${n===5?'checked':''}><span>${'★'.repeat(n)}</span></label>`).join('')}</div></div><div class="fl" style="margin-top:12px"><label>Your review</label><textarea id="rv" placeholder="How was the design, the quality, and the team?"></textarea></div>`,`<button class="btn" id="rs">Post review</button>`);
 sh.querySelector('#rs').onclick=()=>{if(!sh.querySelector('#rv').value.trim())return D.toast('Write a few words');p.reviewed=true;D.save('Thank you! Your review is posted.');D.close()}};
/* QUOTES */
let qp='';
V.quotes=()=>{const s=S(),projs=s.projects.filter(p=>s.quotes.some(q=>q.projectId===p.id));if(!qp&&projs[0])qp=projs[0].id;const Q=s.quotes.filter(q=>q.projectId===qp);
 const best=Q.length?Q.slice().sort((a,b)=>a.total-b.total)[0].id:null;
 $('#view').innerHTML=Q.length?`${projs.length>1?`<div class="tabs">${projs.map(p=>`<button data-qp="${p.id}" class="${qp===p.id?'on':''}">${esc(p.title)}</button>`).join('')}</div>`:''}
 <p style="color:var(--mute);margin-top:0">${Q.length} quotes for <b style="color:var(--ink)">${esc((s.projects.find(p=>p.id===qp)||{}).title||'')}</b>. Shortlist the ones you like, then accept one to start.</p>
 <div class="qcmp">${Q.map(q=>{const d=pro(q.pro);return `<div class="qq${q.id===best?' best':''}">${q.id===best?'<span class="tag">LOWEST PRICE</span>':q.status==='new'?'<span class="tag" style="background:#FCE9EE;color:#a1213f">NEW</span>':''}<div class="im" style="background-image:url(${esc(d.cover)})"></div><div class="bd"><h4>${esc(d.name)} ${VB}</h4><small style="color:var(--mute)">${esc(d.type)} · ★ ${d.rating?d.rating.toFixed(1):'New'} (${d.rev||0})</small>
 <div class="pr">${aed(q.total)}</div><small style="color:var(--mute)">incl. VAT · ready in ${esc(q.timeline)} · valid until ${fdate(q.valid)}</small><ul>${q.includes.map(i=>`<li>${esc(i)}</li>`).join('')}</ul>${q.note?`<p style="font-size:13px;background:#FAF8F6;border-radius:10px;padding:10px;margin:0 0 12px">"${esc(q.note)}"</p>`:''}
 <div style="margin-bottom:8px">${q.status==='accepted'?'<span class="pill p-ok">Accepted</span>':q.status==='declined'?'<span class="pill p-grey">Declined</span>':q.status==='shortlisted'?'<span class="pill p-warn">★ Shortlisted</span>':''}</div>
 <div class="acts">${q.status==='accepted'?`<a class="btn sm wa" style="grid-column:1/-1" target="_blank" rel="noopener" href="${D.wa('971502933886','Hi, I accepted the quote from '+d.name)}">Message studio</a>`:q.status==='declined'?`<a class="btn sm g" style="grid-column:1/-1" data-act="undo" data-id="${q.id}">Undo</a>`:`<a class="btn sm" data-act="accept" data-id="${q.id}">Accept</a><a class="btn sm o" data-act="short" data-id="${q.id}">${q.status==='shortlisted'?'Unshortlist':'Shortlist'}</a><a class="btn sm g" data-act="decline" data-id="${q.id}">Decline</a><a class="btn sm o" href="${d.href||'studio.html?studio=sample'}">Profile</a>`}</div></div></div>`}).join('')}</div>`
 :`<div class="card empty">${D.ic('doc')}<b>No quotes yet</b>When studios reply to your brief, their quotes appear here side by side.<div style="margin-top:14px"><a class="btn" href="request-quote.html">Send a brief</a></div></div>`;
 $$('[data-qp]').forEach(b=>b.onclick=()=>{qp=b.dataset.qp;V.quotes()});
 Q.forEach(q=>{if(q.status==='new'){q.seen=true}});
};
ACT.short=id=>{const q=S().quotes.find(x=>x.id===id);q.status=q.status==='shortlisted'?'seen':'shortlisted';D.save(q.status==='shortlisted'?'Shortlisted':'Removed from shortlist');render()};
ACT.decline=id=>{const q=S().quotes.find(x=>x.id===id);q.status='declined';D.save('Declined. The studio will be told politely.');render()};
ACT.undo=id=>{const q=S().quotes.find(x=>x.id===id);q.status='seen';D.save();render()};
ACT.accept=id=>{const q=S().quotes.find(x=>x.id===id),d=pro(q.pro);if(!confirm(`Accept ${d.name}'s quote of ${aed(q.total)}? The other studios will be told you have chosen.`))return;
 S().quotes.filter(x=>x.projectId===q.projectId&&x.id!==id&&x.status!=='declined').forEach(x=>x.status='declined');q.status='accepted';
 const p=S().projects.find(x=>x.id===q.projectId);if(p){p.status='hired';p.hired=d.name;p.hiredTotal=q.total;p.payments=[{l:'Advance (50%)',a:Math.round(q.total*.5),due:daysFrom(3),paid:false},{l:'Before installation (40%)',a:Math.round(q.total*.4),due:daysFrom(40),paid:false},{l:'On handover (10%)',a:q.total-Math.round(q.total*.5)-Math.round(q.total*.4),due:daysFrom(60),paid:false}]}
 D.save('🎉 Congratulations! You hired '+d.name);render()};
/* SAVED */
let svTab='studios';
V.saved=()=>{const ss=savedStudios(),sp=savedPros(),ideas=S().savedIdeas||[];
 $('#view').innerHTML=`<div class="tabs">${[['studios','Studios',ss.length],['designers','Designers',sp.length],['ideas','Ideas',ideas.length]].map(t=>`<button data-sv="${t[0]}" class="${svTab===t[0]?'on':''}">${t[1]}<span class="c">${t[2]}</span></button>`).join('')}</div>
 ${svTab==='studios'?(ss.length?`<div class="sv">${ss.map(d=>studioCard(d,true)).join('')}</div>`:empty('Save studios you like','Tap the heart on any studio while browsing.','studios.html','Explore studios')):
  svTab==='designers'?(sp.length?`<div class="sv">${sp.map(p=>`<div class="svc"><div class="im" style="background-image:url(${esc(p.cover)})"></div><button class="hv" data-act="unsavep" data-id="${p.id}" aria-label="Saved">${D.ic('heart')}</button><div class="bd"><b>${esc(p.name)} ${VB}</b><small>${esc(p.role)} · AED ${p.rate}/hr</small><div style="display:grid;grid-template-columns:1fr 1fr;gap:6px;margin-top:10px"><a class="btn sm o" href="freelancer.html?p=${p.id}">Profile</a><a class="btn sm" href="request-quote.html?to=${encodeURIComponent(p.name)}">Proposal</a></div></div></div>`).join('')}</div>`:empty('Save designers you like','Tap the heart on any designer card.','freelancers.html','Explore designers')):
  (ideas.length?`<div class="ideas">${ideas.map((u,i)=>`<div><img src="${esc(u)}" alt="" loading="lazy"><button class="hv" style="position:absolute;top:8px;right:8px;width:32px;height:32px;border-radius:50%;border:0;background:#fff;cursor:pointer" data-act="unidea" data-id="${i}">✕</button></div>`).join('')}</div>`:empty('Collect ideas','Save photos of rooms you love and share them with your designer.','studio-projects.html','Browse projects'))}`;
 $$('[data-sv]').forEach(b=>b.onclick=()=>{svTab=b.dataset.sv;V.saved()});
};
function empty(t,x,h,b){return `<div class="card empty">${D.ic('heart')}<b>${t}</b>${x}<div style="margin-top:14px"><a class="btn" href="${h}">${b}</a></div></div>`}
ACT.unsave=id=>{const ids=lsGet('decoraSaved').length?lsGet('decoraSaved'):savedStudios().map(d=>d.id);lsPut('decoraSaved',ids.filter(x=>x!==id));D.toast('Removed from saved');render()};
ACT.unsavep=id=>{const ids=lsGet('decoraSavedPros').length?lsGet('decoraSavedPros'):savedPros().map(d=>d.id);lsPut('decoraSavedPros',ids.filter(x=>x!==id));D.toast('Removed from saved');render()};
ACT.unidea=i=>{S().savedIdeas.splice(+i,1);D.save('Removed');render()};
/* DESIGNS */
V.designs=()=>{const Ds=S().designs;
 $('#view').innerHTML=`<div class="row" style="margin-bottom:14px"><span style="color:var(--mute)">Kitchens you designed with Amwi. Send any design to verified studios for exact quotes.</span><a class="btn sm" style="margin-left:auto" href="design-my-kitchen.html">${D.ic('plus')}New design</a></div>
 ${Ds.length?`<div class="sv">${Ds.map(d=>`<div class="svc"><div class="im" style="background-image:url(${esc(d.img)})"></div><div class="bd"><b>${esc(d.title)}</b><small>${esc(d.shape)} · ${ago(d.at)}</small><div style="font-weight:800;margin-top:6px">${esc(d.est)}</div><div style="display:grid;grid-template-columns:1fr 1fr;gap:6px;margin-top:10px"><a class="btn sm o" href="design-my-kitchen.html">Open</a><a class="btn sm" href="request-quote.html?need=Kitchen">Get quotes</a></div></div></div>`).join('')}</div>`:`<div class="card empty">${D.ic('kit')}<b>No kitchen designs yet</b>Design and price your kitchen in 5 minutes with Amwi.<div style="margin-top:14px"><a class="btn" href="design-my-kitchen.html">Design my kitchen</a></div></div>`}`;
};
/* PROFILE */
V.profile=()=>{const p=S().profile,se=S().settings;const opts=(a,v)=>a.map(x=>`<option ${v===x?'selected':''}>${x}</option>`).join('');
 $('#view').innerHTML=`<div class="g g2"><div class="card"><h3>Your details</h3><div class="f" style="margin-top:12px"><div class="fl"><label>Full name</label><input data-p="name" value="${esc(p.name)}"></div><div class="f f2"><div class="fl"><label>Mobile / WhatsApp</label><input data-p="phone" value="${esc(p.phone)}"></div><div class="fl"><label>Email</label><input data-p="email" value="${esc(p.email)}" ${D.demo?'':'readonly'}></div></div></div>
 <h3 style="margin-top:20px">Your home</h3><div class="f" style="margin-top:12px"><div class="f f2"><div class="fl"><label>Emirate</label><select data-p="emirate">${opts(['Dubai','Abu Dhabi','Sharjah','Ajman','Ras Al Khaimah','Fujairah','Umm Al Quwain','Outside the UAE'],p.emirate)}</select></div><div class="fl"><label>Community</label><input data-p="area" value="${esc(p.area)}" placeholder="e.g. Dubai Hills"></div></div>
 <div class="f f2"><div class="fl"><label>Property</label><select data-p="property">${opts(['Apartment','Villa or townhouse','Office','Shop or restaurant','Other'],p.property)}</select></div><div class="fl"><label>Bedrooms</label><input data-p="bedrooms" value="${esc(p.bedrooms)}"></div></div>
 <div class="fl"><label>Styles you love</label><div class="chips">${['Modern','Minimal','Warm classic','Contemporary','Scandinavian','Arabic','Industrial'].map(x=>`<label><input type="checkbox" name="sty" value="${x}" ${p.styles.includes(x)?'checked':''}><span>${x}</span></label>`).join('')}</div></div></div>
 <div style="margin-top:16px;text-align:right"><button class="btn" id="psv">Save</button></div></div>
 <div class="g" style="align-content:start"><div class="card"><h3>Notifications</h3>${[['wa','Quotes and replies on WhatsApp','When a studio sends you a quote'],['email','Email updates','Copies of quotes and project updates'],['offers','Offers and ideas','Seasonal offers from verified studios']].map(n=>`<label class="tgl"><span><b style="display:block;font-size:14px">${n[1]}</b><small style="color:var(--mute)">${n[2]}</small></span><input type="checkbox" data-n="${n[0]}" ${se[n[0]]?'checked':''}></label>`).join('')}</div>
 <div class="card"><h3>Kitchen designs</h3><p class="hs">${S().designs.length} saved with Amwi</p><a class="btn o sm" data-r="designs">Open my designs</a></div>
 <div class="card"><h3>Account</h3><div style="display:flex;gap:10px;flex-wrap:wrap;margin-top:8px"><a class="btn o sm" target="_blank" rel="noopener" href="${D.wa('971502933886','Hi Decora, I need help with my account.')}">Get help</a><button class="btn o sm" id="exp">Download my data</button><a class="btn g sm" data-out>Sign out</a></div></div></div></div>`;
 $('#psv').onclick=()=>{$$('[data-p]').forEach(i=>p[i.dataset.p]=i.value.trim());p.styles=$$('input[name=sty]:checked').map(x=>x.value);D.save('Profile saved');shell()};
 $$('[data-n]').forEach(i=>i.onchange=()=>{se[i.dataset.n]=i.checked;D.save('Saved')});
 $('#exp').onclick=()=>{const a=document.createElement('a');a.href=URL.createObjectURL(new Blob([JSON.stringify(S(),null,2)],{type:'application/json'}));a.download='my-decora-data.json';a.click()};
};
window.__my={go,render,D};
render();
})();
