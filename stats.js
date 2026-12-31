/* Decora visitor statistics (Microsoft Clarity).
   ID: the project ID from clarity.microsoft.com, Settings, Overview. Empty = switched off.
   Public pages of the live site only. No cookies until the visitor presses Allow.
   Forms and the Amwi chat are hidden from recordings. */
(function(){
  var ID='';
  var KEY='decoraStats',w=window,d=document;
  var test=w.__decoraStatsTest;                       /* set only by our own checks */
  if(test)ID=ID||'test';
  if(!ID||(!test&&!/^(www\.)?decorastudio\.space$/.test(location.hostname)))return;
  if(navigator.webdriver&&!test)return;
  if(navigator.globalPrivacyControl||navigator.doNotTrack==='1')return;
  /* never on a private page or a link that carries a private key */
  if(/^\/(admin|pro|my|view|signin)(\.html)?$/.test(location.pathname)||/[?&](t|token|reset|email|phone)=/i.test(location.search))return;
  var HIDE='form,input,textarea,select,.amd,#drawer,.chat,#chat,[data-private]';
  function hide(r){if(r.matches&&r.matches(HIDE))r.setAttribute('data-clarity-mask','true');if(r.querySelectorAll)r.querySelectorAll(HIDE).forEach(function(e){e.setAttribute('data-clarity-mask','true')})}
  hide(d);
  new MutationObserver(function(L){L.forEach(function(m){m.addedNodes.forEach(function(n){if(n.nodeType===1)hide(n)})})}).observe(d.documentElement,{childList:true,subtree:true});
  function get(){try{return localStorage.getItem(KEY)}catch(e){return null}}
  function put(v){try{localStorage.setItem(KEY,v)}catch(e){}}
  function consent(v){w.clarity('consentv2',{ad_Storage:'denied',analytics_Storage:v})}
  w.clarity=w.clarity||function(){(w.clarity.q=w.clarity.q||[]).push(arguments)};
  consent(get()==='yes'?'granted':'denied');
  var s=d.createElement('script');s.async=true;s.src='https://www.clarity.ms/tag/'+ID;d.head.appendChild(s);
  /* where people start and finish our forms */
  var page=(location.pathname.replace(/^\/|\.html$/g,'')||'home'),seen={},SKIP='footer,.amd,#drawer,.dst';
  function ev(n){if(!seen[n]){seen[n]=1;w.clarity('event',n)}}
  d.addEventListener('focusin',function(e){var f=e.target.closest&&e.target.closest('form');if(f&&!f.closest(SKIP))ev('form_started_'+page)});
  d.addEventListener('submit',function(e){if(!e.target.closest(SKIP))ev('form_submit_'+page)},true);
  d.addEventListener('click',function(e){var a=e.target.closest&&e.target.closest('a[href*="wa.me"]');if(a)ev('whatsapp_click')});
  /* one small question, once */
  function ask(){
    var b=d.createElement('div');b.className='dst';b.setAttribute('role','region');b.setAttribute('aria-label','Visitor statistics');
    b.innerHTML='<p>May we use cookies to count visits and improve Decora? <a href="/privacy#statistics">Details</a></p><div><button type="button" data-v="no">No thanks</button><button type="button" data-v="yes">Allow</button></div>';
    var c=d.createElement('style');c.textContent='.dst{position:fixed;z-index:150;left:50%;bottom:18px;transform:translateX(-50%);width:min(620px,calc(100vw - 24px));box-sizing:border-box;background:#fff;color:#262223;border:1px solid #DEDCDD;border-radius:14px;box-shadow:0 14px 40px rgba(38,34,35,.16);padding:14px 16px 14px 20px;display:flex;align-items:center;justify-content:space-between;gap:12px 20px;font-size:14.5px;line-height:1.45}.dst p{margin:0}.dst a{color:#5C1A2E;text-decoration:underline}.dst div{display:flex;gap:8px;flex-shrink:0}.dst button{font:inherit;font-weight:600;border-radius:9px;padding:10px 16px;cursor:pointer;background:#fff;color:#262223;border:1px solid #CFCBCC;white-space:nowrap}.dst button:hover{background:#F5F5F6}.dst button:focus-visible{outline:2.5px solid #5C1A2E;outline-offset:2px}@media(max-width:560px){.dst{flex-direction:column;align-items:stretch;bottom:12px}.dst button{flex:1}}';
    d.head.appendChild(c);d.body.appendChild(b);
    b.addEventListener('click',function(e){var v=e.target.getAttribute('data-v');if(!v)return;put(v);consent(v==='yes'?'granted':'denied');b.remove()})}
  if(!get())setTimeout(ask,1500);
  /* change your mind: the button on the privacy page */
  d.addEventListener('click',function(e){if(e.target.closest&&e.target.closest('[data-stats-choice]')&&!d.querySelector('.dst'))ask()});
})();
