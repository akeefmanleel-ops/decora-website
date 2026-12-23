/* Decora early-access accounts.
   Phase 1: the account lives on this device (password stored only as a salted SHA-256 hash).
   Sign-up details (never the password) are also sent to the Netlify form "account-signup". */
(function(){
  const KA='decoraAccounts',KS='decoraUser';
  const get=k=>{try{return JSON.parse(localStorage.getItem(k)||'null')}catch(e){return null}};
  const set=(k,v)=>{try{localStorage.setItem(k,JSON.stringify(v))}catch(e){}};
  const hex=b=>[...new Uint8Array(b)].map(x=>x.toString(16).padStart(2,'0')).join('');
  async function hash(pw,salt){const d=new TextEncoder().encode(salt+':'+pw);return hex(await crypto.subtle.digest('SHA-256',d))}
  const A={
    user:()=>get(KS),
    async create(p,pw){const all=get(KA)||{},em=p.email.toLowerCase();const salt=hex(crypto.getRandomValues(new Uint8Array(12)));
      all[em]=Object.assign({},p,{email:em,salt,hash:await hash(pw,salt),created:new Date().toISOString()});set(KA,all);this.login(all[em]);return all[em]},
    update(p){const all=get(KA)||{},u=get(KS);if(!u)return;const em=u.email;all[em]=Object.assign(all[em]||{},p);set(KA,all);this.login(all[em])},
    exists:em=>!!((get(KA)||{})[String(em).toLowerCase()]),
    async check(em,pw){const a=(get(KA)||{})[String(em).toLowerCase()];if(!a)return 'none';if(await hash(pw,a.salt)!==a.hash)return 'bad';this.login(a);return a},
    login(a){const s=Object.assign({},a);delete s.hash;delete s.salt;set(KS,s)},
    logout(){try{localStorage.removeItem(KS)}catch(e){}}
  };
  window.DecoraAuth=A;
})();
