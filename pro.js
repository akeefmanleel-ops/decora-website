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
const LEAD_CAP={listed:5,pro:Infinity,premium:Infinity},PROJ_CAP={listed:5,pro:40,premium:Infinity},QUOTE_CAP={listed:3,pro:Infinity,premium:Infinity};
const NAV=[['home','Home','home'],['leads','Leads','inbox'],['pipeline','pipe'],['quotes','Quotations','doc'],['storefront','Storefront','store'],['portfolio','Portfolio','grid'],['reviews','Reviews','star'],['insights','Insights','chart'],['plan','Plan and billing','card'],['settings','Settings','gear']];
const MIN={pipeline:'pro',insights:'listed'};
let PJ=null,DK=null;
let [route,rid='']=(location.hash.slice(1)||'home').split('?')[0].split('/');
function shell(){DK.shell(route)}
document.addEventListener('click',e=>{const r=e.target.closest('[data-r]');if(r){e.preventDefault();const k=r.dataset.r;if(k==='more')return DK.more();if(k.split('/')[0]==='projects'&&PJ)PJ.open(k.split('/')[1]);go(k);return}
 const pl=e.target.closest('[data-plan]');if(pl){D.plan=pl.dataset.plan;try{localStorage.setItem('decoraDemoPlan',JSON.stringify(D.plan))}catch(x){}render()}
 if(e.target.closest('[data-out]'))D.signout();
 const a=e.target.closest('[data-act]');if(a&&ACT[a.dataset.act])ACT[a.dataset.act](a.dataset.id,a)});
function go(r){if(DD.close)D.close();const same=location.hash==='#'+r;[route,rid='']=r.split('/');if(DK)DK.leave(route,rid);history[same?'replaceState':'pushState'](null,'','#'+r);render();window.scrollTo({top:0})}
window.addEventListener('popstate',()=>{D.close();[route,rid='']=(location.hash.slice(1)||'home').split('/');if(DK)DK.leave(route,rid);if(route==='projects'&&PJ)PJ.open(rid);render()});
const TITLES={home:['Home','Your business at a glance'],leads:['Leads','Homeowners asking for your quote'],pipeline:['Pipeline','Track every project from first call to handover'],quotes:['Quotations','Branded quotes with your logo'],storefront:['Storefront','What homeowners see on Decora'],portfolio:['Portfolio','Your projects and photos'],reviews:['Reviews','What clients say about you'],insights:['Insights','How your storefront performs'],plan:['Plan and billing','Your Decora Pro plan'],settings:['Settings','Account and notifications']};
function render(){if(!TITLES[route])route='home';shell();const t=TITLES[route];$('#ttl').textContent=t[0];$('#sttl').textContent=t[1];document.title=t[0]+' · Decora Pro';const vw=$('#view');vw.oninput=vw.onchange=vw.onclick=null;$('#sttl').hidden=!t[1];V[route](rid);}
/* ---------------- helpers ---------------- */
const sum=a=>a.reduce((x,y)=>x+y,0);
function completeness(){const s=S().store,c=[['Logo',!!s.logo],['Cover photo',!!s.cover],['Headline',!!s.headline],['About',s.about&&s.about.length>60],['Services',s.services.length>0],['Areas you serve',s.areas.length>0],['Starting price',!!s.from],['3+ projects',S().projects.length>=3],['WhatsApp number',!!s.whatsapp],['A review',S().reviews.length>0]];return{p:Math.round(c.filter(x=>x[1]).length/c.length*100),miss:c.filter(x=>!x[1]).map(x=>x[0])}}
function ring(p){const r=36,c=2*Math.PI*r;return `<svg class="ring" viewBox="0 0 84 84"><circle cx="42" cy="42" r="${r}" fill="none" stroke="#EFEDEA" stroke-width="8"/><circle cx="42" cy="42" r="${r}" fill="none" stroke="${p>=80?'#1e9b55':'#5C1A2E'}" stroke-width="8" stroke-linecap="round" stroke-dasharray="${c}" stroke-dashoffset="${c*(1-p/100)}" transform="rotate(-90 42 42)"/><text x="42" y="48" text-anchor="middle" font-size="18" font-weight="800" fill="#2B1B20" font-family="DecoraSans">${p}%</text></svg>`}
const V={};const ACT={};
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
 <div><div class="card" style="position:sticky;top:90px"><h3>Storefront strength</h3><div class="comp" style="margin:12px 0">${ring(cp.p)}<div style="font-size:13.5px;color:var(--mute)">A complete page gives homeowners more reasons to choose you.</div></div>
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
 $('#view').innerHTML=`<div class="row" style="margin-bottom:14px;flex-wrap:wrap"><span style="color:var(--mute)">${P.length} project${P.length===1?'':'s'}${cap!==Infinity?` · your plan shows up to ${cap}`:''}</span><a class="btn sm" style="margin-left:auto" data-act="newproj">${D.ic('plus')}Add project</a></div>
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
/* ---------------- PLAN ---------------- */
V.plan=()=>{const ds=(D.user||{}).role==='designer',P=[['listed','Free Listing','0',ds?'40%':'10%',['A page with services and prices','Up to 5 projects','Clients can ask for you by name','3 quotes a month'],['Client enquiries from us','Instagram reels and posts']],
 ['pro','Pro',ds?'250':'499',ds?'20%':'5%',['Up to 5 client enquiries a month','1 Instagram reel and 2 posts a month','Up to 40 projects','Leads and follow-ups','Unlimited quotes with your logo','Monthly report'],['Business introductions']],
 ['premium','Premium',ds?'500':'999',ds?'20%':'5%',['Up to 10 client enquiries a month, sent first','2 reels and 4 posts a month','2 business introductions a month','Top of search and homepage','Dedicated account manager','Unlimited projects'],[]]];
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

window.__pro={D,S,V,ACT,render,go,sum,completeness,ring,LEAD_CAP,PROJ_CAP,QUOTE_CAP};
const DX={D,S,V,ACT,TITLES,go,render,QUOTE_CAP,route:()=>route,rid:()=>rid,newProject:(o,f)=>PJ.create(o,f)};DK=window.DESK&&window.DESK.mount(DX);
PJ=window.PROJECTS&&window.PROJECTS.mount({D,S,V,ACT,NAV,TITLES,go,openQuote:DK.openQuote,desk:DK,rerender:render});V.pipeline=V.leads;TITLES.pipeline=TITLES.leads;if(route==='projects')PJ.open(rid);
render();
})();
