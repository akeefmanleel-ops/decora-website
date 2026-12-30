/* Decora Pro: private project folders for designers (site photos, mood boards, 3D views, drawings, quotes).
   Loaded before pro.js, which calls PROJECTS.mount() with its own helpers. */
window.PROJECTS={mount(X){
const {D,S,V,ACT,NAV,TITLES,go,openQuote,desk,rerender}=X,{esc,uid,ago,aed,$,daysFrom}=D;
Object.assign(D.ICON,{
 folder:'<path d="M3 6.5A1.5 1.5 0 0 1 4.5 5H9l2 2.5h8.5A1.5 1.5 0 0 1 21 9v9a1.5 1.5 0 0 1-1.5 1.5h-15A1.5 1.5 0 0 1 3 18z"/>',
 folderp:'<path d="M3 6.5A1.5 1.5 0 0 1 4.5 5H9l2 2.5h8.5A1.5 1.5 0 0 1 21 9v9a1.5 1.5 0 0 1-1.5 1.5h-15A1.5 1.5 0 0 1 3 18zM12 10.5v5M9.5 13h5"/>',
 search:'<circle cx="11" cy="11" r="6.5"/><path d="M16 16l4.5 4.5"/>',
 rows:'<path d="M4 6h16M4 12h16M4 18h16"/>',
 back:'<path d="M15 5l-7 7 7 7"/>',
 img:'<rect x="3" y="4" width="18" height="16" rx="2"/><circle cx="8.5" cy="9.5" r="1.6"/><path d="M4 18l5.5-5.5 3.5 3.5 3-3 4 4"/>',
 up:'<path d="M12 16V5M7.5 9.5L12 5l4.5 4.5M4 19h16"/>'});
NAV.splice(1,0,['projects','Projects','folder']);
TITLES.projects=['Projects',''];
const STAT=[['new','New',''],['design','In design',''],['quoted','Quote sent','w'],['approved','Approved','g'],['done','Completed','']],SN=Object.fromEntries(STAT.map(s=>[s[0],s]));
const TYPES=['Kitchen','Wardrobes','Living room','Bedroom','Bathroom','Full villa','Full apartment','Office','Retail','Restaurant','Exhibition','Other'];
const CATS=[['site','Site photos'],['mood','Mood boards'],['3d','3D views'],['draw','Drawings'],['final','Finished photos']];
const ui={f:null,open:null,cat:'site',q:'',st:'',ty:'',list:false};
try{ui.list=localStorage.getItem('decoraProjList')==='1'}catch(e){}
const fl=(u,n,cat,d)=>({id:uid(),u,n,cat,at:daysFrom(-d)});
function seed(){const a=uid(),b=uid();return{folders:[{id:a,name:'Dubai villas'},{id:b,name:'Apartments'}],items:[
 {id:uid(),name:'Dubai Hills villa kitchen',client:'Hana R.',loc:'Dubai Hills',type:'Kitchen',status:'design',folder:null,at:daysFrom(-.1),notes:'Wants an island and a tall pantry.',files:[fl('hero-1.jpg','Kitchen view 1','3d',1),fl('k1-3.jpg','Kitchen view 2','3d',1),fl('mood-1.png','Finishes board','mood',2),fl('drawing.jpg','Tall wall elevation','draw',1),fl('before.jpg','Existing kitchen','site',4)]},
 {id:uid(),name:'Downtown apartment',client:'Priya M.',loc:'Downtown Dubai',type:'Full apartment',status:'design',folder:null,at:daysFrom(-1),notes:'',files:[fl('req-apartment.jpg','Living room view','3d',1)]},
 {id:uid(),name:'Grey galley kitchen',client:'Joseph D.',loc:'Business Bay',type:'Kitchen',status:'done',folder:null,at:daysFrom(-20),notes:'',files:[fl('k2-4.jpg','Finished kitchen','final',20),fl('k2-2.jpg','Hob wall','final',20),fl('mood-2.png','Finishes board','mood',40)]},
 {id:uid(),name:'Mirdif wardrobes',client:'Mariam T.',loc:'Mirdif',type:'Wardrobes',status:'quoted',folder:null,at:daysFrom(-6),notes:'',files:[]},
 {id:uid(),name:'Sage family kitchen',client:'Sample client',loc:'Arabian Ranches',type:'Kitchen',status:'approved',folder:a,at:daysFrom(-9),notes:'',files:[fl('after.jpg','Final view','3d',9),fl('before.jpg','Old kitchen','site',30),fl('pantry.jpg','Pantry','3d',9)]},
 {id:uid(),name:'Tall appliance wall',client:'Sample client',loc:'JVC',type:'Kitchen',status:'done',folder:b,at:daysFrom(-60),notes:'',files:[fl('fridgewall.jpg','Appliance wall','final',60)]}]}}
const P=()=>{const s=S();if(!s.work)s.work=D.demo?seed():{folders:[],items:[]};return s.work};
const it=id=>P().items.find(x=>x.id===id),cover=p=>p.cover||(p.files.find(f=>f.cat==='3d')||p.files.find(f=>f.cat==='final')||p.files[0]||{}).u||'';
const pill=s=>`<span class="stt ${(SN[s]||SN.new)[2]}">${(SN[s]||SN.new)[1]}</span>`,nf=n=>`${n} file${n===1?'':'s'}`,np=n=>`${n} project${n===1?'':'s'}`;
const bg=u=>u?`style="background-image:url(${esc(u)})"`:'';
const opt=(L,v)=>L.map(x=>{const [k,n]=Array.isArray(x)?x:[x,x];return `<option value="${esc(k)}" ${k===v?'selected':''}>${esc(n)}</option>`}).join('');
function found(){const q=ui.q.trim().toLowerCase(),filt=q||ui.st||ui.ty;return P().items.filter(p=>(filt&&!ui.f||(p.folder||null)===ui.f)&&(!ui.st||p.status===ui.st)&&(!ui.ty||p.type===ui.ty)&&(!q||[p.name,p.client,p.loc,p.type].join(' ').toLowerCase().includes(q))).sort((a,b)=>new Date(b.at)-new Date(a.at))}
const card=p=>`<article class="wk"><button type="button" class="wk-o" data-act="pjopen" data-id="${p.id}" aria-label="Open ${esc(p.name)}"><span class="wk-i${cover(p)?'':' no'}" ${bg(cover(p))}>${cover(p)?'':D.ic('img')}</span></button><div class="wk-b"><div class="wk-t"><b>${esc(p.name)}</b><small>${esc([p.client,p.loc].filter(Boolean).join(', ')||p.type)}</small></div><button type="button" class="wk-m" data-act="pjmenu" data-id="${p.id}" aria-label="Options for ${esc(p.name)}">${D.ic('more')}</button></div><div class="wk-f">${pill(p.status)}<span>${nf(p.files.length)}</span></div></article>`;
const rowp=p=>`<div class="wkr"><button type="button" class="wkr-o" data-act="pjopen" data-id="${p.id}"><span class="wkr-i${cover(p)?'':' no'}" ${bg(cover(p))}>${cover(p)?'':D.ic('img')}</span><span class="wkr-n"><b>${esc(p.name)}</b><small>${esc([p.client,p.loc].filter(Boolean).join(', '))}</small></span></button><span class="hm">${esc(p.type)}</span><span>${pill(p.status)}</span><span class="hm">${nf(p.files.length)}</span><span class="hm">${ago(p.at)}</span><button type="button" class="wk-m" data-act="pjmenu" data-id="${p.id}" aria-label="Options for ${esc(p.name)}">${D.ic('more')}</button></div>`;
function body(){const L=found(),w=P(),filt=ui.q||ui.st||ui.ty,F=!ui.f&&!filt?w.folders:[];
 $('#wkb').innerHTML=(F.length?`<div class="wf">${F.map(f=>{const n=w.items.filter(p=>p.folder===f.id);return `<div class="wfd"><button type="button" class="wfd-o" data-act="pjfolder" data-id="${f.id}">${D.ic('folder')}<span><b>${esc(f.name)}</b><small>${np(n.length)}</small></span></button><button type="button" class="wk-m" data-act="fdmenu" data-id="${f.id}" aria-label="Options for folder ${esc(f.name)}">${D.ic('more')}</button></div>`}).join('')}</div>`:'')
 +(L.length?(ui.list?`<div class="wkl">${L.map(rowp).join('')}</div>`:`<div class="wkg">${L.map(card).join('')}</div>`):
  filt?`<div class="empty">${D.ic('search')}<b>No project matches</b>Try another word, or clear the filters.</div>`:
  `<div class="empty">${D.ic('folder')}<b>${ui.f?'This folder is empty':F.length?'All your projects are in folders':'Start your first project'}</b>${ui.f?'Create a project here, or move one in from its menu.':'Keep the site photos, mood boards, 3D views and drawings of each client together.'}<br><button type="button" class="btn" style="margin-top:16px" data-act="pjnew">${D.ic('plus')}New project</button></div>`);
 const c=$('#wkc');if(c)c.textContent=np(L.length)}
V.projects=()=>{const w=P();if(ui.open&&it(ui.open))return detail(it(ui.open));ui.open=null;const f=ui.f&&w.folders.find(x=>x.id===ui.f);if(!f)ui.f=null;
 $('#view').innerHTML=`<div class="wkh">${f?`<div class="crumb"><button type="button" data-act="pjroot">${D.ic('back')}All projects</button><h2>${esc(f.name)}</h2></div>`:`<p>These files are for your work. They do not appear on your public page.</p>`}<div class="wkh-a">${f?'':`<button type="button" class="btn o" data-act="fdnew">${D.ic('folderp')}New folder</button>`}<button type="button" class="btn" data-act="pjnew">${D.ic('plus')}New project</button></div></div>
 <div class="wkp"><div class="wkt"><select id="wst" aria-label="Status">${opt([['','All projects'],...STAT],ui.st)}</select><select id="wty" aria-label="Type">${opt([['','All types'],...TYPES],ui.ty)}</select><span id="wkc" class="wkc" aria-live="polite"></span><label class="wks">${D.ic('search')}<input id="wq" type="search" placeholder="Search name, client or area" aria-label="Search projects" value="${esc(ui.q)}"></label><div class="wkv" role="group" aria-label="View"><button type="button" data-act="wkview" data-id="list" aria-pressed="${ui.list}" aria-label="List view">${D.ic('rows')}</button><button type="button" data-act="wkview" data-id="grid" aria-pressed="${!ui.list}" aria-label="Grid view">${D.ic('grid')}</button></div></div><div id="wkb"></div></div>`;
 $('#wq').oninput=e=>{ui.q=e.target.value;body()};$('#wst').onchange=e=>{ui.st=e.target.value;body()};$('#wty').onchange=e=>{ui.ty=e.target.value;body()};body()};
/* one project */
function detail(p){const C=CATS.find(c=>c[0]===ui.cat)||CATS[0],F=p.files.filter(f=>f.cat===C[0]),Q=S().quotes.filter(q=>q.workId===p.id),I=(S().invoices||[]).filter(i=>i.workId===p.id),fo=P().folders.find(f=>f.id===p.folder);
 $('#view').innerHTML=`<div class="wkh"><div class="crumb"><button type="button" data-act="pjback">${D.ic('back')}${esc(fo?fo.name:'All projects')}</button><h2>${esc(p.name)}</h2><div class="crm">${pill(p.status)}<span>${esc([p.client,p.loc,p.type].filter(Boolean).join(', '))}</span></div></div><div class="wkh-a"><button type="button" class="btn o" data-act="pjedit" data-id="${p.id}">Edit details</button><button type="button" class="btn" data-act="pjquote" data-id="${p.id}">${D.ic('doc')}Create quote</button></div></div>
 <div class="wkd"><div class="wkp"><div class="tabs" role="tablist">${CATS.map(c=>`<button type="button" role="tab" aria-selected="${c===C}" class="${c===C?'on':''}" data-act="pjcat" data-id="${c[0]}">${c[1]}<span class="c">${p.files.filter(f=>f.cat===c[0]).length}</span></button>`).join('')}</div>
 <div class="wfl">${F.map(f=>`<figure><button type="button" class="wfl-i" ${bg(f.u)} data-act="flopen" data-id="${f.id}" aria-label="Open ${esc(f.n)}"></button><figcaption><span title="${esc(f.n)}">${esc(f.n)}</span><button type="button" class="wk-m" data-act="flmenu" data-id="${f.id}" aria-label="Options for ${esc(f.n)}">${D.ic('more')}</button></figcaption></figure>`).join('')}<label class="wfl-a">${D.ic('up')}<b>Add ${C[1].toLowerCase()}</b><small>JPG, PNG or WebP</small><input type="file" id="wup" accept="image/jpeg,image/png,image/webp" multiple></label></div></div>
 <aside><div class="card"><h3>Quotes and invoices</h3>${Q.length||I.length?`<div class="list">${Q.map(q=>`<div data-act="openq" data-id="${q.id}" style="cursor:pointer"><div><b>${esc(q.no)}</b><small>${desk.qMoney(q)}</small></div><span class="end">${desk.pill(q)}</span></div>`).join('')}${I.map(i=>`<div data-r="invoice/${i.id}" style="cursor:pointer"><div><b>${esc(i.no||'Draft invoice')}</b><small>${desk.qMoney(i)}</small></div><span class="end">${desk.ipill(i)}</span></div>`).join('')}</div>`:'<p class="hs" style="margin:6px 0 0">No quotation yet. Create one and it stays with this project.</p>'}</div>
 <div class="card"><h3>Notes</h3><textarea id="wno" class="wno" placeholder="Client wishes, sizes, things to remember" aria-label="Notes">${esc(p.notes)}</textarea></div></aside></div>`;
 $('#wno').onchange=e=>{p.notes=e.target.value;D.save('Notes saved')};
 $('#wup').onchange=async e=>{const fs=[...e.target.files],cat=C[0];let n=0;for(const f of fs){D.toast(`Uploading ${++n} of ${fs.length}…`);const u=await D.upload(f);if(!u)break;p.files.push({id:uid(),u,n:f.name.replace(/\.[^.]+$/,'').slice(0,60)||'Photo',cat,at:new Date().toISOString()});p.at=new Date().toISOString();D.save()}
  if(ui.open===p.id)detail(p)}}
/* sheets */
const list=(t,L)=>D.sheet(t,`<div class="mnu">${L.map(([n,a,id,bad])=>`<button type="button" data-act="${a}" data-id="${id}"${bad?' class="bad"':''}>${n}</button>`).join('')}</div>`);
function psheet(p,isNew,then){const sh=D.sheet(isNew?'New project':'Project details',`<div class="f"><div class="fl"><label for="wn">Project name</label><input id="wn" value="${esc(p.name)}" placeholder="e.g. Dubai Hills villa kitchen" maxlength="80"></div>
 <div class="f f2"><div class="fl"><label for="wc">Client name</label><input id="wc" value="${esc(p.client)}" maxlength="60"></div><div class="fl"><label for="wl">Area or city</label><input id="wl" value="${esc(p.loc)}" placeholder="e.g. Dubai Hills" maxlength="60"></div></div>
 <div class="f f3"><div class="fl"><label for="wt">Type</label><select id="wt">${opt(TYPES,p.type)}</select></div><div class="fl"><label for="ws">Status</label><select id="ws">${opt(STAT,p.status)}</select></div><div class="fl"><label for="wf">Folder</label><select id="wf">${opt([['','No folder'],...P().folders.map(f=>[f.id,f.name])],p.folder||'')}</select></div></div></div>`,`<button type="button" class="btn" id="wsv">${isNew?'Create project':'Save'}</button>`);
 const g=k=>sh.querySelector(k).value.trim();sh.querySelector('#wn').focus();
 sh.querySelector('#wsv').onclick=()=>{if(!g('#wn'))return D.toast('Add a project name');Object.assign(p,{name:g('#wn'),client:g('#wc'),loc:g('#wl'),type:g('#wt'),status:g('#ws'),folder:g('#wf')||null,at:new Date().toISOString()});if(isNew){P().items.unshift(p);ui.open=p.id;ui.cat='site'}D.save(isNew?'Project created':'Saved');D.close();if(then)then(p);isNew?go('projects/'+p.id):rerender()}}
function name(t,v,b,cb){const sh=D.sheet(t,`<div class="fl"><label for="nm">Name</label><input id="nm" value="${esc(v)}" maxlength="60"></div>`,`<button type="button" class="btn" id="nms">${b}</button>`),i=sh.querySelector('#nm');i.focus();i.select();const go=()=>{const x=i.value.trim();if(!x)return D.toast('Type a name');cb(x);D.save('Saved');D.close();rerender()};sh.querySelector('#nms').onclick=go;i.onkeydown=e=>{if(e.key==='Enter')go()}}
const cur=()=>it(ui.open),file=id=>cur().files.find(f=>f.id===id);
Object.assign(ACT,{
 pjopen(id){const p=it(id);ui.open=id;ui.cat=(CATS.find(c=>p.files.some(f=>f.cat===c[0]))||CATS[0])[0];go('projects/'+id)},
 pjback(){ui.open=null;go('projects')},pjroot(){ui.f=null;rerender()},pjfolder(id){ui.f=id;rerender()},pjcat(id){ui.cat=id;rerender()},
 wkview(id){ui.list=id==='list';try{localStorage.setItem('decoraProjList',ui.list?'1':'0')}catch(e){}rerender()},
 pjnew(){psheet({id:uid(),name:'',client:'',loc:'',type:'Kitchen',status:'new',folder:ui.f,notes:'',files:[],at:''},true)},
 pjedit(id){psheet(it(id),false)},
 pjmenu(id){const p=it(id);list(p.name,[['Open','pjgo',id],['Edit details','pjedit',id],['Move to a folder','pjmove',id],['Create quote','pjquote',id],['Delete project','pjdel',id,1]])},
 pjgo(id){D.close();ACT.pjopen(id)},
 pjmove(id){const F=P().folders;if(!F.length){D.toast('Create a folder first');return}const sh=list('Move to',[['No folder','pjmv',''],...F.map(f=>[esc(f.name),'pjmv',f.id])]);sh.dataset.p=id;ui.mv=id},
 pjmv(id){it(ui.mv).folder=id||null;D.save('Moved');D.close();rerender()},
 pjdel(id){const p=it(id);if(!confirm(`Delete "${p.name}" and its ${nf(p.files.length)}? This cannot be undone.`))return;P().items=P().items.filter(x=>x!==p);S().quotes.forEach(q=>{if(q.workId===id)delete q.workId});if(ui.open===id)ui.open=null;D.save('Project deleted');D.close();rerender()},
 pjquote(id){const p=it(id);openQuote(null,{client:p.client,project:[p.name,p.loc].filter(Boolean).join(' · '),workId:id})},
 fdnew(){name('New folder','','Create folder',n=>P().folders.push({id:uid(),name:n}))},
 fdmenu(id){const f=P().folders.find(x=>x.id===id);list(f.name,[['Rename','fdren',id],['Delete folder','fddel',id,1]])},
 fdren(id){const f=P().folders.find(x=>x.id===id);name('Rename folder',f.name,'Save',n=>f.name=n)},
 fddel(id){if(!confirm('Delete this folder? The projects inside are kept.'))return;P().items.forEach(p=>{if(p.folder===id)p.folder=null});P().folders=P().folders.filter(f=>f.id!==id);D.save('Folder deleted');D.close();rerender()},
 flopen(id){const f=file(id);D.sheet(f.n,`<img src="${esc(f.u)}" alt="${esc(f.n)}" style="width:100%;max-height:72vh;object-fit:contain;border-radius:10px;background:#F1F1F0">`,'',true)},
 flmenu(id){const f=file(id);list(f.n,[['Open','flopen',id],['Rename','flren',id],['Use as project cover','flcov',id],...CATS.filter(c=>c[0]!==f.cat).map(c=>['Move to '+c[1].toLowerCase(),'flmv',id+'|'+c[0]]),['Delete file','fldel',id,1]])},
 flren(id){const f=file(id);name('Rename file',f.n,'Save',n=>f.n=n)},
 flcov(id){cur().cover=file(id).u;D.save('Cover changed');D.close();rerender()},
 flmv(k){const [id,c]=k.split('|');file(id).cat=c;D.save('Moved');D.close();rerender()},
 fldel(id){const p=cur(),f=file(id);if(!confirm(`Delete "${f.n}"?`))return;p.files=p.files.filter(x=>x!==f);if(p.cover===f.u)delete p.cover;D.save('File deleted');D.close();rerender()}});
P();return{create(o,then){psheet({id:uid(),name:'',client:'',loc:'',type:'Kitchen',status:'new',folder:null,notes:'',files:[],at:'',...o},true,then)},open(id){ui.open=id||null;if(id&&it(id)){const p=it(id);ui.cat=(CATS.find(c=>p.files.some(f=>f.cat===c[0]))||CATS[0])[0]}else this.reset()},reset(){ui.open=null;ui.f=null;ui.q='';ui.st='';ui.ty=''}}
}};
