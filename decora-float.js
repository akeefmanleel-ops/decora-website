/* Decora floating buttons: Instagram + WhatsApp stacked above Amwi, on every page.
   On pages without the kitchen designer's own Amwi (#fab), this adds a general Amwi chat. */
(function(){
  var HAND='<svg class="amhand" viewBox="0 0 64 64" aria-hidden="true"><g fill="#EBB896" stroke="#9a5a44" stroke-width="2.2" stroke-linejoin="round"><rect x="15" y="10" width="8.5" height="28" rx="4.25" transform="rotate(-12 19 24)"/><rect x="24" y="5" width="8.5" height="32" rx="4.25" transform="rotate(-4 28 21)"/><rect x="33" y="6" width="8.5" height="31" rx="4.25" transform="rotate(5 37 21)"/><rect x="41" y="12" width="8" height="26" rx="4" transform="rotate(14 45 25)"/><path d="M14 34c-1-6 4-8 7-6l3 4c2-1 22-2 25 0 3 6 1 17-6 22-6 4-16 4-22-1-4-3-6-10-7-19z"/><path d="M14 36c-5-3-9 0-7 5 2 4 7 8 10 12" /></g></svg>';
  var IG='https://www.instagram.com/decorastudio_co/';
  var WA='https://wa.me/971502933886?text='+encodeURIComponent("Hi Decora, I'd like to know more.");
  var css=''+
  '.dfl-stack{position:fixed;left:20px;bottom:22px;z-index:46;display:flex;flex-direction:column;gap:10px;transition:opacity .2s}'+
  '.dfl-stack a{width:40px;height:40px;border-radius:50%;display:grid;place-items:center;background:#5C1A2E;box-shadow:0 6px 16px rgba(38,40,46,.25);transition:transform .15s,background .15s}'+
  '.dfl-stack a:hover{transform:translateY(-2px);background:#2B1B20}.dfl-stack svg{width:20px;height:20px;fill:#EFEBE2}'+
  
  '.dfl-fab{position:fixed;right:20px;bottom:22px;z-index:45;display:flex;align-items:center;gap:10px;background:none;border:0;padding:0;cursor:pointer;font-family:inherit}'+
  '.dfl-hi{background:#fff;color:#2B1B20;border-radius:22px;padding:10px 16px;font-size:14px;font-weight:600;box-shadow:0 8px 24px rgba(0,0,0,.14);white-space:nowrap}'+
  '.dfl-hi b{font-family:Sacramento,cursive;font-weight:400;font-size:1.7em;color:#5C1A2E;line-height:.6;vertical-align:-.08em}'+
  '.dfl-av{width:64px;height:64px;border-radius:50%;background:#fff url(amwal-ai.webp) center/cover;box-shadow:0 8px 24px rgba(92,26,46,.3);border:3px solid #fff;position:relative}'+
  '.dfl-av::after{content:"";position:absolute;right:2px;bottom:2px;width:13px;height:13px;border-radius:50%;background:#22a05a;border:2px solid #fff}'+
  '.dfl-dr{position:fixed;right:20px;bottom:20px;z-index:200;width:380px;max-width:calc(100vw - 24px);height:560px;max-height:calc(100vh - 40px);background:#fff;border-radius:18px;box-shadow:0 30px 80px rgba(0,0,0,.25);display:none;flex-direction:column;overflow:hidden;font-family:inherit}'+
  '.dfl-dr.on{display:flex}'+
  '.dfl-dh{display:flex;align-items:center;gap:12px;padding:14px 16px;background:#5C1A2E;color:#fff}'+
  '.dfl-dh span.a{width:40px;height:40px;border-radius:50%;background:#fff url(amwal-ai.webp) center/cover;flex-shrink:0}'+
  '.dfl-dh b{font-family:Sacramento,cursive;font-weight:400;font-size:28px;line-height:1;display:block}.dfl-dh small{font-size:12px;opacity:.85}'+
  '.dfl-dh button{margin-left:auto;background:rgba(255,255,255,.15);border:0;color:#fff;width:32px;height:32px;border-radius:50%;font-size:18px;cursor:pointer}'+
  '.dfl-ms{flex:1;overflow:auto;padding:16px;background:#F4F4F2;display:flex;flex-direction:column;gap:10px}'+
  '.dfl-m{max-width:85%;padding:10px 13px;border-radius:14px;font-size:14px;line-height:1.5;white-space:pre-wrap}'+
  '.dfl-m.b{background:#fff;color:#2B1B20;border-top-left-radius:4px;align-self:flex-start}.dfl-m.u{background:#5C1A2E;color:#fff;border-top-right-radius:4px;align-self:flex-end}'+
  '.dfl-m a{color:#5C1A2E;font-weight:700}.dfl-m.u a{color:#fff}'+
  '.dfl-q{display:flex;flex-wrap:wrap;gap:6px;padding:8px 12px 0;background:#F4F4F2}.dfl-q button{font:inherit;font-size:12.5px;border:1px solid #DADAD7;background:#fff;border-radius:16px;padding:6px 11px;cursor:pointer;color:#2B1B20}'+
  '.dfl-f{display:flex;gap:8px;padding:12px;border-top:1px solid #ECECEA;background:#fff}'+
  '.dfl-f input{flex:1;font:inherit;font-size:15px;border:1.5px solid #DADAD7;border-radius:22px;padding:10px 14px;outline:none}.dfl-f input:focus{border-color:#5C1A2E}'+
  '.dfl-f button{background:#5C1A2E;color:#fff;border:0;border-radius:50%;width:42px;height:42px;cursor:pointer;font-size:18px}'+
  '.dfl-stack,.amf{transition:transform .28s ease,opacity .2s}@media(max-width:820px){.amf .amhi{display:none!important}.dfl-away .dfl-stack,.dfl-away .amf{transform:translateY(170px)}}@media(prefers-reduced-motion:reduce){.dfl-stack,.amf{transition:none}}@media(max-width:640px){.dfl-stack{left:14px}.dfl-stack a[href*="instagram"]{display:none}.dfl-stack a{width:38px;height:38px}.dfl-fab{right:14px;bottom:16px}.dfl-hi{display:none}.dfl-dr{right:0;bottom:0;width:100vw;max-width:100vw;height:100%;max-height:100%;border-radius:0}}';
  var st=document.createElement('style');st.textContent=css;document.head.appendChild(st);
  var top0=function(){document.documentElement.classList.toggle('dfl-top',scrollY<500)};top0();addEventListener('scroll',top0,{passive:true});
  if(!document.querySelector('link[href*="Sacramento"]')){var l=document.createElement('link');l.rel='stylesheet';l.href='https://fonts.googleapis.com/css2?family=Sacramento&display=swap';document.head.appendChild(l)}
  var old=document.querySelector('.fwa');if(old)old.remove();
  /* phones: slide the buttons away while reading down, bring them back on scroll up */
  var ly=window.scrollY;window.addEventListener('scroll',function(){var y=window.scrollY,d=y-ly;if(Math.abs(d)<8)return;document.documentElement.classList.toggle('dfl-away',d>0&&y>80);ly=y},{passive:true});
  var stack=document.createElement('div');stack.className='dfl-stack';
  stack.innerHTML='<a class="dfl-ig" href="'+IG+'" target="_blank" rel="noopener" aria-label="Decora on Instagram"><svg viewBox="0 0 24 24"><path d="M12 7a5 5 0 1 0 0 10 5 5 0 0 0 0-10zm0 8.2a3.2 3.2 0 1 1 0-6.4 3.2 3.2 0 0 1 0 6.4zM17.3 5.5a1.2 1.2 0 1 0 0 2.4 1.2 1.2 0 0 0 0-2.4zM21.9 7.9c-.1-1.6-.4-3-1.6-4.2S17.7 2.2 16.1 2.1C14.5 2 9.5 2 7.9 2.1 6.3 2.2 4.9 2.5 3.7 3.7S2.2 6.3 2.1 7.9C2 9.5 2 14.5 2.1 16.1c.1 1.6.4 3 1.6 4.2s2.6 1.5 4.2 1.6c1.6.1 6.6.1 8.2 0 1.6-.1 3-.4 4.2-1.6s1.5-2.6 1.6-4.2c.1-1.6.1-6.6 0-8.2zM19.8 18a3.2 3.2 0 0 1-1.8 1.8c-1.3.5-4.3.4-5.7.4s-4.4.1-5.7-.4A3.2 3.2 0 0 1 4.8 18c-.5-1.3-.4-4.3-.4-5.7s-.1-4.4.4-5.7A3.2 3.2 0 0 1 6.6 4.8c1.3-.5 4.3-.4 5.7-.4s4.4-.1 5.7.4a3.2 3.2 0 0 1 1.8 1.8c.5 1.3.4 4.3.4 5.7s.1 4.4-.4 5.7z"/></svg></a>'+
    '<a class="dfl-wa" href="'+WA+'" target="_blank" rel="noopener" aria-label="Chat with Decora on WhatsApp"><svg viewBox="0 0 24 24"><path d="M12 2a10 10 0 0 0-8.6 15.1L2 22l5-1.3A10 10 0 1 0 12 2zm5.3 14.1c-.2.6-1.3 1.2-1.8 1.3-.5.1-1 .1-1.7-.1-.4-.1-.9-.3-1.5-.6-2.7-1.2-4.4-3.9-4.6-4.1-.1-.2-1.1-1.4-1.1-2.7s.7-1.9.9-2.2c.2-.3.5-.3.7-.3h.5c.2 0 .4 0 .6.5l.8 2c.1.1.1.3 0 .5l-.3.5-.4.4c-.1.1-.3.3-.1.6.2.3.7 1.2 1.5 1.9 1 .9 1.9 1.2 2.2 1.3.3.1.4.1.6-.1l.8-1c.2-.3.4-.2.6-.1l1.9.9c.3.1.5.2.5.3.1.1.1.7-.1 1.3z"/></svg></a>';
  document.body.appendChild(stack);
  var fab=document.getElementById('fab');
  if(!fab){
    if(!document.querySelector('link[href="amwi-chat.css"]')){var lk=document.createElement('link');lk.rel='stylesheet';lk.href='amwi-chat.css';document.head.appendChild(lk)}
    fab=document.createElement('button');fab.type='button';fab.className='amf';fab.setAttribute('aria-label',"Chat with Amwi, Decora's AI design assistant");
    fab.innerHTML='<span class="amhi">Hi, I\'m <span class="amn">Amwi</span>!</span><span class="amv"><img src="amwal-ai-lg.webp" alt="">'+HAND+'</span>';document.body.appendChild(fab);
    var dr=document.createElement('div');dr.className='amd';dr.setAttribute('role','dialog');dr.setAttribute('aria-label','Chat with Amwi');
    dr.innerHTML='<header><span class="avw"><img src="amwal-ai.webp" alt=""></span><div><b class="amn">Amwi</b><small>Decora\'s AI design assistant · online</small></div><button type="button" aria-label="Close chat">×</button></header><div class="amms"></div><div class="amch"></div><div class="amat"></div><form><button class="atb" type="button" aria-label="Attach a photo or file"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M21 11.5l-8.6 8.6a5.5 5.5 0 0 1-7.8-7.8l8.6-8.6a3.7 3.7 0 0 1 5.2 5.2l-8.6 8.6a1.8 1.8 0 0 1-2.6-2.6l7.9-7.9"/></svg></button><input type="file" class="atf" accept="image/*,application/pdf" hidden><textarea class="tx" rows="1" autocomplete="off" placeholder="Message Amwi" aria-label="Message to Amwi"></textarea><button class="micb" type="button" aria-label="Speak your message"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="9" y="3" width="6" height="11" rx="3"/><path d="M5 11a7 7 0 0 0 14 0M12 18v3"/></svg></button><button class="sendb" type="submit" aria-label="Send"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round"><path d="M12 19V5M5 12l7-7 7 7"/></svg></button></form>';
    document.body.appendChild(dr);
    var ms=dr.querySelector('.amms'),qs=dr.querySelector('.amch'),fm=dr.querySelector('form'),inp=fm.querySelector('.tx'),hist=[],busy=false,att=null,at=dr.querySelector('.amat');
    var pro=/register-studio|for-studios|studio-thanks|pricing/.test(location.pathname);
    var QA=window.AMWI_QA||(pro?['How do Decora Pro plans work?','What is the founding offer?','How does verification work?']:['Design my kitchen','How much does a kitchen cost?','Book a free consultation']);
    function link(t){var d=document.createElement('div');d.textContent=t;return d.innerHTML.replace(/\*\*(.+?)\*\*/g,'$1').replace(/(https?:\/\/[^\s)]+|decorastudio\.space\/[\w\-?=.]+)/g,function(x){var h=x.indexOf('http')===0?x:'https://'+x;return '<a href="'+h+'" target="_blank" rel="noopener">'+x+'</a>'})}
    function add(t,who){var mm=document.createElement('div');mm.className='amm '+who;if(t)mm.innerHTML=link(t);ms.appendChild(mm);ms.scrollTop=ms.scrollHeight;return mm}
    function chips(){qs.innerHTML='';QA.forEach(function(q){var bb=document.createElement('button');bb.type='button';bb.textContent=q;bb.onclick=function(){send(q)};qs.appendChild(bb)})}
    function send(t){t=(t||'').trim();if((!t&&!att)||busy)return;qs.innerHTML='';var a=att;att=null;at.innerHTML='';inp.placeholder='Message Amwi';
      var mm=add(t,'u');if(a){var pv=document.createElement('div');pv.className='amfile';pv.innerHTML=a.kind==='image'?'<img src="'+a.url+'" alt="">':'<span>PDF · '+a.name.replace(/</g,'')+'</span>';mm.insertBefore(pv,mm.firstChild);ms.scrollTop=ms.scrollHeight}
      var content=t;if(a){content=[a.kind==='image'?{type:'image',source:{type:'base64',media_type:'image/jpeg',data:a.data}}:{type:'document',source:{type:'base64',media_type:'application/pdf',data:a.data}},{type:'text',text:t||'Please have a look at this and suggest ideas.'}]}
      hist.push({role:'user',content:content});busy=true;var w=add('','a');
      fetch('/api/amwal',{method:'POST',headers:{'content-type':'application/json'},body:JSON.stringify({mode:'site',messages:hist.slice(-12),context:window.AMWI_CTX||''})})
      .then(function(r){return r.json()}).then(function(j){var txt=(j.content||[]).filter(function(c){return c.type==='text'}).map(function(c){return c.text}).join('\n').trim()||'Sorry, I could not answer that. You can reach the team on WhatsApp +971 50 293 3886.';w.innerHTML=link(txt);hist.push({role:'assistant',content:txt})})
      .catch(function(){w.innerHTML=link('I am having trouble connecting. Please message the team on WhatsApp +971 50 293 3886.');hist.pop()})
      .then(function(){busy=false;ms.scrollTop=ms.scrollHeight;
        // keep history light: after the reply, replace sent files with a short note
        hist.forEach(function(h){if(Array.isArray(h.content)){var tx=h.content.filter(function(p){return p.type==='text'}).map(function(p){return p.text}).join(' ');h.content='[I attached a '+(h.content.some(function(p){return p.type==='document'})?'PDF':'photo')+' earlier] '+tx}})})}
    function grow(){inp.style.height='auto';inp.style.height=Math.min(inp.scrollHeight,132)+'px';inp.scrollTop=inp.scrollHeight}
    inp.addEventListener('input',grow);inp.addEventListener('keydown',function(e){if(e.key==='Enter'&&!e.shiftKey&&!e.isComposing){e.preventDefault();fm.requestSubmit?fm.requestSubmit():fm.dispatchEvent(new Event('submit',{cancelable:true}))}});
    var atb=fm.querySelector('.atb'),atf=fm.querySelector('.atf');atb.onclick=function(){atf.click()};
    atf.onchange=function(){var fl=atf.files[0];atf.value='';if(!fl)return;
      if(fl.type==='application/pdf'){if(fl.size>4e6){add('That PDF is too large. Please send one under 4 MB, or a photo of the page.','a');return}var rd=new FileReader();rd.onload=function(){att={kind:'pdf',name:fl.name,data:String(rd.result).split(',')[1]};chip()};rd.readAsDataURL(fl);return}
      var u=URL.createObjectURL(fl),im=new Image();im.onload=function(){var k=Math.min(1,1400/Math.max(im.width,im.height)),c=document.createElement('canvas');c.width=Math.round(im.width*k);c.height=Math.round(im.height*k);c.getContext('2d').drawImage(im,0,0,c.width,c.height);var d=c.toDataURL('image/jpeg',.82);att={kind:'image',name:fl.name,url:d,data:d.split(',')[1]};URL.revokeObjectURL(u);chip()};im.onerror=function(){add('I could not open that file. Please try a JPG or PNG photo.','a')};im.src=u};
    function chip(){at.innerHTML=(att.kind==='image'?'<img src="'+att.url+'" alt="">':'<span class="pdf">PDF</span>')+'<b>'+att.name.replace(/</g,'').slice(0,40)+'</b><button type="button" aria-label="Remove">×</button>';at.querySelector('button').onclick=function(){att=null;at.innerHTML=''};inp.placeholder='Add a message (optional)';inp.focus()}
    var micb=fm.querySelector('.micb'),SR=window.SpeechRecognition||window.webkitSpeechRecognition,rec=null,listening=false,said='',t0=0;
    function micOff(){listening=false;micb.classList.remove('on');inp.placeholder='Message Amwi';if(rec){try{rec.stop()}catch(x){}}}
    function startRec(){rec=new SR();rec.lang=navigator.language||'en-US';rec.interimResults=true;rec.continuous=true;rec.maxAlternatives=1;
      rec.onresult=function(e){var fin='',tmp='';for(var i=e.resultIndex;i<e.results.length;i++){var r=e.results[i];if(r.isFinal)fin+=r[0].transcript;else tmp+=r[0].transcript}
        if(fin){said=(said+' '+fin).replace(/\s+/g,' ').trim()}inp.value=(said+' '+tmp).replace(/\s+/g,' ').trim();grow()};
      rec.onerror=function(e){if(e.error==='not-allowed'||e.error==='service-not-allowed'){add('Please allow microphone access to speak to me.','a');micOff()}};
      rec.onend=function(){rec=null;if(listening&&Date.now()-t0<120000){setTimeout(function(){if(listening)try{startRec()}catch(x){micOff()}},150)}else{micOff();if(inp.value.trim())inp.focus()}};
      rec.start()}
    micb.onclick=function(){if(!SR){add('Voice typing is not available in this browser. Tap the microphone on your phone keyboard to speak instead.','a');return}
      if(listening){micOff();return}
      said=inp.value.trim();listening=true;t0=Date.now();micb.classList.add('on');inp.placeholder='Listening… tap the mic to stop';
      try{startRec()}catch(x){micOff()}};
    fm.addEventListener('submit',function(){if(listening)micOff()},true);
    fm.addEventListener('submit',function(e){e.preventDefault();var t=inp.value;inp.value='';grow();send(t)});
    function open(){dr.classList.add('on');fab.style.display='none';stack.style.display='none';if(!ms.children.length){add(window.AMWI_HELLO||(pro?"Hi, I'm Amwi. I can explain Decora Pro plans, the founding offer and how verification works. What would you like to know?":"Hi, I'm Amwi, Decora's AI design assistant. I can help you plan a kitchen, explain costs or book a free consultation. What are you working on?"),'a');chips()}setTimeout(function(){inp.focus()},50)}
    function close(){dr.classList.remove('on');fab.style.display='';stack.style.display=''}
    fab.addEventListener('click',open);dr.querySelector('header button').addEventListener('click',close);
    document.addEventListener('keydown',function(e){if(e.key==='Escape'&&dr.classList.contains('on'))close()});
  }
  function place(){var r=fab.getBoundingClientRect();if(!r.height){stack.style.opacity='0';stack.style.pointerEvents='none';return}stack.style.opacity='';stack.style.pointerEvents='';stack.style.bottom=Math.max(16,window.innerHeight-r.bottom)+'px'}
  place();window.addEventListener('resize',place);setInterval(place,600);
})();
/* Account links: "Sign in · Join free" in the top bar and phone menu, or the signed-in name */
(function(){
  var u=null;try{u=JSON.parse(localStorage.getItem('decoraUser')||'null')}catch(e){}
  var st=document.createElement('style');
  st.textContent='.topbar{position:relative}.acx{position:absolute;right:28px;top:50%;transform:translateY(-50%);display:flex;align-items:center;gap:6px;letter-spacing:.04em;font-size:12.5px}.acx a,.acx button{color:#fff!important;font-weight:600!important;margin:0!important;text-decoration:none;background:none;border:0;font:inherit;cursor:pointer;padding:2px 4px}.acx a:hover,.acx button:hover{text-decoration:underline}.acx svg{width:15px;height:15px;vertical-align:-3px;margin-right:4px}.acx .sp{opacity:.5}@media(max-width:1180px){.acx{display:none}}.mnav .acm{display:flex;gap:10px;border-top:1px solid rgba(38,40,46,.14);margin-top:8px;padding-top:14px}.mnav .acm a{flex:1;text-align:center;border:1.5px solid #5C1A2E;border-radius:10px;padding:12px!important;font-weight:700}.mnav .acm a+a{background:#5C1A2E;color:#fff!important}';
  document.head.appendChild(st);
  var ic='<svg width="15" height="15" style="width:15px;height:15px;vertical-align:-3px;margin-right:4px" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="12" cy="8" r="4"/><path d="M4 21c1.5-4 4.5-6 8-6s6.5 2 8 6"/></svg>';
  var dash=u&&['studio','joinery','designer','architect','visualiser'].indexOf(u.role)>-1?'pro.html':'my.html';
  var first=u&&u.name?String(u.name).split(' ')[0].replace(/[<>&"]/g,''):'';
  var tb=document.querySelector('.topbar');
  if(tb&&window.innerWidth>1180){var d=document.createElement('span');d.className='acx';d.style.cssText='position:absolute;right:28px;top:50%;transform:translateY(-50%);display:flex;align-items:center;gap:6px;font-size:12.5px';
    d.innerHTML=u?'<a href="'+dash+'">'+ic+'Hi, '+first+' · My dashboard</a><span class="sp">·</span><button type="button" data-out>Sign out</button>':'<a href="signin.html">'+ic+'Sign in</a><span class="sp">·</span><a href="join.html">Join free</a>';
    tb.appendChild(d)}
  var mn=document.querySelector('.mnav');
  if(mn){var m=document.createElement('div');m.className='acm';
    m.innerHTML=u?'<a href="'+dash+'">My dashboard</a><a href="#" data-out>Sign out</a>':'<a href="signin.html">Sign in</a><a href="join.html">Join free</a>';
    mn.appendChild(m)}
  document.addEventListener('click',function(e){var t=e.target.closest&&e.target.closest('[data-out]');if(t){e.preventDefault();try{localStorage.removeItem('decoraUser');localStorage.removeItem('decoraToken')}catch(x){}location.reload()}});
})();
