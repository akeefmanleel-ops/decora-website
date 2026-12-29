/* Sponsored carousel: auto-scrolling rectangular cards for paid placements.
   Usage: <div class="spx" data-spx="studios|designers|cat:lighting|all"></div>
   Demo businesses carry a "Demo" tag until real sponsors sign up. */
(function(){
 function esc(s){return String(s==null?'':s).replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]))}
const fmt=n=>n?'AED '+Number(n).toLocaleString('en-US'):'';
 const PROMO={lighting:['Up to 20% off pendant lights','Lighting plans included with every order','lighting'],plywood:['Trade prices on marine ply and MDF','Cut-to-size delivery across the UAE','plywood'],fixtures:['Free delivery on bathroom fittings','Taps, basins and showers from one showroom','fixtures'],flooring:['Free site measurement on new floors','Porcelain, engineered wood and SPC','flooring'],stone:['Quartz worktops cut in 7 days','Template, fabrication and fitting','stone'],furniture:['Custom sofas made in 21 days','Choose the fabric, size and finish','furniture'],curtains:['Free home measuring for curtains','Blackout, sheer and motorised blinds','curtains'],paint:['Feature walls that change a room','Microcement, wallpaper and paint','paint'],gypsum:['False ceilings with cove lighting','Design, supply and install','ceiling'],smart:['Smart home starter package','Lights, AC and curtains in one app','smart'],appliances:['Built-in appliance bundles','Ovens, hobs and hoods for new kitchens','appliances'],glass:['Frameless shower glass in 7 days','Measured, made and fitted','glass']};
 const THEMES=[['#5C1A2E','#2B1B20','#E8C77A'],['#1F3D36','#13241F','#E8C77A'],['#23324A','#141C2B','#F0C987'],['#6B4026','#3A2214','#F3D9A4'],['#4A2F45','#261725','#CACBCC']];
 function items(scope){
  const PL=window.DecoraPlace,reg=PL?PL.region():'AE';
  const D=(window.DIRECTORY||[]).filter(d=>!PL||PL.inPlace(d,'',reg)).filter(d=>d.tier==='Premium'||d.tier==='Founding').map(d=>({n:d.name,k:d.type,loc:[d.area,d.em].filter(Boolean).join(', '),h1:d.tier==='Founding'?'Kitchens, wardrobes and full homes':(d.svc&&d.svc[0]==='Kitchens'?'Free 3D design with your new kitchen':'Free first consultation for your home'),t:d.head||'',lg:d.logo,c:d.color,img:d.cover,from:d.from,h:d.href||d.ig||('studio.html?studio='+d.id),real:d.tier==='Founding',ext:!!d.ig,cta:'View studio'}));
  const P=(window.PROS||[]).filter(p=>p.real||p.tier==='Premium').slice(0,6).map(p=>({n:p.name,k:p.role,loc:p.city,h1:p.real?'Interior design packages for your home':(p.work||[])[0]+' by a top-rated pro',t:p.title,ph:p.photo,pos:p.pos,face:p.face,img:p.cover,from:p.startFrom||p.from,h:'freelancer.html?p='+p.id,real:!!p.real,cta:'View profile'}));
  const S=(window.SUPPLIERS||[]).filter(s=>s.sp&&reg!=='IN').map(s=>{const pr=PROMO[s.cat]||[s.head,'',s.cat];return {n:s.name,k:'Supplier',loc:[s.area,s.em].filter(Boolean).join(', '),h1:pr[0],t:pr[1],c:s.color,art:'ic-'+pr[2]+'.webp',h:'supplier.html?id='+s.id,cat:s.cat,cta:'Get the offer'}});
  if(scope==='studios')return D.length?D:P;if(scope==='designers')return P;
  if(scope&&scope.indexOf('cat:')===0){const c=scope.slice(4);const a=S.filter(s=>s.cat===c);return a.concat(S.filter(s=>s.cat!==c).slice(0,3))}
  const out=[],Pr=P.filter(p=>p.real),L=[Pr,D,S.slice(0,5)];let i=0;while(L.some(l=>l.length)){const l=L[i%3];if(l.length)out.push(l.shift());i++}return out;
 }
 function card(x,i){
  const th=THEMES[i%THEMES.length];
  const logo=x.lg?`style="background-image:url(${esc(x.lg)});background-color:#fff"`:x.ph?(x.face?`style="background-image:url(${esc(x.ph)});background-size:${esc(x.face.size)} auto;background-position:${esc(x.face.pos)};background-repeat:no-repeat"`:`style="background-image:url(${esc(x.ph)});background-position:${esc(x.pos||'center')}"`):`style="background-color:${esc(th[2])};color:${esc(th[1])}"`;
  const art=x.img?`<span class="sp-ph" style="background-image:url(${esc(x.img)})"></span>`:x.art?`<span class="sp-art"><i></i><img src="${esc(x.art)}" alt="" loading="lazy" draggable="false"></span>`:'';
  return `<a class="sp-c" href="${esc(x.h)}"${x.ext?' target="_blank" rel="noopener"':''} style="--a:${th[0]};--b:${th[1]};--c:${th[2]}" draggable="false">
   ${art}<span class="sp-sh"></span>
   <span class="sp-bd">
    ${x.real?'':'<span class="sp-tg">Demo</span>'}
    <span class="sp-hd"><span class="sp-lg" ${logo}>${x.lg||x.ph?'':esc(x.n[0])}</span><span class="sp-nm"><b>${esc(x.n)}</b><small>${esc(x.k)}${x.loc?' · '+esc(x.loc):''}</small></span></span>
    <span class="sp-h1">${esc(x.h1)}</span>
    <span class="sp-tx">${esc(x.t)}</span>
    <span class="sp-ft"><span class="sp-cta">${esc(x.cta)} →</span>${x.from?`<span class="sp-pr">From<b>${fmt(x.from)}</b></span>`:''}</span>
   </span></a>`;
 }
 const ad=`<a class="sp-c sp-ad" href="pricing.html#ads"><span class="sp-bd"><span class="sp-lb2">Your business here</span><b>Advertise on Decora</b><span class="sp-tx">Put your studio in front of homeowners planning kitchens, villas and fit-outs.</span><span class="sp-go">See ad options →</span></span></a>`;
 function run(){document.querySelectorAll('[data-spx]').forEach(box=>{
  const L=items(box.dataset.spx);if(!L.length){box.remove();return}
  const set=L.map(card).join('')+ad;
  box.innerHTML=`<div class="sp-in"><div class="sp-top"><span class="sp-lb">Sponsored</span><a class="sp-why" href="help.html?a=sponsored">Why am I seeing this?</a></div><div class="sp-vw"><div class="sp-tr">${set}${set}</div></div></div>`;
  const vw=box.querySelector('.sp-vw'),tr=box.querySelector('.sp-tr');
  const reduce=window.matchMedia&&matchMedia('(prefers-reduced-motion: reduce)').matches;
  let x=0,last=0,hold=false,drag=false,sx=0,sx0=0;
  const half=()=>tr.scrollWidth/2;
  const step=t=>{if(!tr.isConnected)return;const dt=last?Math.min(60,t-last):16;last=t;if(!hold&&!drag&&!reduce){x-=dt*0.045;}const h=half();if(h){x=((x%h)+h)%h}tr.style.transform=`translate3d(${-x}px,0,0)`;requestAnimationFrame(step)};
  requestAnimationFrame(step);
  vw.addEventListener('mouseenter',()=>hold=true);vw.addEventListener('mouseleave',()=>hold=false);
  vw.addEventListener('pointerdown',e=>{drag=true;sx=e.clientX;sx0=x;vw.classList.add('sp-dg')});
  window.addEventListener('pointermove',e=>{if(drag)x=sx0-(e.clientX-sx)});
  window.addEventListener('pointerup',e=>{if(!drag)return;drag=false;vw.classList.remove('sp-dg');if(Math.abs(e.clientX-sx)>6){const stop=ev=>{ev.preventDefault();ev.stopPropagation()};vw.addEventListener('click',stop,{capture:true,once:true})}});
  vw.addEventListener('touchstart',()=>{hold=true},{passive:true});vw.addEventListener('touchend',()=>{setTimeout(()=>hold=false,2500)},{passive:true});
 })}
 run();if(window.DecoraPlace)DecoraPlace.onRegion(run);
})();
