/* Thin sponsored strip: rotates paid (Premium) placements. Usage: <div class="spx" data-spx="studios|designers|cat:lighting|all"></div> */
(function(){
 function esc(s){return String(s).replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]))}
 function items(scope){
  const D=(window.DIRECTORY||[]).filter(d=>d.tier==='Premium').map(d=>({n:d.name,t:(d.head||d.type),r:d.rating,lg:d.logo,c:d.color,h:d.href||'studio.html?studio=sample'}));
  const P=(window.PROS||[]).filter(p=>p.tier==='Premium'||p.top).slice(0,3).map(p=>({n:p.name,t:p.role+' · '+p.title,r:p.rating,ph:p.photo,h:'freelancer.html?p='+p.id}));
  const S=(window.SUPPLIERS||[]).filter(s=>s.sp).map(s=>({n:s.name,t:s.head,r:s.rating,c:s.color,h:'supplier.html?id='+s.id,cat:s.cat}));
  if(scope==='studios')return D;if(scope==='designers')return P;
  if(scope&&scope.indexOf('cat:')===0){const c=scope.slice(4);const a=S.filter(s=>s.cat===c);return a.concat(S.filter(s=>s.cat!==c).slice(0,2))}
  return D.concat(P.slice(0,2),S.slice(0,4));
 }
 document.querySelectorAll('[data-spx]').forEach(box=>{
  const L=items(box.dataset.spx);if(!L.length){box.remove();return}
  box.innerHTML='<div class="in"><span class="lb">Sponsored</span><div class="vw">'+L.map(x=>`<a class="it" href="${x.h}"><span class="lg" style="${x.lg?`background-image:url(${x.lg});background-color:#fff`:x.ph?`background-image:url(${x.ph})`:`background-color:${x.c||'#5C1A2E'}`}">${x.lg||x.ph?'':esc(x.n[0])}</span><span class="nm">${esc(x.n)}</span><span class="tx">${esc(x.t)}</span>${x.r?`<span class="st">★ ${x.r.toFixed(1)}</span>`:''}<span class="go">View →</span></a>`).join('')+'</div><a class="ad" href="help.html?a=sponsored">Why am I seeing this?</a></div>';
  const its=[...box.querySelectorAll('.it')];let i=0;its[0].classList.add('on');
  if(its.length>1)setInterval(()=>{if(box.matches(':hover'))return;its[i].classList.remove('on');its[i].classList.add('out');const p=its[i];setTimeout(()=>p.classList.remove('out'),700);i=(i+1)%its.length;its[i].classList.add('on')},4200);
 });
})();
