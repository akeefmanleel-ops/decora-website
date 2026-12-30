/* Decora Pro dashboard (studios, joinery makers, designers, architects, 3D visualisers) */
(async function(){
const D=window.DD,{esc,aed,kfmt,uid,ago,fdate,daysFrom,$,$$}=D;
/* ---------------- seed data ---------------- */
function series(n,base,amp,seed){let s=seed,out=[];for(let i=0;i<n;i++){s=(s*9301+49297)%233280;const r=s/233280;out.push(Math.max(0,Math.round(base+amp*Math.sin(i/4)+amp*(r-.5)+i*base/90)))}return out}
function seed(demo){
 const u=D.user||{};
 if(!demo)return{store:{name:u.business||u.name||'My studio',type:({studio:'Interior design studio',joinery:'Kitchen and joinery maker',designer:'Interior designer',architect:'Architect',visualiser:'3D visualiser'})[u.role]||'Interior design studio',
   headline:'',about:'',services:(u.services||'').split(',').map(s=>s.trim()).filter(Boolean),areas:u.based?[u.based]:[],from:'',years:'',team:u.team||'',langs:['English'],
   phone:u.phone||'',whatsapp:u.phone||'',email:u.email||'',address:'',hours:'Sat – Thu, 9am – 7pm',website:u.website||'',instagram:'',trn:'',logo:'',cover:'',
   quoteColor:'#5C1A2E',payTerms:'50% advance on order\n40% before installation\n10% on handover',quoteTerms:'Prices are valid for 30 days. Timeline starts after design sign-off and advance payment. Appliances are supplied as per the specification above.'},
  projects:[],leads:[],deals:[],quotes:[],reviews:[],stats:{views:series(90,0,0,1).map(()=>0),req:series(90,0,0,1).map(()=>0)},settings:{wa:true,email:true,weekly:true},created:new Date().toISOString(),qn:1};
 const S=(window.STUDIOS&&window.STUDIOS.sample)||{};
 return{store:{name:'Atelier Noor Interiors',type:'Interior design studio',headline:'Warm, modern kitchens and family homes, designed and built by one team.',
   about:'A Dubai studio founded in 2016 by Noor Al Hashimi. We design and build kitchens, wardrobes and full homes, with our own joinery workshop in Al Quoz.',
   services:['Kitchens','Wardrobes','Full home','3D design','Joinery'],areas:['Dubai','Sharjah','Abu Dhabi'],from:'55000',years:'10',team:'6 – 20 people',langs:['English','Arabic','Hindi'],
   phone:'+971 50 000 0000',whatsapp:'+971 50 000 0000',email:'hello@ateliernoor.ae',address:'Warehouse 14, Al Quoz 3, Dubai',hours:'Sat – Thu, 9am – 7pm',website:'ateliernoor.ae',instagram:'@ateliernoor',trn:'100 2345 6789 0003',
   logo:'',cover:'hero-1.jpg',quoteColor:'#5C1A2E',payTerms:'50% advance on order\n40% before installation\n10% on handover',quoteTerms:'Prices are valid for 30 days. Timeline starts after design sign-off and advance payment. Appliances are supplied as per the specification above.'},
  projects:[
   {id:uid(),title:'Walnut L-kitchen, Dubai Hills',cat:'Kitchen',loc:'Dubai Hills',year:'2026',budget:'AED 60,000 – 80,000',desc:'Handleless walnut and white kitchen with a tall pantry wall and quartz worktops.',photos:['hero-1.jpg','k1-3.jpg','k1-5.jpg'],views:1840},
   {id:uid(),title:'Sage and walnut family kitchen',cat:'Kitchen',loc:'Arabian Ranches',year:'2025',budget:'AED 45,000 – 60,000',desc:'Sage shaker doors, walnut open shelves and a glass-front pantry.',photos:['pantry.jpg','after.jpg'],views:1320},
   {id:uid(),title:'Marina apartment living room',cat:'Living room',loc:'Dubai Marina',year:'2025',budget:'AED 80,000 – 120,000',desc:'Full living room with joinery TV wall and soft neutral palette.',photos:['req-apartment.jpg'],views:960},
   {id:uid(),title:'Galley kitchen, Business Bay',cat:'Kitchen',loc:'Business Bay',year:'2024',budget:'AED 35,000 – 45,000',desc:'Compact grey galley with integrated appliances.',photos:['k2-4.jpg','k2-2.jpg'],views:710},
   {id:uid(),title:'Tall appliance wall',cat:'Joinery',loc:'JVC',year:'2024',budget:'AED 20,000 – 30,000',desc:'Floor-to-ceiling appliance and storage wall.',photos:['fridgewall.jpg'],views:420}],
  leads:[
   {id:uid(),name:'Hana R.',phone:'+971 50 111 2233',space:'Villa or townhouse',need:'Kitchen',emirate:'Dubai',area:'Dubai Hills',size:'4+ bedrooms or villa',budget:'AED 50,000 – 150,000',start:'Within 1 month',style:'Modern',details:'Existing L-kitchen, want an island and a tall pantry. Floor plan attached.',plan:true,at:new Date(Date.now()-2*3600e3).toISOString(),status:'new',source:'Decora brief'},
   {id:uid(),name:'Omar S.',phone:'+971 55 222 3344',space:'Apartment',need:'Wardrobes',emirate:'Dubai',area:'JVC',size:'2 – 3 bedrooms',budget:'AED 10,000 – 50,000',start:'In 1 – 3 months',style:'Minimal',details:'Three bedroom wardrobes, sliding doors, handleless.',plan:false,at:new Date(Date.now()-6*3600e3).toISOString(),status:'new',source:'Your storefront'},
   {id:uid(),name:'Priya M.',phone:'+971 52 333 4455',space:'Apartment',need:'Full interior',emirate:'Dubai',area:'Downtown',size:'2 – 3 bedrooms',budget:'AED 150,000 – 500,000',start:'In 1 – 3 months',style:'Warm classic',details:'New handover, need full fit-out with kitchen and wardrobes.',plan:true,at:new Date(Date.now()-26*3600e3).toISOString(),status:'replied',source:'Amwi kitchen design'},
   {id:uid(),name:'Khalid A.',phone:'+971 50 444 5566',space:'Villa or townhouse',need:'Kitchen',emirate:'Sharjah',area:'Muwaileh',size:'4+ bedrooms or villa',budget:'AED 50,000 – 150,000',start:'Within 1 month',style:'Modern',details:'Outdoor kitchen plus main kitchen.',plan:false,at:new Date(Date.now()-50*3600e3).toISOString(),status:'replied',source:'Decora brief'},
   {id:uid(),name:'Sarah L.',phone:'+971 56 555 6677',space:'Office',need:'Joinery',emirate:'Dubai',area:'Business Bay',size:'Commercial under 2,000 sq ft',budget:'AED 10,000 – 50,000',start:'Just exploring',style:'Not sure',details:'Reception desk and pantry.',plan:false,at:new Date(Date.now()-5*86400e3).toISOString(),status:'archived',source:'Decora brief'},
   {id:uid(),name:'Fatima K.',phone:'+971 50 666 7788',space:'Apartment',need:'Kitchen',emirate:'Abu Dhabi',area:'Saadiyat',size:'2 – 3 bedrooms',budget:'AED 50,000 – 150,000',start:'Within 1 month',style:'Minimal',details:'Kitchen with breakfast bar.',plan:true,at:new Date(Date.now()-30*60e3).toISOString(),status:'new',source:'Decora brief'},
   {id:uid(),name:'Rahul P.',phone:'+971 55 777 8899',space:'Villa or townhouse',need:'Full interior',emirate:'Dubai',area:'Arabian Ranches',size:'4+ bedrooms or villa',budget:'Over AED 500,000',start:'In 3 – 6 months',style:'Warm classic',details:'Full villa renovation.',plan:true,at:new Date(Date.now()-9*3600e3).toISOString(),status:'new',source:'Featured listing'}],
  deals:[
   {id:uid(),client:'Hana R.',phone:'+971 50 111 2233',title:'Villa kitchen with island',value:72000,stage:'new',source:'Decora',next:'Call to book site visit',nextDate:daysFrom(0),at:daysFrom(-0.1)},
   {id:uid(),client:'Fatima K.',phone:'+971 50 666 7788',title:'Saadiyat kitchen',value:58000,stage:'new',source:'Decora',next:'Reply on WhatsApp',nextDate:daysFrom(0),at:daysFrom(-0.02)},
   {id:uid(),client:'Priya M.',phone:'+971 52 333 4455',title:'Downtown full fit-out',value:240000,stage:'contacted',source:'Decora',next:'Send mood board',nextDate:daysFrom(1),at:daysFrom(-1)},
   {id:uid(),client:'Khalid A.',phone:'+971 50 444 5566',title:'Muwaileh villa kitchens',value:96000,stage:'visit',source:'Decora',next:'Site visit Saturday 11am',nextDate:daysFrom(2),at:daysFrom(-2)},
   {id:uid(),client:'Mariam T.',phone:'+971 50 121 2121',title:'Wardrobes, 4 bedrooms',value:38000,stage:'quoted',source:'Instagram',next:'Follow up on quote',nextDate:daysFrom(-1),at:daysFrom(-6)},
   {id:uid(),client:'Ahmed N.',phone:'+971 55 343 4343',title:'Majlis joinery',value:64000,stage:'negotiating',source:'Referral',next:'Revise worktop option',nextDate:daysFrom(1),at:daysFrom(-9)},
   {id:uid(),client:'Lina F.',phone:'+971 52 565 6565',title:'Walnut L-kitchen',value:68500,stage:'won',source:'Decora',next:'',nextDate:'',at:daysFrom(-12)},
   {id:uid(),client:'Joseph D.',phone:'+971 56 787 8787',title:'Galley kitchen',value:41000,stage:'won',source:'Decora',next:'',nextDate:'',at:daysFrom(-20)},
   {id:uid(),client:'Nadia S.',phone:'+971 50 909 0909',title:'TV wall unit',value:18000,stage:'lost',source:'Walk-in',next:'',nextDate:'',at:daysFrom(-15),lostWhy:'Chose a cheaper option'}],
  quotes:[
   {id:uid(),no:'Q-2026-014',client:'Mariam T.',phone:'+971 50 121 2121',email:'',project:'Wardrobes, 4 bedrooms · Dubai Hills',date:daysFrom(-6),valid:30,items:[{d:'Sliding wardrobe, 2.4 m, handleless, oak finish',q:2,u:'nos',r:9500},{d:'Hinged wardrobe, 1.8 m, matt lacquer',q:2,u:'nos',r:7200},{d:'Internal LED strip lighting',q:4,u:'nos',r:450},{d:'Installation and site protection',q:1,u:'lot',r:1800}],disc:0,vat:true,status:'sent',at:daysFrom(-6)},
   {id:uid(),no:'Q-2026-013',client:'Ahmed N.',phone:'+971 55 343 4343',email:'',project:'Majlis joinery · Mirdif',date:daysFrom(-9),valid:30,items:[{d:'Wall panelling, walnut veneer',q:22,u:'sqm',r:1450},{d:'Display niche with LED',q:2,u:'nos',r:4200},{d:'Installation',q:1,u:'lot',r:3500}],disc:2000,vat:true,status:'sent',at:daysFrom(-9)},
   {id:uid(),no:'Q-2026-011',client:'Lina F.',phone:'+971 52 565 6565',email:'',project:'Walnut L-kitchen · JVC',date:daysFrom(-14),valid:30,items:[{d:'Base cabinets, walnut and white',q:3.45,u:'m',r:2035},{d:'Wall cabinets',q:3.9,u:'m',r:1330},{d:'Quartz worktop, 20 mm',q:3.45,u:'m',r:1650},{d:'Tall pantry unit',q:1,u:'nos',r:8400},{d:'Appliances package (hob, hood, oven)',q:1,u:'lot',r:14800},{d:'Installation',q:1,u:'lot',r:3600}],disc:1500,vat:true,status:'accepted',at:daysFrom(-14)}],
  reviews:[
   {id:uid(),name:'Lina F.',proj:'Walnut L-kitchen · JVC',rating:5,text:'From design to installation in seven weeks. The 3D views matched the finished kitchen almost exactly, and the team cleaned up every day.',at:daysFrom(-4),reply:'Thank you Lina! It was a pleasure working on your kitchen.'},
   {id:uid(),name:'Joseph D.',proj:'Galley kitchen · Business Bay',rating:5,text:'Clear quote, no surprises, and they used every centimetre of a narrow kitchen.',at:daysFrom(-11),reply:''},
   {id:uid(),name:'Aisha M.',proj:'Wardrobes · Mirdif',rating:4,text:'Beautiful finish. Installation took one day longer than planned, but they kept me updated.',at:daysFrom(-30),reply:''}],
  stats:{views:series(90,38,14,7),req:series(90,1.6,1.4,3),search:series(90,190,60,11)},
  settings:{wa:true,email:true,weekly:true},created:daysFrom(-120),qn:15};
}
/* ---------------- init ---------------- */
const st=await D.init('pro',seed);if(!st)return;
const S=()=>D.state;
const STAGES=[['new','New lead','#c7344b'],['contacted','Contacted','#1D72D8'],['visit','Site visit','#7B5EA7'],['quoted','Quote sent','#B7791F'],['negotiating','Negotiating','#E07B39'],['won','Won','#1e9b55'],['lost','Lost','#9a8f94']];
const SM=Object.fromEntries(STAGES.map(s=>[s[0],s]));
const LEAD_CAP={listed:5,pro:Infinity,premium:Infinity},PROJ_CAP={listed:5,pro:40,premium:Infinity},QUOTE_CAP={listed:3,pro:Infinity,premium:Infinity};
const NAV=[['home','Home','home'],['leads','Leads','inbox'],['pipeline','Pipeline','pipe'],['quotes','Quotations','doc'],['storefront','Storefront','store'],['portfolio','Portfolio','grid'],['reviews','Reviews','star'],['insights','Insights','chart'],['plan','Plan and billing','card'],['settings','Settings','gear']];
const MIN={pipeline:'pro',insights:'listed'};
let PJ=null;
let route=(location.hash.slice(1)||'home').split('?')[0];
function newLeads(){return S().leads.filter(l=>l.status==='new').length}
function shell(){
 const s=S().store,pn=D.PLANS[D.plan].n;
 $('#sb').innerHTML=`<a class="lg" href="index.html"><img src="logo-white.svg" alt="Decora"></a>
 <div class="who"><span class="av" style="${s.logo?`background-image:url(${esc(s.logo)});background-color:#fff`:''}">${s.logo?'':esc(D.initials(s.name))}</span><span><b>${esc(s.name)}</b><small>${esc(s.type)}</small><br><span class="plan">${pn}${D.demo?' · demo':''}</span></span></div>
 <nav>${NAV.map(n=>`<a data-r="${n[0]}" class="${route===n[0]?'on':''}">${D.ic(n[2])}${n[1]}${n[0]==='leads'&&newLeads()?`<span class="ct">${newLeads()}</span>`:''}${MIN[n[0]]&&!D.can(MIN[n[0]])?'<span class="lock">🔒</span>':''}</a>`).join('')}</nav>
 ${D.plan!=='premium'?`<div class="upg"><b>${D.plan==='listed'?'Get client enquiries':'Go Premium'}</b>${D.plan==='listed'?'Pro sends you up to 5 client enquiries a month, with a pipeline and quotes with your logo.':'Premium puts you in featured spots and shows how you compare with similar studios.'}<br><a href="pricing.html">See plans</a></div>`:''}
 <div class="bot"><nav><a href="studio.html?studio=sample" target="_blank">${D.ic('eye')}View my storefront</a><a data-out>${D.ic('out')}Sign out</a></nav></div>`;
 $('#bn').innerHTML=[['home','Home','home'],['projects','Projects','folder'],['leads','Leads','inbox'],['quotes','Quotes','doc'],['more','More','more']].map(n=>`<a data-r="${n[0]}" class="${route===n[0]||(n[0]==='more'&&!['home','projects','leads','quotes'].includes(route))?'on':''}">${D.ic(n[2])}${n[1]}${n[0]==='leads'&&newLeads()?`<span class="ct">${newLeads()}</span>`:''}</a>`).join('');
 $('#tbr').innerHTML=`<a class="icb" data-r="leads" title="New leads">${D.ic('bell')}${newLeads()?'<span class="dt"></span>':''}</a><a class="btn sm hm2" data-act="newq">${D.ic('plus')}New quote</a>`;
 if(D.demo){$('#demoBar').innerHTML=`<div class="demo"><span><b>Demo dashboard</b> with sample data. Switch plans to see what each one unlocks.</span><div class="sw">${Object.entries(D.PLANS).map(([k,v])=>`<button data-plan="${k}" class="${D.plan===k?'on':''}">${v.n}</button>`).join('')}</div><a href="join.html?pro=1" style="color:#fff;font-weight:700">Create my real account →</a></div>`}
}
document.addEventListener('click',e=>{const r=e.target.closest('[data-r]');if(r){e.preventDefault();const k=r.dataset.r;if(k==='more')return more();if(k==='projects'&&PJ)PJ.reset();go(k)}
 const pl=e.target.closest('[data-plan]');if(pl){D.plan=pl.dataset.plan;try{localStorage.setItem('decoraDemoPlan',JSON.stringify(D.plan))}catch(x){}render()}
 if(e.target.closest('[data-out]'))D.signout();
 const a=e.target.closest('[data-act]');if(a)ACT[a.dataset.act]&&ACT[a.dataset.act](a.dataset.id,a)});
function go(r){route=r;history.replaceState(null,'','#'+r);render();window.scrollTo({top:0})}
function more(){D.sheet('More',`<div class="list">${NAV.filter(n=>!['home','projects','leads','quotes'].includes(n[0])).map(n=>`<div data-r="${n[0]}" style="cursor:pointer" onclick="DD.close()"><span class="av2" style="background:#ECEDEE;color:var(--m)">${D.ic(n[2])}</span><b>${n[1]}</b><span class="end">›</span></div>`).join('')}<div style="cursor:pointer" onclick="location.href='studio.html?studio=sample'"><span class="av2" style="background:#ECEDEE;color:var(--m)">${D.ic('eye')}</span><b>View my storefront</b><span class="end">›</span></div><div data-out style="cursor:pointer"><span class="av2" style="background:#F1EFEC;color:#555">${D.ic('out')}</span><b>Sign out</b></div></div>`)}
const TITLES={home:['Home','Your business at a glance'],leads:['Leads','Homeowners asking for your quote'],pipeline:['Pipeline','Track every project from first call to handover'],quotes:['Quotations','Branded quotes with your logo'],storefront:['Storefront','What homeowners see on Decora'],portfolio:['Portfolio','Your projects and photos'],reviews:['Reviews','What clients say about you'],insights:['Insights','How your storefront performs'],plan:['Plan and billing','Your Decora Pro plan'],settings:['Settings','Account and notifications']};
function render(){if(!TITLES[route])route='home';shell();const t=TITLES[route];$('#ttl').textContent=t[0];$('#sttl').textContent=t[1];document.title=t[0]+' · Decora Pro';V[route]();}
/* ---------------- helpers ---------------- */
const sum=a=>a.reduce((x,y)=>x+y,0);
function range(n){const v=S().stats.views.slice(-n),r=S().stats.req.slice(-n),pv=S().stats.views.slice(-2*n,-n),pr=S().stats.req.slice(-2*n,-n);return{v,r,V:sum(v),R:sum(r),dV:sum(pv)?Math.round((sum(v)-sum(pv))/sum(pv)*100):0,dR:sum(pr)?Math.round((sum(r)-sum(pr))/sum(pr)*100):0}}
function qTotal(q){const sub=q.items.reduce((s,i)=>s+(+i.q||0)*(+i.r||0),0),disc=+q.disc||0,net=Math.max(0,sub-disc),vat=q.vat?net*.05:0;return{sub,disc,net,vat,total:net+vat}}
function completeness(){const s=S().store,c=[['Logo',!!s.logo],['Cover photo',!!s.cover],['Headline',!!s.headline],['About',s.about&&s.about.length>60],['Services',s.services.length>0],['Areas you serve',s.areas.length>0],['Starting price',!!s.from],['3+ projects',S().projects.length>=3],['WhatsApp number',!!s.whatsapp],['A review',S().reviews.length>0]];return{p:Math.round(c.filter(x=>x[1]).length/c.length*100),miss:c.filter(x=>!x[1]).map(x=>x[0])}}
function ring(p){const r=36,c=2*Math.PI*r;return `<svg class="ring" viewBox="0 0 84 84"><circle cx="42" cy="42" r="${r}" fill="none" stroke="#EFEDEA" stroke-width="8"/><circle cx="42" cy="42" r="${r}" fill="none" stroke="${p>=80?'#1e9b55':'#5C1A2E'}" stroke-width="8" stroke-linecap="round" stroke-dasharray="${c}" stroke-dashoffset="${c*(1-p/100)}" transform="rotate(-90 42 42)"/><text x="42" y="48" text-anchor="middle" font-size="18" font-weight="800" fill="#2B1B20" font-family="DecoraSans">${p}%</text></svg>`}
function respRate(){const L=S().leads;if(!L.length)return null;return Math.round(L.filter(l=>l.status!=='new'||(Date.now()-new Date(l.at))<864e5).length/L.length*100)}
function labels(n){return [...Array(n)].map((_,i)=>{const d=new Date(Date.now()-(n-1-i)*864e5);return d.toLocaleDateString('en-GB',{day:'numeric',month:'short'})})}
const V={};const ACT={};
/* ---------------- HOME ---------------- */
V.home=()=>{const s=S(),r=range(30),cp=completeness(),won=s.deals.filter(d=>d.stage==='won'),open=s.deals.filter(d=>!['won','lost'].includes(d.stage));
 const wonM=sum(won.filter(d=>Date.now()-new Date(d.at)<30*864e5).map(d=>+d.value)),pipe=sum(open.map(d=>+d.value));
 const closed=s.deals.filter(d=>['won','lost'].includes(d.stage)).length,winRate=closed?Math.round(won.length/closed*100):0,rr=respRate();
 const tasks=[];s.leads.filter(l=>l.status==='new').slice(0,3).forEach(l=>tasks.push(['inbox','#ECEDEE','#a1213f',`Reply to ${l.name}`,`${l.need} · ${l.area||l.emirate} · ${ago(l.at)}`,'leads']));
 s.deals.filter(d=>d.nextDate&&!['won','lost'].includes(d.stage)&&new Date(d.nextDate)<=new Date(Date.now()+864e5)).slice(0,3).forEach(d=>tasks.push(['pipe','#FDF3E1','#8a5a00',d.next||'Follow up',`${d.client} · ${aed(d.value)}`,'pipeline']));
 if(cp.p<100)tasks.push(['store','#ECEDEE','#5C1A2E','Complete your storefront',`Missing: ${cp.miss.slice(0,3).join(', ')}`,'storefront']);
 s.reviews.filter(x=>!x.reply).slice(0,1).forEach(x=>tasks.push(['star','#E7F0FC','#1858a8',`Reply to ${x.name}'s review`,'Replies build trust with new clients','reviews']));
 const hr=new Date().getHours(),hi=hr<12?'Good morning':hr<17?'Good afternoon':'Good evening';
 $('#view').innerHTML=`
 <div class="row" style="margin-bottom:16px;flex-wrap:wrap"><div><div style="font-size:22px;font-weight:800">${hi}, ${esc(D.demo?'Noor':((D.user&&D.user.name)||s.store.name).split(' ')[0])}</div><div style="color:var(--mute)">${newLeads()?`You have <b style="color:var(--m)">${newLeads()} new lead${newLeads()>1?'s':''}</b> waiting. Studios that reply within an hour win more projects.`:'No new leads right now. A complete storefront brings more.'}</div></div></div>
 <div class="g g4">
  <div class="kpi"><small>${D.ic('eye')}Profile views</small><b>${kfmt(r.V)}</b><span class="d ${r.dV>=0?'up':'dn'}">${r.dV>=0?'▲':'▼'} ${Math.abs(r.dV)}% vs last 30 days</span>${D.spark(r.v)}</div>
  <div class="kpi"><small>${D.ic('inbox')}Quote requests</small><b>${r.R}</b><span class="d ${r.dR>=0?'up':'dn'}">${r.dR>=0?'▲':'▼'} ${Math.abs(r.dR)}% vs last 30 days</span>${D.spark(r.r,'#1e9b55')}</div>
  <div class="kpi"><small>${D.ic('pipe')}Open pipeline</small><b>${kfmt(pipe)}</b><span class="d" style="color:var(--mute)">AED · ${open.length} active deals</span></div>
  <div class="kpi"><small>${D.ic('card')}Won this month</small><b>${kfmt(wonM)}</b><span class="d" style="color:var(--mute)">AED · win rate ${winRate}%</span></div>
 </div>
 <div class="g g21" style="margin-top:16px">
  <div class="card"><div class="ch"><div><h3>Views and quote requests</h3><div class="leg" style="margin-top:6px"><span><i style="background:#5C1A2E"></i>Profile views</span><span><i style="background:#1e9b55"></i>Quote requests ×10</span></div></div><a class="lnk" data-r="insights">Full insights →</a></div>${D.line([{v:r.v,c:'#5C1A2E',fill:1},{v:r.r.map(x=>x*10),c:'#1e9b55'}],labels(30))}</div>
  <div class="card"><h3>Today's tasks</h3><p class="hs">What to do next to win more work</p><div class="tasks">${tasks.length?tasks.map(t=>`<div data-r="${t[5]}"><span class="ti" style="background:${t[1]};color:${t[2]}">${D.ic(t[0])}</span><span><b>${esc(t[3])}</b><small>${esc(t[4])}</small></span><span style="margin-left:auto;color:var(--mute)">›</span></div>`).join(''):'<div class="empty" style="padding:20px">All caught up.</div>'}</div></div>
 </div>
 <div class="g g3" style="margin-top:16px">
  <div class="card"><div class="ch"><h3>New leads</h3><a class="lnk" data-r="leads">All leads →</a></div><div class="list">${s.leads.filter(l=>l.status==='new').slice(0,4).map(l=>`<div data-r="leads" style="cursor:pointer"><span class="av2" style="background:#5C1A2E">${esc(D.initials(l.name))}</span><span><b>${esc(l.name)} · ${esc(l.need)}</b><small>${esc(l.area||l.emirate)} · ${esc(l.budget)}</small></span><span class="end"><span class="pill p-new">New</span><br><small>${ago(l.at)}</small></span></div>`).join('')||'<div class="empty" style="padding:16px">No new leads.</div>'}</div></div>
  <div class="card"><div class="ch"><h3>Storefront strength</h3><a class="lnk" data-r="storefront">Edit →</a></div><div class="comp">${ring(cp.p)}<div><b style="font-size:15px">${cp.p>=90?'Excellent':cp.p>=60?'Good, almost there':'Needs work'}</b><p class="hs" style="margin:4px 0 0">${cp.miss.length?'Add: '+esc(cp.miss.join(', ')):'Your storefront is complete.'}</p></div></div>
   <div style="margin-top:16px;display:grid;grid-template-columns:1fr 1fr;gap:10px;font-size:13px"><div><small style="color:var(--mute)">Response rate</small><b style="display:block;font-size:20px">${rr==null?'–':rr+'%'}</b></div><div><small style="color:var(--mute)">Average reply</small><b style="display:block;font-size:20px">${s.leads.length?'1 h 40 m':'–'}</b></div></div></div>
  <div class="card"><div class="ch"><h3>Pipeline</h3><a class="lnk" data-r="pipeline">Open →</a></div>${STAGES.filter(x=>x[0]!=='lost').map(x=>{const ds=s.deals.filter(d=>d.stage===x[0]),v=sum(ds.map(d=>+d.value)),mx=Math.max(1,...STAGES.map(y=>sum(s.deals.filter(d=>d.stage===y[0]).map(d=>+d.value))));return `<div class="bar"><span><i style="display:inline-block;width:8px;height:8px;border-radius:50%;background:${x[2]};margin-right:6px"></i>${x[1]} (${ds.length})</span><span class="t"><i style="width:${v/mx*100}%;background:${x[2]}"></i></span><b>${kfmt(v)}</b></div>`}).join('')}</div>
 </div>`;
 if(!D.can('pro'))D.lock($('#view .g3 .card:last-child'),'pro','Pipeline is on Pro','Track every project from first call to handover, with values and follow-up dates.');
};
/* ---------------- LEADS ---------------- */
let leadTab='new';
V.leads=()=>{const L=S().leads,cap=LEAD_CAP[D.plan],cnt=k=>L.filter(l=>l.status===k).length;
 const list=L.filter(l=>l.status===leadTab).sort((a,b)=>new Date(b.at)-new Date(a.at));
 const monthCount=L.filter(l=>Date.now()-new Date(l.at)<30*864e5).length;
 $('#view').innerHTML=`
 ${cap!==Infinity?`<div class="card" style="margin-bottom:14px;display:flex;align-items:center;gap:14px;flex-wrap:wrap;background:#FFFBF2;border-color:#F1E3C2"><b>Free Listing: ${Math.min(monthCount,cap)} of ${cap} leads this month.</b><span style="color:var(--mute);font-size:13.5px">Upgrade to Pro and we send you client enquiries.</span><a class="btn sm" href="pricing.html" style="margin-left:auto">Upgrade</a></div>`:''}
 <div class="tabs">${[['new','New'],['replied','Replied'],['archived','Archived']].map(t=>`<button data-tab="${t[0]}" class="${leadTab===t[0]?'on':''}">${t[1]}<span class="c">${cnt(t[0])}</span></button>`).join('')}</div>
 <div id="leadList">${list.length?list.map((l,i)=>leadCard(l,cap!==Infinity&&leadTab==='new'&&i>=Math.max(0,cap-(monthCount-cnt('new'))))).join(''):`<div class="card empty">${D.ic('inbox')}<b>${leadTab==='new'?'No new leads':'Nothing here yet'}</b>${leadTab==='new'?'When homeowners send a brief that matches your services and areas, it appears here and on your WhatsApp.':''}</div>`}</div>`;
 $$('[data-tab]').forEach(b=>b.onclick=()=>{leadTab=b.dataset.tab;V.leads()});
};
function leadCard(l,locked){const wa=D.wa(l.phone,`Hi ${l.name.split(' ')[0]}, this is ${S().store.name} from Decora. Thank you for your brief for your ${l.need.toLowerCase()} in ${l.area||l.emirate}. Could we book a quick call or site visit?`);
 return `<div class="lead${locked?' locked':''}"><div><div class="tp"><span class="av2" style="background:#5C1A2E">${esc(D.initials(l.name))}</span><h4>${esc(l.name)}</h4>${l.status==='new'?'<span class="pill p-new">New</span>':l.status==='replied'?'<span class="pill p-ok">Replied</span>':'<span class="pill p-grey">Archived</span>'}<span class="pill p-m">${esc(l.source||'Decora')}</span><small style="color:var(--mute);margin-left:auto">${ago(l.at)}</small></div>
 <div class="meta"><span><b>Need</b>${esc(l.need)}</span><span><b>Space</b>${esc(l.space)}</span><span><b>Where</b>${esc((l.area?l.area+', ':'')+l.emirate)}</span><span><b>Size</b>${esc(l.size)}</span><span><b>Budget</b>${esc(l.budget)}</span><span><b>Start</b>${esc(l.start)}</span>${l.style?`<span><b>Style</b>${esc(l.style)}</span>`:''}${l.plan?'<span class="pill p-blue">Floor plan attached</span>':''}</div>
 <p>${esc(l.details||'')}</p></div>
 <div class="acts"><a class="btn wa" href="${wa}" target="_blank" rel="noopener" data-act="replied" data-id="${l.id}">Reply on WhatsApp</a><a class="btn o" data-act="lead2q" data-id="${l.id}">Create quote</a><a class="btn g" data-act="lead2deal" data-id="${l.id}">Add to pipeline</a>${l.status!=='archived'?`<a class="lnk" style="text-align:center" data-act="archive" data-id="${l.id}">Not a fit · archive</a>`:''}</div></div>`}
ACT.replied=id=>{const l=S().leads.find(x=>x.id===id);if(l&&l.status==='new'){l.status='replied';l.repliedAt=new Date().toISOString();D.save();setTimeout(()=>route==='leads'&&V.leads(),400)}};
ACT.archive=id=>{const l=S().leads.find(x=>x.id===id);if(l){l.status='archived';D.save('Lead archived');render()}};
ACT.lead2deal=id=>{if(!D.can('pro'))return D.toast('Pipeline is on the Pro plan');const l=S().leads.find(x=>x.id===id);if(!l)return;if(S().deals.some(d=>d.leadId===id))return go('pipeline');
 S().deals.unshift({id:uid(),leadId:id,client:l.name,phone:l.phone,title:`${l.need} · ${l.area||l.emirate}`,value:guessValue(l.budget),stage:'contacted',source:'Decora',next:'Book a site visit',nextDate:daysFrom(1),at:new Date().toISOString()});
 if(l.status==='new')l.status='replied';D.save('Added to your pipeline');go('pipeline')};
ACT.lead2q=id=>{const l=S().leads.find(x=>x.id===id);if(!l)return;openQuote(null,{client:l.name,phone:l.phone,project:`${l.need} · ${l.area||l.emirate}`})};
function guessValue(b){const m=String(b).match(/([\d,]+)/g);if(!m)return 0;const n=m.map(x=>+x.replace(/,/g,''));return n.length>1?Math.round((n[0]+n[1])/2):n[0]}
/* ---------------- PIPELINE ---------------- */
V.pipeline=()=>{const s=S(),open=s.deals.filter(d=>!['won','lost'].includes(d.stage));
 $('#view').innerHTML=`<div class="g g4" style="margin-bottom:16px">
  <div class="kpi"><small>Open deals</small><b>${open.length}</b><span class="d" style="color:var(--mute)">${aed(sum(open.map(d=>+d.value)))}</span></div>
  <div class="kpi"><small>Weighted forecast</small><b>${kfmt(sum(open.map(d=>(+d.value)*({new:.1,contacted:.2,visit:.35,quoted:.5,negotiating:.7}[d.stage]||0))))}</b><span class="d" style="color:var(--mute)">AED, by stage probability</span></div>
  <div class="kpi"><small>Won</small><b>${kfmt(sum(s.deals.filter(d=>d.stage==='won').map(d=>+d.value)))}</b><span class="d up">${s.deals.filter(d=>d.stage==='won').length} projects</span></div>
  <div class="kpi"><small>Follow-ups due</small><b>${open.filter(d=>d.nextDate&&new Date(d.nextDate)<=new Date(Date.now()+864e5)).length}</b><span class="d" style="color:var(--mute)">today or overdue</span></div></div>
 <div class="row" style="margin-bottom:12px;flex-wrap:wrap"><span style="color:var(--mute);font-size:13.5px">Drag cards between stages, or tap a card to update it. Add projects from any source: Decora, Instagram, referrals or walk-ins.</span><a class="btn sm" style="margin-left:auto" data-act="newdeal">${D.ic('plus')}Add deal</a></div>
 <div class="kb" id="kb">${STAGES.map(x=>{const ds=s.deals.filter(d=>d.stage===x[0]);return `<div class="col" data-stage="${x[0]}"><div class="hd"><i style="background:${x[2]}"></i>${x[1]}<span>${ds.length} · ${kfmt(sum(ds.map(d=>+d.value)))}</span></div>${ds.map(d=>`<div class="deal" draggable="true" data-act="deal" data-id="${d.id}"><b>${esc(d.client)}</b><small>${esc(d.title)}</small><div class="v">${aed(d.value)}<span class="pill p-grey">${esc(d.source)}</span></div>${d.next&&!['won','lost'].includes(d.stage)?`<span class="nx" style="${new Date(d.nextDate)<Date.now()-864e5?'background:#FBECEC;color:#b3261e':''}">⏱ ${esc(d.next)}${d.nextDate?' · '+fdate(d.nextDate):''}</span>`:''}</div>`).join('')}</div>`}).join('')}</div>`;
 if(!D.can('pro')){D.lock($('#view'),'pro','Pipeline is on Pro','See every project from first call to handover, with values, follow-ups and your win rate.');return}
 let drag=null;$$('.deal').forEach(c=>{c.addEventListener('dragstart',()=>{drag=c.dataset.id;c.style.opacity=.5});c.addEventListener('dragend',()=>{c.style.opacity=1})});
 $$('.col').forEach(c=>{c.addEventListener('dragover',e=>{e.preventDefault();c.classList.add('dragover')});c.addEventListener('dragleave',()=>c.classList.remove('dragover'));
  c.addEventListener('drop',e=>{e.preventDefault();c.classList.remove('dragover');const d=S().deals.find(x=>x.id===drag);if(d&&d.stage!==c.dataset.stage){d.stage=c.dataset.stage;if(d.stage==='won')D.toast('🎉 Project won!');D.save();V.pipeline()}})});
};
ACT.newdeal=()=>dealSheet({id:uid(),client:'',phone:'',title:'',value:'',stage:'new',source:'Decora',next:'',nextDate:'',at:new Date().toISOString()},true);
ACT.deal=id=>{const d=S().deals.find(x=>x.id===id);if(d)dealSheet(d,false)};
function dealSheet(d,isNew){const sh=D.sheet(isNew?'Add a deal':d.client,`<div class="f">
 <div class="f f2"><div class="fl"><label>Client name</label><input id="dc" value="${esc(d.client)}"></div><div class="fl"><label>Mobile / WhatsApp</label><input id="dp" value="${esc(d.phone)}" placeholder="+971"></div></div>
 <div class="fl"><label>Project</label><input id="dt" value="${esc(d.title)}" placeholder="e.g. Villa kitchen with island"></div>
 <div class="f f3"><div class="fl"><label>Value (AED)</label><input id="dv" type="number" inputmode="numeric" value="${esc(d.value)}"></div><div class="fl"><label>Stage</label><select id="ds">${STAGES.map(x=>`<option value="${x[0]}" ${d.stage===x[0]?'selected':''}>${x[1]}</option>`).join('')}</select></div><div class="fl"><label>Source</label><select id="dsr">${['Decora','Instagram','Referral','Walk-in','Website','Other'].map(x=>`<option ${d.source===x?'selected':''}>${x}</option>`).join('')}</select></div></div>
 <div class="f f2"><div class="fl"><label>Next step</label><input id="dn" value="${esc(d.next)}" placeholder="e.g. Site visit"></div><div class="fl"><label>Due date</label><input id="dd" type="date" value="${d.nextDate?d.nextDate.slice(0,10):''}"></div></div>
 <div class="fl"><label>Notes</label><textarea id="dno" placeholder="Anything to remember">${esc(d.notes||'')}</textarea></div></div>`,
 `${!isNew?`<a class="btn g" data-act="deldeal" data-id="${d.id}" style="margin-right:auto">Delete</a><a class="btn wa" href="${D.wa(d.phone,`Hi ${(d.client||'').split(' ')[0]}, `)}" target="_blank" rel="noopener">WhatsApp</a><a class="btn o" data-act="deal2q" data-id="${d.id}">Create quote</a>`:''}<button class="btn" id="dsave">Save</button>`);
 sh.querySelector('#dsave').onclick=()=>{const v=k=>sh.querySelector(k).value.trim();if(!v('#dc'))return D.toast('Add the client name');
  Object.assign(d,{client:v('#dc'),phone:v('#dp'),title:v('#dt'),value:+v('#dv')||0,stage:v('#ds'),source:v('#dsr'),next:v('#dn'),nextDate:v('#dd')?new Date(v('#dd')).toISOString():'',notes:v('#dno')});
  if(isNew)S().deals.unshift(d);D.save(d.stage==='won'?'🎉 Project won!':'Saved');D.close();render()}}
ACT.deldeal=id=>{if(!confirm('Delete this deal?'))return;S().deals=S().deals.filter(x=>x.id!==id);D.save('Deleted');D.close();render()};
ACT.deal2q=id=>{const d=S().deals.find(x=>x.id===id);D.close();openQuote(null,{client:d.client,phone:d.phone,project:d.title,dealId:d.id})};
/* ---------------- QUOTES ---------------- */
V.quotes=()=>{const Q=S().quotes.slice().sort((a,b)=>new Date(b.at)-new Date(a.at)),tot=k=>sum(Q.filter(q=>q.status===k).map(q=>qTotal(q).total));
 const month=Q.filter(q=>Date.now()-new Date(q.at)<30*864e5).length,cap=QUOTE_CAP[D.plan];
 $('#view').innerHTML=`<div class="g g4" style="margin-bottom:16px">
  <div class="kpi"><small>Quotes sent</small><b>${Q.filter(q=>q.status!=='draft').length}</b><span class="d" style="color:var(--mute)">${aed(tot('sent')+tot('accepted')+tot('declined'))}</span></div>
  <div class="kpi"><small>Awaiting reply</small><b>${Q.filter(q=>q.status==='sent').length}</b><span class="d" style="color:var(--mute)">${aed(tot('sent'))}</span></div>
  <div class="kpi"><small>Accepted</small><b>${Q.filter(q=>q.status==='accepted').length}</b><span class="d up">${aed(tot('accepted'))}</span></div>
  <div class="kpi"><small>Acceptance rate</small><b>${(()=>{const c=Q.filter(q=>['accepted','declined'].includes(q.status)).length;return c?Math.round(Q.filter(q=>q.status==='accepted').length/c*100)+'%':'–'})()}</b><span class="d" style="color:var(--mute)">of decided quotes</span></div></div>
 <div class="card"><div class="ch"><div><h3>Your quotations</h3><p class="hs" style="margin:4px 0 0">${cap===Infinity?'Unlimited branded quotes with your logo, VAT and payment terms.':`Free Listing: ${Math.min(month,cap)} of ${cap} quotes this month. Pro adds your own logo and unlimited quotes.`}</p></div><a class="btn" data-act="newq">${D.ic('plus')}New quote</a></div>
 ${Q.length?Q.map(q=>`<div class="qrow" data-act="openq" data-id="${q.id}"><div><b>${esc(q.client)}</b><div style="color:var(--mute);font-size:12.5px">${esc(q.no)} · ${esc(q.project)}</div></div><div class="hm">${fdate(q.date)}</div><div class="hm">${q.status==='accepted'?'<span class="pill p-ok">Accepted</span>':q.status==='sent'?'<span class="pill p-warn">Sent</span>':q.status==='declined'?'<span class="pill p-grey">Declined</span>':'<span class="pill p-grey">Draft</span>'}</div><b class="hm">${aed(qTotal(q).total)}</b><span style="color:var(--mute)">›</span></div>`).join(''):`<div class="empty">${D.ic('doc')}<b>No quotations yet</b>Create a branded quote in two minutes and send it on WhatsApp or as a PDF.</div>`}</div>`;
};
ACT.newq=()=>openQuote(null,{});
ACT.openq=id=>openQuote(S().quotes.find(q=>q.id===id));
const TPL={kitchen:[['Base cabinets',3.4,'m',2000],['Wall cabinets',3.4,'m',1300],['Quartz worktop, 20 mm',3.4,'m',1650],['Tall pantry unit',1,'nos',8400],['Backsplash',3.4,'m',700],['Installation',1,'lot',3500]],wardrobe:[['Sliding wardrobe, 2.4 m',1,'nos',9500],['Hinged wardrobe, 1.8 m',1,'nos',7200],['Internal LED lighting',2,'nos',450],['Installation',1,'lot',1500]],design:[['Concept design and mood board',1,'lot',3500],['3D photo-real views',3,'nos',450],['Working drawings',1,'lot',2500]],appl:[['Built-in oven',1,'nos',2900],['Gas hob, 4 burner',1,'nos',1650],['Hood, built-under',1,'nos',1900]]};
function openQuote(q,pre){const isNew=!q;if(isNew){const month=S().quotes.filter(x=>Date.now()-new Date(x.at)<30*864e5).length;if(month>=QUOTE_CAP[D.plan])return D.toast(`The free Listing includes ${QUOTE_CAP[D.plan]} quotes a month. Upgrade for unlimited.`);
  q={id:uid(),no:'Q-'+new Date().getFullYear()+'-'+String(S().qn||1).padStart(3,'0'),client:pre.client||'',phone:pre.phone||'',email:'',project:pre.project||'',date:new Date().toISOString(),valid:30,items:[{d:'',q:1,u:'nos',r:0}],disc:0,vat:true,status:'draft',at:new Date().toISOString(),dealId:pre.dealId,workId:pre.workId}}
 const w=JSON.parse(JSON.stringify(q));
 const sh=D.sheet(isNew?'New quotation':w.no,`<div class="tabs" id="qtab" style="display:none"><button class="on" data-q="e">Edit</button><button data-q="p">Preview</button></div><div class="qb"><div id="qe">
 <div class="f f2"><div class="fl"><label>Client</label><input data-k="client" value="${esc(w.client)}"></div><div class="fl"><label>Mobile / WhatsApp</label><input data-k="phone" value="${esc(w.phone)}" placeholder="+971"></div></div>
 <div class="f f2" style="margin-top:12px"><div class="fl"><label>Project</label><input data-k="project" value="${esc(w.project)}" placeholder="e.g. Villa kitchen · Dubai Hills"></div><div class="fl"><label>Valid for (days)</label><input data-k="valid" type="number" value="${w.valid}"></div></div>
 <div class="fl" style="margin-top:14px"><label>Items</label><div class="tpl"><span style="font-size:12px;color:var(--mute);align-self:center">Quick add:</span><button data-tpl="kitchen">Kitchen</button><button data-tpl="wardrobe">Wardrobes</button><button data-tpl="appl">Appliances</button><button data-tpl="design">Design fees</button></div>
 <div class="it" style="font-size:11px;font-weight:700;color:var(--mute)"><span>Description</span><span>Qty</span><span>Unit</span><span>Rate (AED)</span><span></span></div><div id="items"></div><button class="btn sm g" id="addit" type="button">${D.ic('plus')}Add line</button></div>
 <div class="f f2" style="margin-top:14px"><div class="fl"><label>Discount (AED)</label><input data-k="disc" type="number" value="${w.disc}"></div><div class="fl"><label>VAT</label><select data-k="vat"><option value="1" ${w.vat?'selected':''}>Add 5% VAT</option><option value="" ${!w.vat?'selected':''}>No VAT</option></select></div></div>
 <div class="fl" style="margin-top:12px"><label>Payment terms</label><textarea id="qpay">${esc(w.payTerms??S().store.payTerms)}</textarea></div>
 <div class="fl" style="margin-top:12px"><label>Notes and terms</label><textarea id="qterms">${esc(w.terms??S().store.quoteTerms)}</textarea></div>
 </div><div id="qp"></div></div>`,
 `${!isNew?`<a class="btn g" data-act="delq" data-id="${w.id}" style="margin-right:auto">Delete</a>`:''}<button class="btn o" id="qpdf">Download PDF</button><button class="btn wa" id="qwa">Send on WhatsApp</button><button class="btn" id="qsave">Save</button>`,true);
 const items=sh.querySelector('#items');
 const drawItems=()=>{items.innerHTML=w.items.map((it,i)=>`<div class="it"><input data-i="${i}" data-f="d" value="${esc(it.d)}" placeholder="e.g. Base cabinets, walnut"><input data-i="${i}" data-f="q" type="number" step="any" value="${it.q}"><input data-i="${i}" data-f="u" value="${esc(it.u)}"><input data-i="${i}" data-f="r" type="number" step="any" value="${it.r}"><button type="button" data-del="${i}" aria-label="Remove">✕</button></div>`).join('')};
 const prev=()=>{sh.querySelector('#qp').innerHTML=paper(w)};
 drawItems();prev();
 sh.addEventListener('input',e=>{const t=e.target;if(t.dataset.i!=null){const it=w.items[+t.dataset.i];it[t.dataset.f]=['q','r'].includes(t.dataset.f)?+t.value:t.value}else if(t.dataset.k){w[t.dataset.k]=t.dataset.k==='vat'?!!t.value:['disc','valid'].includes(t.dataset.k)?+t.value:t.value}else if(t.id==='qpay')w.payTerms=t.value;else if(t.id==='qterms')w.terms=t.value;prev()});
 sh.addEventListener('change',e=>{if(e.target.dataset.k==='vat'){w.vat=!!e.target.value;prev()}});
 sh.addEventListener('click',e=>{const d=e.target.closest('[data-del]');if(d){w.items.splice(+d.dataset.del,1);if(!w.items.length)w.items.push({d:'',q:1,u:'nos',r:0});drawItems();prev()}
  const tp=e.target.closest('[data-tpl]');if(tp){w.items=w.items.filter(i=>i.d);TPL[tp.dataset.tpl].forEach(x=>w.items.push({d:x[0],q:x[1],u:x[2],r:x[3]}));drawItems();prev()}
  const qt=e.target.closest('[data-q]');if(qt){sh.querySelectorAll('[data-q]').forEach(b=>b.classList.toggle('on',b===qt));sh.querySelector('#qe').style.display=qt.dataset.q==='e'?'':'none';sh.querySelector('#qp').style.display=qt.dataset.q==='p'?'':'none'}});
 sh.querySelector('#addit').onclick=()=>{w.items.push({d:'',q:1,u:'nos',r:0});drawItems()};
 if(matchMedia('(max-width:900px)').matches){sh.querySelector('#qtab').style.display='flex';sh.querySelector('#qp').style.display='none'}
 const commit=(status)=>{if(!w.client)return D.toast('Add the client name')||false;if(!w.items.some(i=>i.d&&i.r))return D.toast('Add at least one priced item')||false;
  if(status)w.status=status;const ex=S().quotes.findIndex(x=>x.id===w.id);if(ex>=0)S().quotes[ex]=w;else{S().quotes.unshift(w);S().qn=(S().qn||1)+1}
  if(w.status==='sent'&&w.dealId){const d=S().deals.find(x=>x.id===w.dealId);if(d&&!['won','lost'].includes(d.stage)){d.stage='quoted';d.value=Math.round(qTotal(w).total);d.next='Follow up on quote';d.nextDate=daysFrom(3)}}
  D.save('Quote saved');return true};
 sh.querySelector('#qsave').onclick=()=>{if(commit())D.close(),render()};
 sh.querySelector('#qpdf').onclick=()=>{if(!commit(w.status==='draft'?'sent':null))return;$('#printArea').innerHTML=paper(w,true);setTimeout(()=>window.print(),150)};
 sh.querySelector('#qwa').onclick=()=>{if(!commit(w.status==='draft'?'sent':null))return;const t=qTotal(w),s=S().store;
  const msg=`Hello ${w.client.split(' ')[0]},\n\nThank you for choosing ${s.name}. Here is your quotation ${w.no} for ${w.project||'your project'}:\n\n${w.items.filter(i=>i.d).map(i=>`• ${i.d}: ${aed(i.q*i.r)}`).join('\n')}\n\nSubtotal: ${aed(t.sub)}${t.disc?`\nDiscount: −${aed(t.disc)}`:''}${w.vat?`\nVAT 5%: ${aed(t.vat)}`:''}\nTotal: ${aed(t.total)}\n\nValid for ${w.valid} days. The PDF copy follows.\n\n${s.name}${s.phone?'\n'+s.phone:''}`;
  window.open(D.wa(w.phone,msg),'_blank');render()};
}
ACT.delq=id=>{if(!confirm('Delete this quote?'))return;S().quotes=S().quotes.filter(x=>x.id!==id);D.save('Deleted');D.close();render()};
function paper(w,print){const s=S().store,t=qTotal(w),own=D.can('pro'),col=D.can('premium')?(s.quoteColor||'#5C1A2E'):'#5C1A2E';
 const logo=own&&s.logo?`<img class="lg" src="${esc(s.logo)}" alt="">`:`<div class="lgt">${esc(s.name)}</div>`;
 return `<div class="paper" style="--qc:${col}${print?';border:0;box-shadow:none':''}"><div class="ph"><div>${logo}<div style="margin-top:8px;color:#6b6064">${esc(s.address||'')}${s.phone?'<br>'+esc(s.phone):''}${s.email?' · '+esc(s.email):''}${s.trn?'<br>TRN '+esc(s.trn):''}</div></div><div><h2>Quotation</h2><div style="text-align:right;margin-top:6px"><b>${esc(w.no)}</b><br>${fdate(w.date)}<br>Valid for ${esc(w.valid)} days</div></div></div>
 <div class="two"><div><small>Prepared for</small><b style="font-size:14px">${esc(w.client||'Client name')}</b><br>${esc(w.phone||'')}</div><div><small>Project</small><b style="font-size:14px">${esc(w.project||'Project')}</b></div></div>
 <table><thead><tr><th>#</th><th>Description</th><th class="n">Qty</th><th>Unit</th><th class="n">Rate</th><th class="n">Amount</th></tr></thead><tbody>${w.items.filter(i=>i.d||i.r).map((i,k)=>`<tr><td>${k+1}</td><td>${esc(i.d)}</td><td class="n">${+i.q||0}</td><td>${esc(i.u)}</td><td class="n">${(+i.r||0).toLocaleString('en-US')}</td><td class="n">${Math.round((+i.q||0)*(+i.r||0)).toLocaleString('en-US')}</td></tr>`).join('')}</tbody></table>
 <div class="tot"><div><span>Subtotal</span><b>${aed(t.sub)}</b></div>${t.disc?`<div><span>Discount</span><b>−${aed(t.disc)}</b></div>`:''}${w.vat?`<div><span>VAT 5%</span><b>${aed(t.vat)}</b></div>`:''}<div class="gt"><span>Total</span><span>${aed(t.total)}</span></div></div>
 <div class="terms"><small>Payment terms</small>${esc(w.payTerms??s.payTerms)}</div><div class="terms"><small>Notes and terms</small>${esc(w.terms??s.quoteTerms)}</div>
 <div class="sig"><div>For ${esc(s.name)}</div><div>Client acceptance</div></div>
 ${!own?'<div class="wm">Created with Decora · decorastudio.space · Upgrade to Pro to add your own logo</div>':'<div class="wm">Verified on Decora · decorastudio.space</div>'}</div>`}
/* ---------------- STOREFRONT ---------------- */
const SVC=['Kitchens','Wardrobes','Full home','Fit-out','Villa renovation','Commercial interiors','3D design','Joinery','Space planning','Concept design','3D renders','Authority drawings','Landscape','Lighting design'];
const EMS=['Dubai','Abu Dhabi','Sharjah','Ajman','Ras Al Khaimah','Fujairah','Umm Al Quwain','Al Ain'];
const LANGS=['English','Arabic','Hindi','Urdu','Malayalam','Tagalog','French','Russian','Persian'];
V.storefront=()=>{const s=S().store,cp=completeness();const chk=(arr,sel,name)=>arr.map(x=>`<label><input type="checkbox" name="${name}" value="${esc(x)}" ${sel.includes(x)?'checked':''}><span>${esc(x)}</span></label>`).join('');
 $('#view').innerHTML=`<div class="g g21"><div class="card">
 <div class="cover" id="cov" style="background-image:url(${esc(s.cover||'')})"><label class="upl">Change cover<input type="file" accept="image/*" id="fcov"></label><div class="lgo" id="lgo" style="background-image:url(${esc(s.logo||'')})"></div></div>
 <div style="display:flex;justify-content:flex-end;margin:10px 0 30px"><label class="btn sm o" style="cursor:pointer">Upload logo<input type="file" accept="image/*" id="flogo" style="display:none"></label></div>
 <div class="f">
  <div class="f f2"><div class="fl"><label>Business name</label><input data-s="name" value="${esc(s.name)}"></div><div class="fl"><label>Profession</label><select data-s="type">${['Interior design studio','Kitchen and joinery maker','Interior designer','Architect','3D visualiser'].map(x=>`<option ${s.type===x?'selected':''}>${x}</option>`).join('')}</select></div></div>
  <div class="fl"><label>Headline</label><input data-s="headline" value="${esc(s.headline)}" maxlength="110" placeholder="One line that says what you do best"><div class="hint">Shown on your card in search results.</div></div>
  <div class="fl"><label>About</label><textarea data-s="about" maxlength="1200" placeholder="Who you are, how you work, what makes you different">${esc(s.about)}</textarea></div>
  <div class="fl"><label>Services</label><div class="chips">${chk(SVC,s.services,'svc')}</div></div>
  <div class="fl"><label>Areas you serve</label><div class="chips">${chk(EMS,s.areas,'area')}</div></div>
  <div class="f f3"><div class="fl"><label>Projects from (AED)</label><input data-s="from" type="number" value="${esc(s.from)}"></div><div class="fl"><label>Years in business</label><input data-s="years" type="number" value="${esc(s.years)}"></div><div class="fl"><label>Team size</label><select data-s="team">${['Just me','2 – 5 people','6 – 20 people','21 – 50 people','More than 50'].map(x=>`<option ${s.team===x?'selected':''}>${x}</option>`).join('')}</select></div></div>
  <div class="fl"><label>Languages</label><div class="chips">${chk(LANGS,s.langs,'lang')}</div></div>
  <div class="f f2"><div class="fl"><label>WhatsApp for leads</label><input data-s="whatsapp" value="${esc(s.whatsapp)}" placeholder="+971"></div><div class="fl"><label>Phone</label><input data-s="phone" value="${esc(s.phone)}"></div></div>
  <div class="f f2"><div class="fl"><label>Email</label><input data-s="email" type="email" value="${esc(s.email)}"></div><div class="fl"><label>Website</label><input data-s="website" value="${esc(s.website)}"></div></div>
  <div class="f f2"><div class="fl"><label>Studio or showroom address</label><input data-s="address" value="${esc(s.address)}"></div><div class="fl"><label>Opening hours</label><input data-s="hours" value="${esc(s.hours)}"></div></div>
  <div class="f f2"><div class="fl"><label>Instagram</label><input data-s="instagram" value="${esc(s.instagram)}" placeholder="@yourstudio"></div><div class="fl"><label>VAT TRN (for quotes)</label><input data-s="trn" value="${esc(s.trn)}"></div></div>
 </div><div style="margin-top:18px;display:flex;gap:10px;justify-content:flex-end"><a class="btn o" href="studio.html?studio=sample" target="_blank">Preview storefront</a><button class="btn" id="ssave">Save changes</button></div></div>
 <div><div class="card" style="position:sticky;top:90px"><h3>Storefront strength</h3><div class="comp" style="margin:12px 0">${ring(cp.p)}<div style="font-size:13.5px;color:var(--mute)">Complete storefronts get up to 3 times more quote requests.</div></div>
  ${cp.miss.length?`<div class="list">${cp.miss.map(m=>`<div><span class="pill p-warn">To do</span><b style="font-size:13.5px">${esc(m)}</b></div>`).join('')}</div>`:'<p style="color:var(--ok);font-weight:700">Your storefront is complete.</p>'}
  <div style="margin-top:14px;padding-top:14px;border-top:1px solid #F0EEEB"><h3 style="font-size:14px">Quote branding</h3><div class="fl" style="margin-top:8px"><label>Quote colour ${D.can('premium')?'':'(Premium)'}</label><input type="color" data-s="quoteColor" value="${esc(s.quoteColor||'#5C1A2E')}" ${D.can('premium')?'':'disabled'} style="height:44px;padding:4px"></div></div></div></div></div>`;
 const v=$('#view');
 const bindUp=(id,key,el,cb)=>{$(id).onchange=async e=>{const f=e.target.files[0];if(!f)return;D.toast('Uploading…');const url=await D.upload(f);if(url){s[key]=url;$(el).style.backgroundImage=`url(${url})`;D.save('Photo saved');shell()}}};
 bindUp('#fcov','cover','#cov');bindUp('#flogo','logo','#lgo');
 $('#ssave').onclick=()=>{v.querySelectorAll('[data-s]').forEach(i=>{if(!i.disabled)s[i.dataset.s]=i.value.trim()});
  s.services=[...v.querySelectorAll('input[name=svc]:checked')].map(x=>x.value);s.areas=[...v.querySelectorAll('input[name=area]:checked')].map(x=>x.value);s.langs=[...v.querySelectorAll('input[name=lang]:checked')].map(x=>x.value);
  if(!s.name)return D.toast('Add your business name');D.save('Storefront saved');render()};
};
/* ---------------- PORTFOLIO ---------------- */
V.portfolio=()=>{const P=S().projects,cap=PROJ_CAP[D.plan];
 $('#view').innerHTML=`<div class="row" style="margin-bottom:14px;flex-wrap:wrap"><span style="color:var(--mute)">${P.length} project${P.length===1?'':'s'}${cap!==Infinity?` · your plan shows up to ${cap}`:''}. Projects with 5+ photos get the most views.</span><a class="btn sm" style="margin-left:auto" data-act="newproj">${D.ic('plus')}Add project</a></div>
 <div class="pp">${P.map(p=>`<div class="pj" data-act="proj" data-id="${p.id}"><div class="im" style="background-image:url(${esc(p.photos[0]||'')})"><span>${p.photos.length} photo${p.photos.length===1?'':'s'}</span></div><div class="bd"><b>${esc(p.title)}</b><small>${esc(p.cat)} · ${esc(p.loc)} · ${esc(p.year)}</small>${p.views?`<div style="font-size:12.5px;margin-top:6px;color:var(--mute)">${D.ic('eye','vt')} ${p.views.toLocaleString()} views</div>`:''}</div></div>`).join('')}<div class="pj add" data-act="newproj">${D.ic('plus')} Add a project</div></div>`;
};
ACT.newproj=()=>{if(S().projects.length>=PROJ_CAP[D.plan])return D.toast(`Your plan shows up to ${PROJ_CAP[D.plan]} projects. Upgrade to add more.`);projSheet({id:uid(),title:'',cat:'Kitchen',loc:'',year:String(new Date().getFullYear()),budget:'',desc:'',photos:[]},true)};
ACT.proj=id=>{const p=S().projects.find(x=>x.id===id);if(p)projSheet(p,false)};
function projSheet(p,isNew){const w=JSON.parse(JSON.stringify(p));
 const sh=D.sheet(isNew?'Add a project':'Edit project',`<div class="f">
 <div class="fl"><label>Photos <span style="font-weight:500;color:var(--mute)">(first photo is the cover; tap ★ to make a photo the cover)</span></label><div class="thumbs" id="th"></div></div>
 <div class="fl"><label>Project title</label><input id="pt" value="${esc(w.title)}" placeholder="e.g. Walnut L-kitchen, Dubai Hills"></div>
 <div class="f f3"><div class="fl"><label>Category</label><select id="pc">${['Kitchen','Wardrobes','Living room','Bedroom','Bathroom','Full home','Villa','Office','Retail','Restaurant','Joinery','3D render','Architecture'].map(x=>`<option ${w.cat===x?'selected':''}>${x}</option>`).join('')}</select></div><div class="fl"><label>Location</label><input id="pl" value="${esc(w.loc)}" placeholder="Community"></div><div class="fl"><label>Year</label><input id="py" value="${esc(w.year)}"></div></div>
 <div class="fl"><label>Budget range</label><select id="pb">${['','Under AED 25,000','AED 25,000 – 45,000','AED 45,000 – 60,000','AED 60,000 – 80,000','AED 80,000 – 120,000','AED 120,000 – 250,000','Over AED 250,000'].map(x=>`<option ${w.budget===x?'selected':''} value="${x}">${x||'Prefer not to say'}</option>`).join('')}</select></div>
 <div class="fl"><label>Description</label><textarea id="pd" placeholder="The brief, the materials, what made it special">${esc(w.desc)}</textarea></div></div>`,
 `${!isNew?`<a class="btn g" data-act="delproj" data-id="${w.id}" style="margin-right:auto">Delete</a>`:''}<button class="btn" id="psave">Save project</button>`);
 const th=sh.querySelector('#th');const draw=()=>{th.innerHTML=w.photos.map((u,i)=>`<div class="t${i===0?' cv':''}" style="background-image:url(${esc(u)})"><button type="button" data-x="${i}" aria-label="Remove">✕</button>${i?`<button type="button" data-cv="${i}" style="left:4px;right:auto" aria-label="Make cover">★</button>`:''}</div>`).join('')+`<label class="t" title="Add photos">+<input type="file" accept="image/*" multiple style="display:none" id="pf"></label>`;
  th.querySelector('#pf').onchange=async e=>{const fs=[...e.target.files].slice(0,12);for(const f of fs){D.toast('Uploading '+(fs.indexOf(f)+1)+' of '+fs.length+'…');const u=await D.upload(f);if(u){w.photos.push(u);draw()}}}};
 draw();th.addEventListener('click',e=>{const x=e.target.closest('[data-x]'),c=e.target.closest('[data-cv]');if(x){w.photos.splice(+x.dataset.x,1);draw()}if(c){const [ph]=w.photos.splice(+c.dataset.cv,1);w.photos.unshift(ph);draw()}});
 sh.querySelector('#psave').onclick=()=>{const g=k=>sh.querySelector(k).value.trim();Object.assign(w,{title:g('#pt'),cat:g('#pc'),loc:g('#pl'),year:g('#py'),budget:g('#pb'),desc:g('#pd')});
  if(!w.title)return D.toast('Add a project title');if(!w.photos.length)return D.toast('Add at least one photo');
  const i=S().projects.findIndex(x=>x.id===w.id);if(i>=0)S().projects[i]=w;else S().projects.unshift(w);D.save('Project saved');D.close();render()}}
ACT.delproj=id=>{if(!confirm('Delete this project and its photos from your storefront?'))return;S().projects=S().projects.filter(x=>x.id!==id);D.save('Deleted');D.close();render()};
/* ---------------- REVIEWS ---------------- */
V.reviews=()=>{const R=S().reviews,avg=R.length?(sum(R.map(r=>r.rating))/R.length):0,dist=[5,4,3,2,1].map(n=>R.filter(r=>r.rating===n).length);
 const link=`https://decorastudio.space/review?studio=${encodeURIComponent(S().store.name)}`;
 $('#view').innerHTML=`<div class="g g12"><div class="card"><div style="font-size:44px;font-weight:800">${avg?avg.toFixed(1):'–'}</div><div style="color:#B8860B;font-size:20px">${'★'.repeat(Math.round(avg))}${'☆'.repeat(5-Math.round(avg))}</div><p class="hs">${R.length} review${R.length===1?'':'s'} from confirmed hires</p>${dist.map((c,i)=>`<div class="bar"><span style="width:40px">${5-i} ★</span><span class="t"><i style="width:${R.length?c/R.length*100:0}%;background:#E0A100"></i></span><b>${c}</b></div>`).join('')}
 <div style="margin-top:16px;padding-top:16px;border-top:1px solid #F0EEEB"><h3 style="font-size:15px">Ask a client for a review</h3><p class="hs">Send this to clients you finished a project for. Only confirmed hires can review you.</p><a class="btn wa" style="width:100%" target="_blank" rel="noopener" href="${D.wa('',`Hi! Thank you for choosing ${S().store.name}. Would you leave us a short review on Decora? It takes one minute: ${link}`)}">Request a review on WhatsApp</a></div></div>
 <div class="card"><h3>Reviews</h3>${R.length?R.map(r=>`<div class="rv"><div class="row"><span class="av2" style="background:#7a2840">${esc(D.initials(r.name))}</span><div><b>${esc(r.name)}</b><div style="font-size:12.5px;color:var(--mute)">${esc(r.proj)} · ${ago(r.at)}</div></div><span class="st" style="margin-left:auto">${'★'.repeat(r.rating)}</span></div><p style="margin:10px 0 0;line-height:1.55">${esc(r.text)}</p>${r.reply?`<div class="rp"><b>Your reply</b><br>${esc(r.reply)}</div>`:`<div style="margin-top:10px"><a class="btn sm o" data-act="reply" data-id="${r.id}">Reply publicly</a></div>`}</div>`).join(''):`<div class="empty">${D.ic('star')}<b>No reviews yet</b>Ask your recent clients. Studios with 3+ reviews get far more quote requests.</div>`}</div></div>`;
};
ACT.reply=id=>{const r=S().reviews.find(x=>x.id===id);const sh=D.sheet('Reply to '+r.name,`<p style="margin-top:0;color:var(--mute)">"${esc(r.text)}"</p><div class="fl"><label>Your public reply</label><textarea id="rr" placeholder="Thank the client, mention something specific about their project"></textarea></div>`,`<button class="btn" id="rs">Post reply</button>`);
 sh.querySelector('#rs').onclick=()=>{const t=sh.querySelector('#rr').value.trim();if(!t)return;r.reply=t;D.save('Reply posted');D.close();render()}};
/* ---------------- INSIGHTS ---------------- */
let per=30;
V.insights=()=>{const r=range(per),s=S(),search=(s.stats.search||[]).slice(-per),SR=sum(search);
 const funnel=[['Seen in search',SR],['Viewed your storefront',r.V],['Asked for a quote',r.R],['Became a project',s.deals.filter(d=>d.stage==='won'&&Date.now()-new Date(d.at)<per*864e5).length]];
 const src=[['Decora search',.42],['Explore Studios page',.21],['Amwi recommendations',.14],['Your Instagram link',.12],['Google',.11]];
 const kw=[['kitchen dubai hills',412,38,6],['walnut kitchen',268,29,4],['handleless kitchen',201,22,3],['wardrobes jvc',176,14,2],['villa interior design dubai',150,18,1],['quartz worktop',98,6,0]];
 const ems=[['Dubai',.64],['Sharjah',.14],['Abu Dhabi',.12],['Ajman',.06],['Other',.04]];
 $('#view').innerHTML=`<div class="row" style="margin-bottom:14px"><div class="tabs" style="margin:0;border:0">${[7,30,90].map(n=>`<button data-per="${n}" class="${per===n?'on':''}">Last ${n} days</button>`).join('')}</div></div>
 <div class="g g4"><div class="kpi"><small>Search appearances</small><b>${kfmt(SR)}</b></div><div class="kpi"><small>Storefront views</small><b>${kfmt(r.V)}</b><span class="d ${r.dV>=0?'up':'dn'}">${r.dV>=0?'▲':'▼'} ${Math.abs(r.dV)}%</span></div><div class="kpi"><small>Click-through rate</small><b>${SR?(r.V/SR*100).toFixed(1):0}%</b></div><div class="kpi"><small>View to request</small><b>${r.V?(r.R/r.V*100).toFixed(1):0}%</b></div></div>
 <div class="g g21" style="margin-top:16px"><div class="card"><h3>Storefront views and requests</h3><p class="hs">Daily, last ${per} days</p>${D.line([{v:r.v,c:'#5C1A2E',fill:1},{v:r.r.map(x=>x*10),c:'#1e9b55'}],labels(per))}<div class="leg"><span><i style="background:#5C1A2E"></i>Views</span><span><i style="background:#1e9b55"></i>Quote requests ×10</span></div></div>
 <div class="card"><h3>From search to project</h3><p class="hs">Where homeowners drop off</p><div class="fun">${funnel.map((f,i)=>`<div><span class="bx" style="width:${Math.max(30,100-i*20)}%;background:${['#5C1A2E','#7a2840','#a13d5c','#1e9b55'][i]}">${kfmt(f[1])}</span><small>${f[0]}</small></div>`).join('')}</div></div></div>
 <div class="g g3" style="margin-top:16px" id="adv">
  <div class="card"><h3>Where visitors come from</h3><p class="hs">Traffic sources</p>${src.map(x=>`<div class="bar"><span>${x[0]}</span><span class="t"><i style="width:${x[1]*100/.42}%"></i></span><b>${Math.round(x[1]*100)}%</b></div>`).join('')}</div>
  <div class="card"><h3>Searches that found you</h3><p class="hs">Keywords homeowners used</p><table class="kw"><tr><th>Keyword</th><th>Seen</th><th>Views</th><th>Leads</th></tr>${kw.map(k=>`<tr><td>${k[0]}</td><td>${k[1]}</td><td>${k[2]}</td><td>${k[3]}</td></tr>`).join('')}</table></div>
  <div class="card"><h3>Top projects</h3><p class="hs">Most viewed in your portfolio</p><div class="list">${s.projects.slice().sort((a,b)=>(b.views||0)-(a.views||0)).slice(0,5).map(p=>`<div><span class="av2" style="background-image:url(${esc(p.photos[0]||'')})"></span><span><b style="font-size:13.5px">${esc(p.title)}</b><small>${(p.views||0).toLocaleString()} views</small></span></div>`).join('')||'<div class="empty" style="padding:14px">Add projects to see this.</div>'}</div></div>
  <div class="card"><h3>Visitors by emirate</h3><p class="hs">Where your audience lives</p>${ems.map(x=>`<div class="bar"><span>${x[0]}</span><span class="t"><i style="width:${x[1]*100/.64}%;background:#1D72D8"></i></span><b>${Math.round(x[1]*100)}%</b></div>`).join('')}</div>
  <div class="card"><h3>Response speed</h3><p class="hs">Homeowners hire the first good reply</p><div style="font-size:32px;font-weight:800">1 h 40 m</div><p class="hs">Average first reply. Top studios reply in under 30 minutes.</p><div class="prog"><i style="width:62%"></i></div></div>
  <div class="card" id="bench"><h3>You vs similar studios</h3><p class="hs">Kitchen studios in Dubai, last ${per} days</p>${[['Storefront views',r.V,Math.round(r.V*.78)],['Quote requests',r.R,Math.max(1,Math.round(r.R*.9))],['Reply time (min)',100,74],['Win rate (%)',38,31]].map(x=>`<div style="margin:10px 0"><div style="display:flex;justify-content:space-between;font-size:13px"><span>${x[0]}</span><span><b>${x[1]}</b> <span style="color:var(--mute)">vs ${x[2]}</span></span></div><div class="prog"><i style="width:${Math.min(100,x[1]/Math.max(x[1],x[2])*100)}%;background:${x[1]>=x[2]&&x[0]!=='Reply time (min)'?'#1e9b55':'#E0A100'}"></i></div></div>`).join('')}</div>
 </div>`;
 $$('[data-per]').forEach(b=>b.onclick=()=>{per=+b.dataset.per;V.insights()});
 if(!D.can('pro'))D.lock($('#adv'),'pro','Full insights are on Pro','See traffic sources, the keywords that found you, top projects and where your visitors live.');
 else if(!D.can('premium'))D.lock($('#bench'),'premium','Benchmarks are on Premium','Compare your views, leads, reply time and win rate with similar studios.');
 if(D.demo===false&&!sum(S().stats.views))$('#view').insertAdjacentHTML('afterbegin','<div class="card" style="margin-bottom:14px;background:#FFFBF2;border-color:#F1E3C2">Your numbers start filling in as homeowners find your storefront. Complete your storefront and add 3+ projects to appear in search.</div>');
};
/* ---------------- PLAN ---------------- */
V.plan=()=>{const P=[['listed','Free Listing','0','10%',['A page with services and prices','Up to 5 projects','Clients can ask for you by name','3 quotes a month (Decora branding)'],['Client enquiries from us','Instagram reels and posts','Pipeline']],
 ['pro','Pro','499','5%',['Up to 5 client enquiries a month','1 Instagram reel and 2 posts a month','Up to 40 projects','Pipeline and follow-ups','Unlimited quotes with your logo','Monthly report'],['Business introductions']],
 ['premium','Premium','999','5%',['Up to 10 client enquiries a month, sent first','2 reels and 4 posts a month','2 business introductions a month','Top of search and homepage','Dedicated account manager','Unlimited projects'],[]]];
 $('#view').innerHTML=`<div class="card" style="margin-bottom:16px;display:flex;gap:16px;align-items:center;flex-wrap:wrap"><div><small style="color:var(--mute);font-weight:700">CURRENT PLAN</small><div style="font-size:24px;font-weight:800">${D.PLANS[D.plan].n} <span class="pill p-m">Founding member</span></div><div style="color:var(--mute)">First month of Pro or Premium free</div></div><a class="btn wa" style="margin-left:auto" target="_blank" rel="noopener" href="${D.wa('971502933886','Hi Decora, I would like to change my Decora Pro plan.')}">Talk to us on WhatsApp</a></div>
 <div class="plans">${P.map(p=>`<div class="pl${D.plan===p[0]?' cur':''}">${p[0]==='pro'?'<span class="badge">Best choice</span>':''}<b style="font-size:17px">${p[1]}</b><div class="pr">AED ${p[2]}<small> /month</small></div><div style="font-size:12.5px;color:var(--mute)">${p[3]} Decora fee when you sell</div><ul>${p[4].map(x=>`<li>${x}</li>`).join('')}${p[5].map(x=>`<li class="no">${x}</li>`).join('')}</ul>${D.plan===p[0]?'<span class="btn g" style="width:100%">Your plan</span>':`<a class="btn${D.PLANS[p[0]].r>D.PLANS[D.plan].r?'':' o'}" style="width:100%" ${D.demo?`data-plan="${p[0]}"`:`href="${D.wa('971502933886','Hi Decora, I would like to switch to the '+p[1]+' plan.')}" target="_blank" rel="noopener"`}>${D.PLANS[p[0]].r>D.PLANS[D.plan].r?'Upgrade':'Switch'} to ${p[1]}</a>`}</div>`).join('')}</div>
 <div class="card" style="margin-top:16px"><h3>Billing history</h3><div class="empty" style="padding:20px">No invoices yet. Your first month is free.</div></div>`;
};
/* ---------------- SETTINGS ---------------- */
V.settings=()=>{const se=S().settings,u=D.user||{};
 $('#view').innerHTML=`<div class="g g2"><div class="card"><h3>Account</h3><div class="list"><div><span><small>Name</small><b>${esc(u.name||'Demo user')}</b></span></div><div><span><small>Email</small><b>${esc(u.email||'demo@decorastudio.space')}</b></span></div><div><span><small>Mobile</small><b>${esc(u.phone||'–')}</b></span></div></div><div style="margin-top:14px;display:flex;gap:10px;flex-wrap:wrap"><a class="btn o" target="_blank" rel="noopener" href="${D.wa('971502933886','Hi Decora, I need help with my account.')}">Get help</a><a class="btn g" data-out>Sign out</a></div></div>
 <div class="card"><h3>Notifications</h3>${[['wa','New leads on WhatsApp','The moment a homeowner sends you a brief'],['email','Email notifications','Leads, reviews and quote replies'],['weekly','Weekly performance report','Views, leads and tips every Sunday']].map(n=>`<label class="tgl"><span><b style="display:block;font-size:14px">${n[1]}</b><small style="color:var(--mute)">${n[2]}</small></span><input type="checkbox" data-n="${n[0]}" ${se[n[0]]?'checked':''}></label>`).join('')}</div>
 <div class="card" id="team"><h3>Team</h3><p class="hs">Let your sales team reply to leads and send quotes.</p><div class="list"><div><span class="av2" style="background:#5C1A2E">${esc(D.initials(u.name||'You'))}</span><span><b>${esc(u.name||'You')}</b><small>Owner</small></span></div></div><button class="btn o sm" style="margin-top:10px" onclick="DD.toast('Team invites open with your Premium plan')">${D.ic('plus')}Invite a team member</button></div>
 <div class="card"><h3>Your data</h3><p class="hs">Download everything in your dashboard as a file.</p><button class="btn o sm" id="exp">Download my data</button></div></div>`;
 $$('[data-n]').forEach(i=>i.onchange=()=>{se[i.dataset.n]=i.checked;D.save('Saved')});
 $('#exp').onclick=()=>{const a=document.createElement('a');a.href=URL.createObjectURL(new Blob([JSON.stringify(S(),null,2)],{type:'application/json'}));a.download='decora-pro-data.json';a.click()};
 if(!D.can('premium'))D.lock($('#team'),'premium','Team seats are on Premium','Add up to 5 team members to reply to leads and send quotes.');
};

window.__pro={D,S,V,ACT,render,go,STAGES,SM,qTotal,range,labels,sum,completeness,ring,LEAD_CAP,PROJ_CAP,QUOTE_CAP};
PJ=window.PROJECTS&&window.PROJECTS.mount({D,S,V,ACT,NAV,TITLES,openQuote,qTotal,rerender:render});
render();
})();
