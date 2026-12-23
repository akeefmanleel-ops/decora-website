/* Decora floating buttons: Instagram + WhatsApp stacked above Amwi, on every page.
   On pages without the kitchen designer's own Amwi (#fab), this adds a general Amwi chat. */
(function(){
  var IG='https://www.instagram.com/decorastudio_co/';
  var WA='https://wa.me/971502933886?text='+encodeURIComponent("Hi Decora, I'd like to know more.");
  var css=''+
  '.dfl-stack{position:fixed;right:24px;z-index:46;display:flex;flex-direction:column;gap:12px;transition:opacity .2s}'+
  '.dfl-stack a{width:50px;height:50px;border-radius:50%;display:grid;place-items:center;box-shadow:0 8px 22px rgba(0,0,0,.18);transition:transform .15s}'+
  '.dfl-stack a:hover{transform:translateY(-2px)}.dfl-stack svg{width:26px;height:26px;fill:#fff}'+
  '.dfl-ig{background:radial-gradient(circle at 30% 107%,#fdf497 0%,#fd5949 45%,#d6249f 60%,#285AEB 90%)}.dfl-wa{background:#25D366}'+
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
  '@media(max-width:640px){.dfl-stack{right:16px}.dfl-stack a{width:46px;height:46px}.dfl-fab{right:14px;bottom:16px}.dfl-hi{display:none}.dfl-dr{right:0;bottom:0;width:100vw;max-width:100vw;height:100%;max-height:100%;border-radius:0}}';
  var st=document.createElement('style');st.textContent=css;document.head.appendChild(st);
  if(!document.querySelector('link[href*="Sacramento"]')){var l=document.createElement('link');l.rel='stylesheet';l.href='https://fonts.googleapis.com/css2?family=Sacramento&display=swap';document.head.appendChild(l)}
  var old=document.querySelector('.fwa');if(old)old.remove();
  var stack=document.createElement('div');stack.className='dfl-stack';
  stack.innerHTML='<a class="dfl-ig" href="'+IG+'" target="_blank" rel="noopener" aria-label="Decora on Instagram"><svg viewBox="0 0 24 24"><path d="M12 7a5 5 0 1 0 0 10 5 5 0 0 0 0-10zm0 8.2a3.2 3.2 0 1 1 0-6.4 3.2 3.2 0 0 1 0 6.4zM17.3 5.5a1.2 1.2 0 1 0 0 2.4 1.2 1.2 0 0 0 0-2.4zM21.9 7.9c-.1-1.6-.4-3-1.6-4.2S17.7 2.2 16.1 2.1C14.5 2 9.5 2 7.9 2.1 6.3 2.2 4.9 2.5 3.7 3.7S2.2 6.3 2.1 7.9C2 9.5 2 14.5 2.1 16.1c.1 1.6.4 3 1.6 4.2s2.6 1.5 4.2 1.6c1.6.1 6.6.1 8.2 0 1.6-.1 3-.4 4.2-1.6s1.5-2.6 1.6-4.2c.1-1.6.1-6.6 0-8.2zM19.8 18a3.2 3.2 0 0 1-1.8 1.8c-1.3.5-4.3.4-5.7.4s-4.4.1-5.7-.4A3.2 3.2 0 0 1 4.8 18c-.5-1.3-.4-4.3-.4-5.7s-.1-4.4.4-5.7A3.2 3.2 0 0 1 6.6 4.8c1.3-.5 4.3-.4 5.7-.4s4.4-.1 5.7.4a3.2 3.2 0 0 1 1.8 1.8c.5 1.3.4 4.3.4 5.7s.1 4.4-.4 5.7z"/></svg></a>'+
    '<a class="dfl-wa" href="'+WA+'" target="_blank" rel="noopener" aria-label="Chat with Decora on WhatsApp"><svg viewBox="0 0 24 24"><path d="M12 2a10 10 0 0 0-8.6 15.1L2 22l5-1.3A10 10 0 1 0 12 2zm5.3 14.1c-.2.6-1.3 1.2-1.8 1.3-.5.1-1 .1-1.7-.1-.4-.1-.9-.3-1.5-.6-2.7-1.2-4.4-3.9-4.6-4.1-.1-.2-1.1-1.4-1.1-2.7s.7-1.9.9-2.2c.2-.3.5-.3.7-.3h.5c.2 0 .4 0 .6.5l.8 2c.1.1.1.3 0 .5l-.3.5-.4.4c-.1.1-.3.3-.1.6.2.3.7 1.2 1.5 1.9 1 .9 1.9 1.2 2.2 1.3.3.1.4.1.6-.1l.8-1c.2-.3.4-.2.6-.1l1.9.9c.3.1.5.2.5.3.1.1.1.7-.1 1.3z"/></svg></a>';
  document.body.appendChild(stack);
  var fab=document.getElementById('fab');
  if(!fab){
    fab=document.createElement('button');fab.type='button';fab.className='dfl-fab';fab.setAttribute('aria-label',"Chat with Amwi, Decora's AI design assistant");
    fab.innerHTML='<span class="dfl-hi">Hi, I\'m <b>Amwi</b></span><span class="dfl-av"></span>';document.body.appendChild(fab);
    var dr=document.createElement('div');dr.className='dfl-dr';dr.setAttribute('role','dialog');dr.setAttribute('aria-label','Chat with Amwi');
    dr.innerHTML='<div class="dfl-dh"><span class="a"></span><div><b>Amwi</b><small>Decora\'s AI design assistant · online</small></div><button type="button" aria-label="Close">×</button></div><div class="dfl-ms"></div><div class="dfl-q"></div><form class="dfl-f"><input placeholder="Ask Amwi anything" aria-label="Message Amwi"><button aria-label="Send">➤</button></form>';
    document.body.appendChild(dr);
    var ms=dr.querySelector('.dfl-ms'),qs=dr.querySelector('.dfl-q'),fm=dr.querySelector('form'),inp=fm.querySelector('input'),hist=[],busy=false;
    var pro=/register-studio|for-studios|studio-thanks/.test(location.pathname);
    var SYS="You are Amwi, the friendly AI design assistant of Decora (Decora Interior Design Studio, Dubai, decorastudio.space). Keep answers short: 2 to 4 sentences, plain words, no markdown headings, no italics. "+
      "Decora does kitchens, wardrobes and full home interiors across the UAE. Homeowners can design and price their kitchen in minutes at decorastudio.space/design-my-kitchen, where you (Amwi) guide them step by step and read floor plans. Kitchens start from about AED 45,000. Consultations are free and booked on the home page or by WhatsApp +971 50 293 3886. "+
      "Decora Pro is the marketplace for professionals: interior design studios, kitchen and joinery makers, independent interior designers and architects. They register at decorastudio.space/register-studio (contact, profile, cover photo and trade licence, then a plan). Plans: Listed AED 299, Pro AED 699, Premium AED 1,499 a month; the first 50 founding studios get 3 months free then 50% off for the first year. Verified badge after a licence check and owner call. Matched Amwi briefs arrive on WhatsApp. "+
      "Never invent prices, timelines, staff names or promises beyond this. If unsure, offer WhatsApp +971 50 293 3886. When you mention a page, give the full link.";
    var QA=pro?['How do Decora Pro plans work?','What is the founding offer?','How does verification work?']:['Design my kitchen','How much does a kitchen cost?','Book a free consultation'];
    function link(t){var d=document.createElement('div');d.textContent=t;return d.innerHTML.replace(/(https?:\/\/[^\s)]+|decorastudio\.space\/[\w\-?=]+)/g,function(u){var h=u.indexOf('http')===0?u:'https://'+u;return '<a href="'+h+'" target="_blank" rel="noopener">'+u+'</a>'})}
    function add(t,who){var m=document.createElement('div');m.className='dfl-m '+who;m.innerHTML=link(t);ms.appendChild(m);ms.scrollTop=ms.scrollHeight;return m}
    function chips(){qs.innerHTML='';QA.forEach(function(q){var b=document.createElement('button');b.type='button';b.textContent=q;b.onclick=function(){send(q)};qs.appendChild(b)})}
    function send(t){t=(t||'').trim();if(!t||busy)return;qs.innerHTML='';add(t,'u');hist.push({role:'user',content:t});busy=true;var w=add('…','b');
      fetch('/api/amwal',{method:'POST',headers:{'content-type':'application/json'},body:JSON.stringify({system:SYS,messages:hist.slice(-12),max_tokens:400})})
      .then(function(r){return r.json()}).then(function(j){var txt=(j.content||[]).filter(function(c){return c.type==='text'}).map(function(c){return c.text}).join('\n').trim()||'Sorry, I could not answer that. You can reach the team on WhatsApp +971 50 293 3886.';w.innerHTML=link(txt);hist.push({role:'assistant',content:txt})})
      .catch(function(){w.innerHTML=link('I am having trouble connecting. Please message the team on WhatsApp +971 50 293 3886.');hist.pop()})
      .then(function(){busy=false;ms.scrollTop=ms.scrollHeight})}
    fm.addEventListener('submit',function(e){e.preventDefault();var t=inp.value;inp.value='';send(t)});
    function open(){dr.classList.add('on');fab.style.display='none';stack.style.display='none';if(!ms.children.length){add(pro?"Hi, I'm Amwi. I can explain Decora Pro plans, the founding offer and how verification works. What would you like to know?":"Hi, I'm Amwi, Decora's AI design assistant. I can help you plan a kitchen, explain costs or book a free consultation. What are you working on?",'b');chips()}setTimeout(function(){inp.focus()},50)}
    function close(){dr.classList.remove('on');fab.style.display='';stack.style.display=''}
    fab.addEventListener('click',open);dr.querySelector('.dfl-dh button').addEventListener('click',close);
    document.addEventListener('keydown',function(e){if(e.key==='Escape'&&dr.classList.contains('on'))close()});
  }
  function place(){var r=fab.getBoundingClientRect();if(!r.height){stack.style.opacity='0';stack.style.pointerEvents='none';return}stack.style.opacity='';stack.style.pointerEvents='';stack.style.bottom=(window.innerHeight-r.top+14)+'px';var cx=r.right-((r.right-r.left)>120?32:r.width/2);stack.style.right=(window.innerWidth-cx-25)+'px'}
  place();window.addEventListener('resize',place);setInterval(place,600);
})();
