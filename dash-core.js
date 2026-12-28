/* Decora dashboards: shared engine (data, saving, demo mode, uploads, UI helpers). */
(function(){
const $=s=>document.querySelector(s),$$=s=>[...document.querySelectorAll(s)];
const esc=s=>String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const aed=n=>'AED '+Math.round(+n||0).toLocaleString('en-US');
const kfmt=n=>{n=+n||0;return n>=1e6?(n/1e6).toFixed(n>=1e7?0:1)+'M':n>=1e3?(n/1e3).toFixed(n>=1e4?0:1)+'k':String(Math.round(n))};
const uid=()=>Math.random().toString(36).slice(2,10);
const ago=iso=>{const s=(Date.now()-new Date(iso))/1000;if(s<60)return 'just now';if(s<3600)return Math.floor(s/60)+' min ago';if(s<86400)return Math.floor(s/3600)+' h ago';const d=Math.floor(s/86400);return d===1?'yesterday':d<30?d+' days ago':new Date(iso).toLocaleDateString('en-GB',{day:'numeric',month:'short'})};
const fdate=iso=>iso?new Date(iso).toLocaleDateString('en-GB',{day:'numeric',month:'short',year:'numeric'}):'';
const daysFrom=(n)=>new Date(Date.now()+n*86400000).toISOString();
const get=k=>{try{return JSON.parse(localStorage.getItem(k)||'null')}catch(e){return null}};
const put=(k,v)=>{try{localStorage.setItem(k,JSON.stringify(v));return true}catch(e){return false}};

const D={esc,aed,kfmt,uid,ago,fdate,daysFrom,$,$$,
 key:null,state:null,demo:false,user:null,plan:'listed',saving:null,
 /* ---------- API ---------- */
 async api(body){const t=get('decoraToken');
  try{const r=await fetch('/api/auth',{method:'POST',headers:Object.assign({'content-type':'application/json'},t?{authorization:'Bearer '+t}:{}),body:JSON.stringify(body)});
   const j=await r.json().catch(()=>({error:'Server problem'}));if(j.error==='signed_out'){try{localStorage.removeItem('decoraToken');localStorage.removeItem('decoraUser')}catch(e){}}return j}
  catch(e){return {error:'offline'}}},
 /* ---------- load: real account or demo ---------- */
 async init(key,seed){this.key=key;const q=new URLSearchParams(location.search);this.user=get('decoraUser');
  const wantDemo=q.has('demo')||!get('decoraToken');
  if(wantDemo){this.demo=true;this.plan=q.get('plan')||get('decoraDemoPlan')||(key==='pro'?'pro':'listed');
   this.state=get('decoraDemo_'+key)||seed(true);this.saveLocal();return this.state}
  const cache=get('decoraCache_'+key);
  const j=await this.api({action:'get-data'});
  if(j.error==='signed_out'){location.href='signin.html?next='+encodeURIComponent(location.pathname.slice(1));return null}
  if(j.error){this.state=cache||seed(false);this.offline=true;this.toast('Offline: changes are kept on this device for now')}
  else{this.state=(j.data&&j.data[key])||cache||seed(false);this.plan=j.plan||'listed'}
  if(this.user&&this.user.plan)this.plan=this.user.plan;
  return this.state},
 saveLocal(){put(this.demo?'decoraDemo_'+this.key:'decoraCache_'+this.key,this.state)},
 save(msg){this.saveLocal();if(msg)this.toast(msg);if(this.demo)return;
  clearTimeout(this.saving);this.saving=setTimeout(async()=>{const j=await this.api({action:'set-data',key:this.key,value:this.state});
   if(j.error){this.toast(j.error==='offline'?'Saved on this device. Will sync when online.':j.error)}},700)},
 /* ---------- plans ---------- */
 PLANS:{listed:{n:'Free Listing',r:0},pro:{n:'Pro',r:1},premium:{n:'Premium',r:2}},
 can(min){return (this.PLANS[this.plan]||{r:0}).r>=(this.PLANS[min]||{r:0}).r},
 lock(el,min,title,text){if(this.can(min))return;el.classList.add('lockc');const d=document.createElement('div');d.className='lk';
  d.innerHTML=`<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><rect x="5" y="11" width="14" height="10" rx="2"/><path d="M8 11V8a4 4 0 0 1 8 0v3"/></svg><b>${esc(title)}</b><p>${esc(text)}</p><a class="btn" href="pricing.html">Upgrade to ${this.PLANS[min].n}</a>`;el.appendChild(d)},
 /* ---------- photos ---------- */
 resize(file,max=1600,q=.84){return new Promise((res,rej)=>{if(!/^image\//.test(file.type))return rej('Please choose a photo');const img=new Image(),u=URL.createObjectURL(file);
  img.onload=()=>{let w=img.width,h=img.height;const s=Math.min(1,max/Math.max(w,h));w=Math.round(w*s);h=Math.round(h*s);const c=document.createElement('canvas');c.width=w;c.height=h;c.getContext('2d').drawImage(img,0,0,w,h);URL.revokeObjectURL(u);res(c.toDataURL('image/jpeg',q))};
  img.onerror=()=>rej('Could not read that photo');img.src=u})},
 async upload(file){try{if(this.demo){return await this.resize(file,900,.7)}
  const data=await this.resize(file);const j=await this.api({action:'upload',image:data});if(j.error)throw j.error==='offline'?'You are offline':j.error;return j.url}
  catch(e){this.toast(typeof e==='string'?e:'Upload failed');return null}},
 /* ---------- UI ---------- */
 toast(m){let t=$('#toast');if(!t){t=document.createElement('div');t.id='toast';t.className='toast';document.body.appendChild(t)}t.textContent=m;t.classList.add('on');clearTimeout(t._h);t._h=setTimeout(()=>t.classList.remove('on'),2600)},
 sheet(title,body,foot,wide){let o=$('#ov');if(!o){o=document.createElement('div');o.id='ov';o.className='ov';document.body.appendChild(o);o.addEventListener('click',e=>{if(e.target===o)this.close()})}
  o.innerHTML=`<div class="sh${wide?' wide':''}" role="dialog" aria-modal="true"><div class="hd"><b>${esc(title)}</b><button class="x" type="button" aria-label="Close">✕</button></div><div class="bd">${body}</div>${foot?`<div class="ft">${foot}</div>`:''}</div>`;
  o.querySelector('.x').onclick=()=>this.close();o.classList.add('on');document.body.style.overflow='hidden';return o.querySelector('.sh')},
 close(){const o=$('#ov');if(o){o.classList.remove('on');o.innerHTML=''}document.body.style.overflow=''},
 spark(vals,col='#5C1A2E'){const mx=Math.max(...vals,1),mn=Math.min(...vals,0),w=90,h=34;const p=vals.map((v,i)=>`${(i/(vals.length-1))*w},${h-((v-mn)/(mx-mn||1))*(h-4)-2}`).join(' ');
  return `<svg class="sp" viewBox="0 0 ${w} ${h}"><polyline points="${p}" fill="none" stroke="${col}" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/></svg>`},
 line(series,labels,h=220){const W=700,H=h,pl=34,pb=26,pt=10,mx=Math.max(1,...series.flatMap(s=>s.v));const nice=Math.ceil(mx/4/5)*5*4||4;
  const X=i=>pl+(i/(labels.length-1))*(W-pl-10),Y=v=>pt+(1-v/nice)*(H-pt-pb);let g='';
  for(let k=0;k<=4;k++){const y=Y(nice*k/4);g+=`<line x1="${pl}" x2="${W-10}" y1="${y}" y2="${y}" stroke="#EFEDEA"/><text x="${pl-8}" y="${y+4}" text-anchor="end">${kfmt(nice*k/4)}</text>`}
  labels.forEach((l,i)=>{if(i%Math.ceil(labels.length/7)===0||i===labels.length-1)g+=`<text x="${X(i)}" y="${H-6}" text-anchor="middle">${esc(l)}</text>`});
  series.forEach(s=>{const pts=s.v.map((v,i)=>`${X(i)},${Y(v)}`).join(' ');if(s.fill)g+=`<polygon points="${X(0)},${Y(0)} ${pts} ${X(s.v.length-1)},${Y(0)}" fill="${s.c}" opacity=".08"/>`;g+=`<polyline points="${pts}" fill="none" stroke="${s.c}" stroke-width="2.5" stroke-linejoin="round" stroke-linecap="round"/>`});
  return `<svg class="chart" viewBox="0 0 ${W} ${H}" preserveAspectRatio="none">${g}</svg>`},
 wa(phone,text){const n=String(phone||'').replace(/\D/g,'');return `https://wa.me/${n}?text=${encodeURIComponent(text||'')}`},
 initials(n){return String(n||'?').trim().split(/\s+/).map(x=>x[0]).slice(0,2).join('').toUpperCase()},
 ICON:{
  home:'<path d="M3 11l9-7 9 7v9a1 1 0 0 1-1 1h-5v-6h-6v6H4a1 1 0 0 1-1-1z"/>',
  inbox:'<path d="M3 13l3-8h12l3 8v6a1 1 0 0 1-1 1H4a1 1 0 0 1-1-1z"/><path d="M3 13h5l1 3h6l1-3h5"/>',
  pipe:'<rect x="3" y="4" width="5" height="16" rx="1.5"/><rect x="10" y="4" width="5" height="11" rx="1.5"/><rect x="17" y="4" width="4" height="7" rx="1.5"/>',
  doc:'<path d="M7 3h7l5 5v13H7z"/><path d="M14 3v5h5M10 13h6M10 17h6"/>',
  store:'<path d="M4 9l2-5h12l2 5M4 9h16v11H4zM9 20v-6h6v6"/>',
  grid:'<rect x="3" y="3" width="8" height="8" rx="2"/><rect x="13" y="3" width="8" height="8" rx="2"/><rect x="3" y="13" width="8" height="8" rx="2"/><rect x="13" y="13" width="8" height="8" rx="2"/>',
  star:'<path d="M12 3l2.7 5.6 6.1.9-4.4 4.3 1 6.1L12 17l-5.4 2.9 1-6.1L3.2 9.5l6.1-.9z"/>',
  chart:'<path d="M4 20V10M10 20V4M16 20v-7M22 20H2"/>',
  card:'<rect x="3" y="5" width="18" height="14" rx="2"/><path d="M3 10h18"/>',
  gear:'<circle cx="12" cy="12" r="3"/><path d="M19.4 15a1.7 1.7 0 0 0 .3 1.8l.1.1a2 2 0 1 1-2.8 2.8l-.1-.1a1.7 1.7 0 0 0-1.8-.3 1.7 1.7 0 0 0-1 1.5V21a2 2 0 1 1-4 0v-.1a1.7 1.7 0 0 0-1.1-1.5 1.7 1.7 0 0 0-1.8.3l-.1.1a2 2 0 1 1-2.8-2.8l.1-.1a1.7 1.7 0 0 0 .3-1.8 1.7 1.7 0 0 0-1.5-1H3a2 2 0 1 1 0-4h.1a1.7 1.7 0 0 0 1.5-1.1 1.7 1.7 0 0 0-.3-1.8l-.1-.1a2 2 0 1 1 2.8-2.8l.1.1a1.7 1.7 0 0 0 1.8.3H9a1.7 1.7 0 0 0 1-1.5V3a2 2 0 1 1 4 0v.1a1.7 1.7 0 0 0 1 1.5 1.7 1.7 0 0 0 1.8-.3l.1-.1a2 2 0 1 1 2.8 2.8l-.1.1a1.7 1.7 0 0 0-.3 1.8V9a1.7 1.7 0 0 0 1.5 1H21a2 2 0 1 1 0 4h-.1a1.7 1.7 0 0 0-1.5 1z"/>',
  more:'<circle cx="5" cy="12" r="1.6"/><circle cx="12" cy="12" r="1.6"/><circle cx="19" cy="12" r="1.6"/>',
  heart:'<path d="M12 21s-8-5.2-8-11a4.5 4.5 0 0 1 8-2.8A4.5 4.5 0 0 1 20 10c0 5.8-8 11-8 11z"/>',
  brief:'<rect x="3" y="7" width="18" height="13" rx="2"/><path d="M8 7V5a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2"/>',
  user:'<circle cx="12" cy="8" r="4"/><path d="M4 21c1.5-4 4.5-6 8-6s6.5 2 8 6"/>',
  bell:'<path d="M18 8a6 6 0 0 0-12 0c0 7-3 9-3 9h18s-3-2-3-9M13.7 21a2 2 0 0 1-3.4 0"/>',
  plus:'<path d="M12 5v14M5 12h14"/>',
  eye:'<path d="M2 12s3.5-7 10-7 10 7 10 7-3.5 7-10 7S2 12 2 12z"/><circle cx="12" cy="12" r="3"/>',
  kit:'<rect x="3" y="10" width="18" height="10" rx="1"/><path d="M3 14h18M8 10V4h8v6"/>',
  out:'<path d="M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4M16 17l5-5-5-5M21 12H9"/>'},
 ic(n,cls=''){return `<svg class="${cls}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round">${this.ICON[n]||''}</svg>`},
 signout(){try{['decoraToken','decoraUser'].forEach(k=>localStorage.removeItem(k))}catch(e){}location.href='index.html'}
};
window.DD=D;
})();
