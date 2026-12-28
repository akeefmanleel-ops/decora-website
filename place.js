/* Where is the visitor, and where is the project?
   AE = visitor in the UAE: the 7 emirates. IN = visitor in India: states and union territories. GL = everyone else: countries.
   Studios work only in their own country. Designers work online, so designers have no location filter. */
window.DecoraPlace=(function(){
 var EMI=['Dubai','Abu Dhabi','Sharjah','Ajman','Ras Al Khaimah','Fujairah','Umm Al Quwain'];
 var STATES=['Andhra Pradesh','Arunachal Pradesh','Assam','Bihar','Chhattisgarh','Goa','Gujarat','Haryana','Himachal Pradesh','Jharkhand','Karnataka','Kerala','Madhya Pradesh','Maharashtra','Manipur','Meghalaya','Mizoram','Nagaland','Odisha','Punjab','Rajasthan','Sikkim','Tamil Nadu','Telangana','Tripura','Uttar Pradesh','Uttarakhand','West Bengal','Andaman and Nicobar Islands','Chandigarh','Dadra and Nagar Haveli and Daman and Diu','Delhi','Jammu and Kashmir','Ladakh','Lakshadweep','Puducherry'];
 var SOON=['Saudi Arabia','Qatar','Kuwait','Bahrain','Oman'];
 var OTHER=['United Kingdom','United States','Canada','Australia','Singapore','Another country'];
 var WA='https://wa.me/971502933886?text=';
 function force(){try{var q=(new URLSearchParams(location.search).get('country')||'').toUpperCase();if(/^[A-Z]{2}$/.test(q))sessionStorage.setItem('decoraTestCountry',q);return sessionStorage.getItem('decoraTestCountry')||''}catch(e){return ''}}
 function country(){var f=force();if(f)return f;try{var g=JSON.parse(localStorage.getItem('decoraGeo')||'null');return g&&g.c||''}catch(e){return ''}}
 function region(){var c=country();return c==='IN'?'IN':(c===''||c==='AE')?'AE':'GL'}
 // which list does a saved value belong to
 function modeOf(v){return EMI.indexOf(v)>-1||v==='UAE'?'AE':STATES.indexOf(v)>-1||v==='India'?'IN':SOON.indexOf(v)>-1||OTHER.indexOf(v)>-1||v==='all'?'GL':''}
 function options(mode,first){
  if(mode==='AE')return [[region()==='AE'?'':'UAE',region()==='AE'&&first||'All of the UAE']].concat(EMI.map(function(x){return [x,x]}),[['>GL','Another country…']]);
  if(mode==='IN')return [[region()==='IN'?'':'India',region()==='IN'&&first||'All of India']].concat(STATES.map(function(x){return [x,x]}),[['>GL','Another country…']]);
  return [[region()==='GL'?'':'all',first&&region()==='GL'?first:'Choose a country'],['>AE','United Arab Emirates'],['>IN','India']].concat(SOON.concat(OTHER).map(function(x){return [x,x]}))}
 function fill(sel,mode,first,val){sel.innerHTML=options(mode,first).map(function(o){return '<option value="'+o[0]+'">'+o[1]+'</option>'}).join('');sel.dataset.mode=mode;if(val)sel.value=val;if(sel.selectedIndex<0)sel.selectedIndex=0}
 // returns true when the choice only opened another list
 function hop(sel,first){var v=sel.value;if(v.charAt(0)!=='>')return false;fill(sel,v.slice(1),first);return true}
 function inPlace(d,v,mode){
  if(EMI.indexOf(v)>-1)return d.em===v;if(STATES.indexOf(v)>-1)return d.state===v;
  if(SOON.indexOf(v)>-1||OTHER.indexOf(v)>-1)return false;
  var m=v==='UAE'?'AE':v==='India'?'IN':v==='all'?'GL':mode;
  return m==='AE'?EMI.indexOf(d.em)>-1:m==='IN'?d.em==='India':true}
 function note(v){
  if(SOON.indexOf(v)>-1)return {t:'Decora is not in '+v+' yet',p:'We are planning to come there soon. Until then, you can hire a designer who works online.',wa:WA+encodeURIComponent('Hi Decora, please tell me when you open in '+v+'.')};
  if(OTHER.indexOf(v)>-1){var n=v==='Another country'?'your country':v==='United Kingdom'||v==='United States'?'the '+v:v;return {t:'We do not have studios in '+n+' yet',p:'You can still hire a designer who works online, wherever you are.',wa:WA+encodeURIComponent('Hi Decora, please tell me when you open in '+n+'.')}}
  return null}
 var AEB=[['any','Budget'],['u30','Under AED 30,000',0,30000],['30','AED 30,000 – 60,000',30000,60000],['60','AED 60,000 – 120,000',60000,120000],['120','Over AED 120,000',120000,1e12]];
 var INB=[['any','Budget'],['i5','Under ₹5 lakh',0,20000],['i10','₹5 – 10 lakh',20000,40000],['i20','₹10 – 20 lakh',40000,80000],['i21','Over ₹20 lakh',80000,1e12]];
 function budgets(mode){return mode==='IN'?INB:AEB}
 // a studio fits a budget when its starting price is below the top of that budget, or when it prices on request
 function fits(from,b){return !b||b[3]===undefined||!from||from<b[3]}
 var START=[['','Start date'],['As soon as possible','Immediately'],['Within 1 month','Within 1 month'],['In 1 – 3 months','In 1 – 3 months'],['In 3 – 6 months','In 3 – 6 months'],['Just exploring','Just planning']];
 // what a designer is needed for
 var NEEDS=[['','What do you need'],['kitchen','Kitchen design',/kitchen/i],['home','Full home or villa',/villa|apartment|full home|interiors/i],['3d','3D renders',/3d|render/i],['commercial','Shop, office or café',/commercial|office|retail|restaurant|caf|hotel/i],['architecture','Architecture',/^architect$/i]];
 function doesNeed(p,k){var n=NEEDS.filter(function(x){return x[0]===k})[0];if(!n||!n[2])return true;if(k==='architecture')return n[2].test(p.role);return n[2].test([p.role].concat(p.work||[]).join(' '))}
 function onRegion(fn){var last=region();document.addEventListener('decora:cur',function(){var r=region();if(r!==last){last=r;fn(r)}})}
 return {EMI:EMI,STATES:STATES,country:country,region:region,modeOf:modeOf,fill:fill,hop:hop,inPlace:inPlace,note:note,budgets:budgets,fits:fits,START:START,NEEDS:NEEDS,doesNeed:doesNeed,onRegion:onRegion,force:force};
})();
