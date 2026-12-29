/* Decora categories and sample supplier listings (sample data, clearly labelled on every page) */
window.CATS=[
 {id:'studios',n:'Interior design studios',s:'Full design and fit-out',g:'Design',ic:'studio',href:'studios.html?type=Interior%20design%20studio'},
 {id:'kitchens',n:'Kitchens',s:'From AED 30,000',g:'Design',ic:'kitchen',href:'studios.html?q=Kitchens'},
 {id:'designers',n:'Interior designers',s:'From AED 120/hr',g:'Design',ic:'designers',href:'freelancers.html?role=Interior%20designer'},
 {id:'architects',n:'Architects',s:'Villas, extensions, permits',g:'Design',ic:'architect',href:'freelancers.html?role=Architect'},
 {id:'3d',n:'3D visualisers',s:'Renders from AED 300',g:'Design',ic:'viz',href:'freelancers.html?role=3D%20visualiser'},
 {id:'joinery',n:'Joinery and wardrobes',s:'Made to measure',g:'Build and make',ic:'joinery',href:'studios.html?type=Kitchen%20and%20joinery%20maker'},
 {id:'gypsum',n:'Gypsum and ceilings',s:'False ceilings, partitions',g:'Build and make',ic:'ceiling'},
 {id:'glass',n:'Glass and aluminium',s:'Doors, partitions, showers',g:'Build and make',ic:'glass'},
 {id:'steel',n:'Stainless steel fabrication',s:'Railings, gates, metalwork',g:'Build and make',ic:'steel'},
 {id:'paint',n:'Paint and wallpaper',s:'Painters and finishes',g:'Build and make',ic:'paint'},
 {id:'smart',n:'Smart home',s:'Lighting, AC, security',g:'Build and make',ic:'smart'},
 {id:'lighting',n:'Lighting',s:'Design and fittings',g:'Materials and products',ic:'lighting'},
 {id:'plywood',n:'Plywood and boards',s:'Plywood, MDF, laminates',g:'Materials and products',ic:'plywood'},
 {id:'fixtures',n:'Fixtures and sanitaryware',s:'Taps, basins, showers',g:'Materials and products',ic:'fixtures'},
 {id:'flooring',n:'Flooring and tiles',s:'Porcelain, wood, vinyl',g:'Materials and products',ic:'flooring'},
 {id:'stone',n:'Marble and stone',s:'Worktops and cladding',g:'Materials and products',ic:'stone'},
 {id:'furniture',n:'Furniture',s:'Sofas, beds, dining',g:'Materials and products',ic:'furniture'},
 {id:'curtains',n:'Curtains and blinds',s:'Made to measure',g:'Materials and products',ic:'curtains'},
 {id:'appliances',n:'Appliances',s:'Built-in and freestanding',g:'Materials and products',ic:'appliances'}
];
window.CATS.forEach(c=>{if(!c.href)c.href='category.html?c='+c.id});
window.CAT_INFO={
 lighting:{h:'Lighting designers and suppliers',p:'Lighting plans, pendants, profile lights and smart controls for homes and shops.',t:['Lighting design','Pendants and chandeliers','LED profiles','Outdoor lighting','Smart controls']},
 plywood:{h:'Plywood, MDF and board suppliers',p:'Marine plywood, MDF, HPL and laminates for kitchens, wardrobes and joinery.',t:['Marine plywood','MDF and HMR','Laminates and HPL','Edge banding','Acrylic sheets']},
 fixtures:{h:'Fixtures and sanitaryware',p:'Taps, basins, showers, WCs and bathroom accessories from trusted showrooms.',t:['Taps and mixers','Basins and vanities','Showers','WCs','Accessories']},
 flooring:{h:'Flooring and tile specialists',p:'Porcelain, engineered wood, SPC and vinyl, supplied and fitted.',t:['Porcelain tiles','Engineered wood','SPC and vinyl','Mosaics','Installation']},
 stone:{h:'Marble and stone fabricators',p:'Marble, quartz and granite for worktops, floors, stairs and cladding.',t:['Quartz worktops','Natural marble','Granite','Sintered stone','Cladding']},
 furniture:{h:'Furniture makers and showrooms',p:'Ready-made and custom sofas, beds, dining sets and office furniture.',t:['Custom sofas','Beds','Dining','Office furniture','Outdoor']},
 curtains:{h:'Curtains and blinds',p:'Made-to-measure curtains, blinds and motorised systems, measured at your home.',t:['Curtains','Roller blinds','Blackout','Motorised','Shutters']},
 paint:{h:'Painters and wall finishes',p:'Interior painting, wallpaper, microcement and decorative finishes.',t:['Interior painting','Wallpaper','Microcement','Venetian plaster','Feature walls']},
 gypsum:{h:'Gypsum and false ceiling contractors',p:'False ceilings, cove lighting, partitions and acoustic panels.',t:['False ceilings','Cove lighting','Partitions','Acoustic panels','Cornices']},
 smart:{h:'Smart home installers',p:'Smart lighting, AC control, curtains, cameras and door locks in one app.',t:['Smart lighting','AC control','Cameras','Door locks','Home cinema']},
 appliances:{h:'Appliance suppliers',p:'Built-in ovens, hobs, hoods, fridges and coffee machines, with installation.',t:['Built-in ovens','Hobs and hoods','Fridges','Dishwashers','Coffee machines']},
 steel:{h:'Stainless steel fabricators',p:'Handrails, balustrades, gates, kitchen counters and custom metalwork, made and fitted.',t:['Handrails and balustrades','Gates and doors','Kitchen counters','Wall cladding','Custom metalwork']},
 glass:{h:'Glass and aluminium contractors',p:'Shower glass, partitions, sliding doors, mirrors and balcony systems.',t:['Shower glass','Glass partitions','Sliding doors','Mirrors','Balcony glazing']}
};
/* What a studio or company can register as. Every category above that has its own page is added by itself.
   v = the name saved with the registration, role = the account type */
window.WORK=[{id:'studio',n:'Interior design studio',g:'Design',role:'studio'},{id:'architect',n:'Architecture firm',v:'Architect or architecture firm',g:'Design',role:'architect'},{id:'joinery',n:'Kitchens, joinery and wardrobes',v:'Kitchen and joinery maker',g:'Build and make',role:'joinery'}]
 .concat(window.CATS.filter(c=>window.CAT_INFO[c.id]).map(c=>({id:c.id,n:c.n,g:c.g,role:'studio',trade:true})),[{id:'other',n:'Something else',g:'Other',role:'studio',trade:true}]);
window.WORK.forEach(w=>{w.v=w.v||w.n;w.svc=w.id==='other'?['Design','Fabrication','Supply','Installation','Repair']:w.trade?[...new Set(window.CAT_INFO[w.id].t.concat('Supply only','Installation'))]:null});
window.workOptions=first=>'<option value="">'+first+'</option>'+[...new Set(window.WORK.map(w=>w.g))].map(g=>'<optgroup label="'+g+'">'+window.WORK.filter(w=>w.g===g).map(w=>'<option value="'+w.v+'">'+w.n+'</option>').join('')+'</optgroup>').join('');
/* sample companies: 4 per category. sp = sponsored (Premium advertiser) */
(function(){
 const N={
  lighting:[['Lumora Lighting Studio','Al Quoz','Dubai',1],['Brightline Interiors Lighting','Al Barsha','Dubai'],['Halo & Co Lights','Al Khalidiyah','Abu Dhabi'],['Nur Pendant House','Al Majaz','Sharjah']],
  plywood:[['Timberline Boards Trading','Al Qusais','Dubai',1],['Sahara Ply and Laminates','Industrial Area 4','Sharjah'],['Gulf Panel Supplies','Mussafah','Abu Dhabi'],['Oakfield MDF Centre','Al Jurf','Ajman']],
  fixtures:[['Aqua Line Bath Gallery','Sheikh Zayed Road','Dubai',1],['Pure Flow Sanitaryware','Al Wasl','Dubai'],['Basin and Brass Showroom','Al Nahda','Sharjah'],['Capital Bath Studio','Al Muroor','Abu Dhabi']],
  flooring:[['Terra Floors and Tiles','Al Quoz','Dubai',1],['Woodgrain Flooring Co','Jebel Ali','Dubai'],['Stone and Tile Depot','Industrial Area 6','Sharjah'],['Plank Works Flooring','Mussafah','Abu Dhabi']],
  stone:[['Calacatta Stone Works','Al Quoz','Dubai',1],['Quartzline Worktops','Ras Al Khor','Dubai'],['Desert Granite Fabrication','Industrial Area 13','Sharjah'],['Marmo Arabia','Mussafah','Abu Dhabi']],
  furniture:[['Majlis and Home Furniture','Al Barsha','Dubai',1],['Cedar Lane Furniture','Al Quoz','Dubai'],['Sofa Atelier UAE','Al Khan','Sharjah'],['Palm Grove Living','Al Reem Island','Abu Dhabi']],
  curtains:[['Drape and Blind House','Al Karama','Dubai',1],['Shade Studio Blinds','JLT','Dubai'],['Silk Fold Curtains','Al Majaz','Sharjah'],['Motion Blinds Abu Dhabi','Al Bateen','Abu Dhabi']],
  paint:[['Finish Lab Painting','Al Quoz','Dubai',1],['Microcement Masters','Dubai Investments Park','Dubai'],['Wallcraft Wallpaper','Al Nahda','Sharjah'],['Colour Coat Contracting','Mussafah','Abu Dhabi']],
  gypsum:[['Ceiling Line Gypsum','Al Qusais','Dubai',1],['Cove and Cornice Works','Al Quoz','Dubai'],['Partition Pro Interiors','Industrial Area 2','Sharjah'],['Acoustic Spaces UAE','Mussafah','Abu Dhabi']],
  smart:[['Homesense Automation','Business Bay','Dubai',1],['Smart Nest Installers','Al Barsha','Dubai'],['Connected Villa Systems','Al Raha','Abu Dhabi'],['Key and Code Security','Al Taawun','Sharjah']],
  appliances:[['Kitchen Tech Appliances','Al Quoz','Dubai',1],['Built-In Living','Umm Suqeim','Dubai'],['Chef Range Gallery','Al Khalidiyah','Abu Dhabi'],['Hob and Hood Centre','Al Nahda','Sharjah']],
  glass:[['Clearview Glass and Aluminium','Al Qusais','Dubai',1],['Frameless Shower Studio','Al Quoz','Dubai'],['Sliding Systems UAE','Industrial Area 10','Sharjah'],['Glazeworks Abu Dhabi','Mussafah','Abu Dhabi']]
 };
 const COL=['#5C1A2E','#2B1B20','#6E5A4B','#3E5A4C','#4A4E69','#7A4B2A'];
 const Y=[12,8,15,6],F=[0,0,0,0],RP=['1 hour','3 hours','a day','2 hours'];
 window.SUPPLIERS=[];let k=0;
 Object.keys(N).forEach(c=>{const info=window.CAT_INFO[c];N[c].forEach((x,i)=>{k++;
  window.SUPPLIERS.push({id:c+'-'+(i+1),cat:c,name:x[0],area:x[1],em:x[2],demo:true,sp:!!x[3],rating:0,rev:0,est:2026-Y[i],reply:RP[i],color:COL[k%COL.length],
   svc:info.t.slice(i%2,i%2+3),head:i===0?info.p:['Supply and installation across the UAE.','Trade and retail prices, quick quotes on WhatsApp.','Site visit and measurement included in the quote.'][i%3]})})});
})();
