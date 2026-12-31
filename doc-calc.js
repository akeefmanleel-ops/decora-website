/* Decora documents: one place for every money calculation. Used by the dashboard, the client page and the server,
   so all three always agree. Money is kept in whole minor units (fils, paise, cents), never in floating point. */
(function(g){
const DEC={KWD:3,BHD:3,OMR:3},dec=c=>DEC[c]||2,pow=c=>10**dec(c);
const num=v=>{if(v===''||v===null||v===undefined)return null;const n=Number(String(v).replace(/,/g,''));return Number.isFinite(n)&&n>=0?n:null};
const minor=(v,c)=>{const n=num(v);return n===null?null:Math.round(n*pow(c)+1e-7)};
function money(m,c){const d=dec(c),n=(m||0)/pow(c),whole=(m||0)%pow(c)===0;return c+' '+n.toLocaleString(c==='INR'?'en-IN':'en-US',{minimumFractionDigits:whole?0:d,maximumFractionDigits:d})}
/* how much of an item there is: pieces, length x pieces, or width x height x pieces */
/* new quotations: size in any unit, priced by square foot, square metre, running metre or running foot */
const LEN={m:1,cm:.01,mm:.001,ft:.3048,in:.0254},MEASURED={sqft:[.3048,2],sqm:[1,2],rm:[1,1],rft:[.3048,1]};
const dim=(v,meas)=>{const s=String(v??'').trim();if(!s)return null;let t=0;for(const x of s.split('+')){const p=x.trim(),f=meas==='ft'&&p.match(/^(\d+(?:\.\d+)?)\s*['’]\s*(?:(\d+(?:\.\d+)?)\s*["”]?)?$/),n=f?+f[1]+(+f[2]||0)/12:num(p);if(n===null)return null;t+=n}return t};
function auto(i,meas){const U=MEASURED[i.u];if(!U)return null;const k=(LEN[meas]||1)/U[0],w=dim(i.w,meas),h=dim(i.h,meas)??dim(i.d,meas),p=num(i.p)??1;if(w===null||U[1]===2&&h===null)return null;return r3(U[1]===2?w*h*k*k*p:w*k*p)}
function qty(i,meas){const p=num(i.q);if(i.m==='dim'){const a=auto(i,meas);return a!==null&&!i.qm?a:p}
 if(i.m==='len'){const l=num(i.l);return l===null?null:r3(l*(p===null?1:p))}
 if(i.m==='area'){const w=num(i.w),h=num(i.h);return w===null||h===null?null:r3(w*h*(p===null?1:p))}
 return p}
const r3=x=>Math.round(x*1000+1e-7)/1000;
function line(i,c,meas){const q=qty(i,meas),r=minor(i.r,c),used=q!==null||r!==null;return{q,r,auto:i.m==='dim'&&!i.qm&&auto(i,meas)!==null,amt:q!==null&&r!==null?Math.round(Math.round(q*1000)*r/1000):null,used,ok:q!==null&&r!==null&&!!String(i.n||'').trim()}}
function total(d){const c=d.cur||'AED',secs=[];let sub=0,opt=0,svc=0,bad=0,n=0;
 for(const s of d.sections||[]){let t=0;const L=[];for(const i of s.items||[]){const x=line(i,c,d.meas);if(!x.used)continue;n++;if(!x.ok){bad++;continue}L.push({...i,...{qn:x.q,rate:x.r,amt:x.amt}});if(i.opt)opt+=x.amt;else t+=x.amt}
  sub+=t;if(s.t==='service')svc+=t;secs.push({name:s.name,t:s.t,items:L,total:t})}
 let disc=d.discT==='%'?Math.round(sub*Math.min(100,num(d.disc)||0)/100):Math.min(sub,minor(d.disc,c)||0);
 const net=sub-disc,rate=num(d.tax&&d.tax.rate)||0,tax=Math.round(net*rate/100);
 return{cur:c,secs,svc,main:sub-svc,sub,disc,net,rate,tax,total:net+tax,opt,bad,n}}
/* split a total by percentages; the last stage takes the rounding difference so stages always add up */
function split(t,plan){let left=t;const P=plan||[],full=Math.abs(P.reduce((a,p)=>a+(num(p.pct)||0),0)-100)<1e-6;return P.map((p,k)=>{const a=k===P.length-1&&full?left:Math.round(t*(num(p.pct)||0)/100);left-=a;return a})}
g.DecoraCalc={num,minor,money,qty,line,total,split,dec,pow,auto,dim,MEASURED};
})(typeof globalThis!=='undefined'?globalThis:window);
