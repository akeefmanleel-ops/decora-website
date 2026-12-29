/* Where is the visitor, and where is the project?
   AE = visitor in the UAE: the 7 emirates. IN = visitor in India: states and union territories. GL = everyone else: countries.
   Studios work only in their own country. Designers work online, so designers have no location filter. */
window.DecoraPlace=(function(){
 var EMI=['Dubai','Abu Dhabi','Sharjah','Ajman','Ras Al Khaimah','Fujairah','Umm Al Quwain'];
 var STATES=['Andhra Pradesh','Arunachal Pradesh','Assam','Bihar','Chhattisgarh','Goa','Gujarat','Haryana','Himachal Pradesh','Jharkhand','Karnataka','Kerala','Madhya Pradesh','Maharashtra','Manipur','Meghalaya','Mizoram','Nagaland','Odisha','Punjab','Rajasthan','Sikkim','Tamil Nadu','Telangana','Tripura','Uttar Pradesh','Uttarakhand','West Bengal','Andaman and Nicobar Islands','Chandigarh','Dadra and Nagar Haveli and Daman and Diu','Delhi','Jammu and Kashmir','Ladakh','Lakshadweep','Puducherry'];
 // Gulf countries: studios can register here. l = what a region is called, r = the regions, by = who issues the licence, vat = the country has VAT
 var GULF={
  'Saudi Arabia':{w:'Saudi Arabia',l:'Region',r:['Riyadh','Makkah','Madinah','Eastern Province','Qassim','Asir','Tabuk','Hail','Northern Borders','Jazan','Najran','Al Bahah','Al Jouf'],cp:'e.g. Riyadh, Jeddah, Dammam',ph:'+966 5x xxx xxxx',cr:'Commercial registration (CR)',by:['Ministry of Commerce','Other authority'],vat:true},
  'Qatar':{w:'Qatar',l:'Municipality',r:['Doha','Al Rayyan','Al Wakrah','Al Khor and Al Thakhira','Al Daayen','Umm Salal','Al Shamal','Al Shahaniya'],cp:'e.g. Doha, Lusail',ph:'+974 xxxx xxxx',cr:'Commercial registration (CR)',by:['Ministry of Commerce and Industry','A free zone authority','Other authority']},
  'Kuwait':{w:'Kuwait',l:'Governorate',r:['Al Asimah (Capital)','Hawalli','Farwaniya','Ahmadi','Jahra','Mubarak Al-Kabeer'],cp:'e.g. Shuwaikh, Salmiya',ph:'+965 xxxx xxxx',cr:'Commercial licence',by:['Ministry of Commerce and Industry','Other authority']},
  'Bahrain':{w:'Bahrain',l:'Governorate',r:['Capital','Muharraq','Northern','Southern'],cp:'e.g. Manama, Riffa',ph:'+973 xxxx xxxx',cr:'Commercial registration (CR)',by:['Ministry of Industry and Commerce','Other authority'],vat:true},
  'Oman':{w:'Oman',l:'Governorate',r:['Muscat','Dhofar','Musandam','Al Buraimi','Ad Dakhiliyah','Al Batinah North','Al Batinah South','Ash Sharqiyah North','Ash Sharqiyah South','Adh Dhahirah','Al Wusta'],cp:'e.g. Muscat, Salalah',ph:'+968 xxxx xxxx',cr:'Commercial registration (CR)',by:['Ministry of Commerce, Industry and Investment Promotion','A free zone authority','Other authority'],vat:true}};
 var SOON=Object.keys(GULF);
 // countries where a studio, kitchen maker or joinery company can register
 function studioOpen(n){return n==='United Arab Emirates'||n==='India'||!!GULF[n]}
 var OTHER=['United Kingdom','United States','Canada','Australia','Singapore','Another country'];
 var WA='https://wa.me/971502933886?text=';
 // ?country=XX works only on test links, never on the real website
 var TEST=/^(localhost|127\.0\.0\.1)$|\.netlify\.app$/.test(location.hostname);
 function force(){if(!TEST)return '';try{var q=(new URLSearchParams(location.search).get('country')||'').toUpperCase();if(/^[A-Z]{2}$/.test(q))sessionStorage.setItem('decoraTestCountry',q);return sessionStorage.getItem('decoraTestCountry')||''}catch(e){return ''}}
 // The phone's own clock beats the internet address: an Indian SIM or a VPN can make a visitor in Dubai look like India.
 function settle(ip){var z='';try{z=Intl.DateTimeFormat().resolvedOptions().timeZone||''}catch(e){}
  if(z==='Asia/Dubai')return 'AE';if((z==='Asia/Kolkata'||z==='Asia/Calcutta')&&ip!=='AE')return 'IN';return ip||''}
 function country(){var f=force();if(f)return f;var ip='';try{var g=JSON.parse(localStorage.getItem('decoraGeo')||'null');ip=g&&g.c||''}catch(e){}return settle(ip)}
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
  if(EMI.indexOf(v)>-1)return d.em===v||(d.covers||[]).indexOf(v)>-1;if(STATES.indexOf(v)>-1)return d.state===v;
  if(SOON.indexOf(v)>-1)return d.em===v;if(OTHER.indexOf(v)>-1)return false;
  var m=v==='UAE'?'AE':v==='India'?'IN':v==='all'?'GL':mode;
  return m==='AE'?EMI.indexOf(d.em)>-1:m==='IN'?d.em==='India':true}
 function note(v){
  if(SOON.indexOf(v)>-1)return (window.DIRECTORY||[]).some(function(d){return d.em===v})?null:{t:'No studio in '+v+' yet',p:'Studios there can now join Decora. Until the first one is ready, you can hire a designer who works online.',wa:WA+encodeURIComponent('Hi Decora, please tell me when you have a studio in '+v+'.')};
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
 // countries for sign-up: code|name|phone code
 var CO="AF|Afghanistan|93;AL|Albania|355;DZ|Algeria|213;AS|American Samoa|1;AD|Andorra|376;AO|Angola|244;AI|Anguilla|1;AG|Antigua & Barbuda|1;AR|Argentina|54;AM|Armenia|374;AW|Aruba|297;AU|Australia|61;AT|Austria|43;AZ|Azerbaijan|994;BS|Bahamas|1;BH|Bahrain|973;BD|Bangladesh|880;BB|Barbados|1;BY|Belarus|375;BE|Belgium|32;BZ|Belize|501;BJ|Benin|229;BM|Bermuda|1;BT|Bhutan|975;BO|Bolivia|591;BA|Bosnia & Herzegovina|387;BW|Botswana|267;BR|Brazil|55;VG|British Virgin Islands|1;BN|Brunei|673;BG|Bulgaria|359;BF|Burkina Faso|226;BI|Burundi|257;KH|Cambodia|855;CM|Cameroon|237;CA|Canada|1;CV|Cape Verde|238;KY|Cayman Islands|1;CF|Central African Republic|236;TD|Chad|235;CL|Chile|56;CN|China|86;CO|Colombia|57;KM|Comoros|269;CG|Congo|242;CD|Congo (DRC)|243;CK|Cook Islands|682;CR|Costa Rica|506;HR|Croatia|385;CU|Cuba|53;CW|Curaçao|599;CY|Cyprus|357;CZ|Czechia|420;DK|Denmark|45;DJ|Djibouti|253;DM|Dominica|1;DO|Dominican Republic|1;EC|Ecuador|593;EG|Egypt|20;SV|El Salvador|503;GQ|Equatorial Guinea|240;ER|Eritrea|291;EE|Estonia|372;SZ|Eswatini|268;ET|Ethiopia|251;FO|Faroe Islands|298;FJ|Fiji|679;FI|Finland|358;FR|France|33;PF|French Polynesia|689;GA|Gabon|241;GM|Gambia|220;GE|Georgia|995;DE|Germany|49;GH|Ghana|233;GI|Gibraltar|350;GR|Greece|30;GL|Greenland|299;GD|Grenada|1;GU|Guam|1;GT|Guatemala|502;GN|Guinea|224;GW|Guinea-Bissau|245;GY|Guyana|592;HT|Haiti|509;HN|Honduras|504;HK|Hong Kong|852;HU|Hungary|36;IS|Iceland|354;ID|Indonesia|62;IR|Iran|98;IQ|Iraq|964;IE|Ireland|353;IL|Israel|972;IT|Italy|39;CI|Ivory Coast|225;JM|Jamaica|1;JP|Japan|81;JO|Jordan|962;KZ|Kazakhstan|7;KE|Kenya|254;KI|Kiribati|686;XK|Kosovo|383;KW|Kuwait|965;KG|Kyrgyzstan|996;LA|Laos|856;LV|Latvia|371;LB|Lebanon|961;LS|Lesotho|266;LR|Liberia|231;LY|Libya|218;LI|Liechtenstein|423;LT|Lithuania|370;LU|Luxembourg|352;MO|Macao|853;MG|Madagascar|261;MW|Malawi|265;MY|Malaysia|60;MV|Maldives|960;ML|Mali|223;MT|Malta|356;MH|Marshall Islands|692;MR|Mauritania|222;MU|Mauritius|230;MX|Mexico|52;FM|Micronesia|691;MD|Moldova|373;MC|Monaco|377;MN|Mongolia|976;ME|Montenegro|382;MS|Montserrat|1;MA|Morocco|212;MZ|Mozambique|258;MM|Myanmar|95;NA|Namibia|264;NR|Nauru|674;NP|Nepal|977;NL|Netherlands|31;NC|New Caledonia|687;NZ|New Zealand|64;NI|Nicaragua|505;NE|Niger|227;NG|Nigeria|234;KP|North Korea|850;MK|North Macedonia|389;MP|Northern Mariana Islands|1;NO|Norway|47;OM|Oman|968;PK|Pakistan|92;PW|Palau|680;PS|Palestine|970;PA|Panama|507;PG|Papua New Guinea|675;PY|Paraguay|595;PE|Peru|51;PH|Philippines|63;PL|Poland|48;PT|Portugal|351;PR|Puerto Rico|1;QA|Qatar|974;RO|Romania|40;RU|Russia|7;RW|Rwanda|250;WS|Samoa|685;SM|San Marino|378;ST|São Tomé & Príncipe|239;SA|Saudi Arabia|966;SN|Senegal|221;RS|Serbia|381;SC|Seychelles|248;SL|Sierra Leone|232;SG|Singapore|65;SK|Slovakia|421;SI|Slovenia|386;SB|Solomon Islands|677;SO|Somalia|252;ZA|South Africa|27;KR|South Korea|82;SS|South Sudan|211;ES|Spain|34;LK|Sri Lanka|94;KN|St. Kitts & Nevis|1;LC|St. Lucia|1;VC|St. Vincent & Grenadines|1;SD|Sudan|249;SR|Suriname|597;SE|Sweden|46;CH|Switzerland|41;SY|Syria|963;TW|Taiwan|886;TJ|Tajikistan|992;TZ|Tanzania|255;TH|Thailand|66;TL|Timor-Leste|670;TG|Togo|228;TO|Tonga|676;TT|Trinidad & Tobago|1;TN|Tunisia|216;TR|Turkey|90;TM|Turkmenistan|993;TC|Turks & Caicos Islands|1;TV|Tuvalu|688;VI|U.S. Virgin Islands|1;UG|Uganda|256;UA|Ukraine|380;GB|United Kingdom|44;US|United States|1;UY|Uruguay|598;UZ|Uzbekistan|998;VU|Vanuatu|678;VA|Vatican City|39;VE|Venezuela|58;VN|Vietnam|84;YE|Yemen|967;ZM|Zambia|260;ZW|Zimbabwe|263".split(';').map(function(x){return x.split('|')});CO.unshift(['AE','United Arab Emirates','971'],['IN','India','91']);
 function nameOf(c){var r=CO.filter(function(x){return x[0]===c})[0];return r?r[1]:'United Arab Emirates'}
 function dialOf(n){var r=CO.filter(function(x){return x[1]===n})[0];return r?'+'+r[2]:'+'}
 function regOf(n){return n==='India'?'IN':n==='United Arab Emirates'?'AE':'GL'}
 function countries(sel,val){sel.innerHTML='<optgroup label="Most common">'+CO.slice(0,2).map(function(x){return '<option>'+x[1]+'</option>'}).join('')+'</optgroup><optgroup label="All countries">'+CO.slice(2).map(function(x){return '<option>'+x[1]+'</option>'}).join('')+'</optgroup>';sel.value=val||nameOf(country())}
 // fn(countryName) now, and again when we learn where the visitor is
 function onCountry(fn){fn(nameOf(country()));document.addEventListener('decora:cur',function(){fn(nameOf(country()))})}
 var CUR={AE:'AED',IN:'INR',GL:'USD'};
 function pin(r){document.body.dataset.plancur=CUR[r];if(window.decoraCur)decoraCur.refresh()}
 // test links: show clearly which country is being tested
 function bar(){var f=force();if(!f)return;var d=document.createElement('div');d.className='pl-test';d.style.cssText='position:fixed;left:50%;bottom:14px;transform:translateX(-50%);z-index:300;background:#1d1d20;color:#fff;border-radius:30px;padding:8px 8px 8px 18px;font:600 14px/1.3 DecoraSans,Arial,sans-serif;display:flex;align-items:center;gap:12px;white-space:nowrap;box-shadow:0 8px 24px rgba(0,0,0,.3)';d.innerHTML='<span></span><button type="button" style="font:inherit;border:0;border-radius:20px;min-height:36px;padding:0 16px;background:#fff;color:#1d1d20;cursor:pointer">Exit</button>';d.firstChild.textContent='Viewing as: '+nameOf(f);d.lastChild.onclick=function(){try{sessionStorage.removeItem('decoraTestCountry')}catch(e){}var u=new URL(location.href);u.searchParams.delete('country');location.href=u.href};document.body.appendChild(d)}
 if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',bar);else bar();
 return {GULF:GULF,studioOpen:studioOpen,countries:countries,nameOf:nameOf,dialOf:dialOf,regOf:regOf,onCountry:onCountry,pin:pin,CUR:CUR,CO:CO,EMI:EMI,STATES:STATES,country:country,region:region,modeOf:modeOf,fill:fill,hop:hop,inPlace:inPlace,note:note,budgets:budgets,fits:fits,START:START,NEEDS:NEEDS,doesNeed:doesNeed,onRegion:onRegion,force:force,settle:settle};
})();
