/* Decora accounts: talks to /api/auth (Netlify Function + Netlify Blobs).
   The browser keeps only the signed session token and a copy of the public profile. */
(function(){
  const KT='decoraToken',KS='decoraUser';
  const get=k=>{try{return JSON.parse(localStorage.getItem(k)||'null')}catch(e){return null}};
  const set=(k,v)=>{try{localStorage.setItem(k,JSON.stringify(v))}catch(e){}};
  async function call(body){
    const t=get(KT);let r;
    try{r=await fetch('/api/auth',{method:'POST',headers:Object.assign({'content-type':'application/json'},t?{authorization:'Bearer '+t}:{}),body:JSON.stringify(body)})}
    catch(e){return {error:'Network problem. Check your connection and try again.'}}
    let j={};try{j=await r.json()}catch(e){j={error:'Something went wrong. Please try again.'}}
    if(j.error==='signed_out')A.logout();
    return j}
  function save(j){if(j.token)set(KT,j.token);if(j.user)set(KS,j.user);return j}
  const A={
    user:()=>get(KS),
    async create(p,password){return save(await call(Object.assign({action:'signup',password},p)))},
    async update(profile){return save(await call({action:'update',profile}))},
    async check(email,password){const j=save(await call({action:'login',email,password}));return j.error==='none'?'none':j.error==='bad'?'bad':j.error?j:j.user},
    async refresh(){if(!get(KT))return null;const j=save(await call({action:'me'}));return j.user||null},
    logout(){try{localStorage.removeItem(KS);localStorage.removeItem(KT)}catch(e){}}
  };
  window.DecoraAuth=A;
})();
