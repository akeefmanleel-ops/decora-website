/* Decora: rooms and the work usually quoted in each room. No prices: every professional uses their own.
   Kinds: c = cabinets and panels (India sq ft, Gulf running metre), a = surfaces (sq ft / sq m), l = lengths, n = pieces, j = lump sum, p = points. */
(function(){
const R={
living:`TV unit|c
TV unit back panel|c
TV unit back panel with rafters|c
Rafters for shoe rack|c
Shoe rack|c
Partition|c
Wooden frame with glass shutter|c
Wall mouldings|a
Dining wall mouldings|a
Sofa back panel|c
Wall panelling|c
Display unit|c
Crockery unit|c
Console table|n
Bar unit|c
Mirror with frame|a
Window seating|c
Entrance door panelling|c
Ledge|c
LED profile light|l`,
kitchen:`Base cabinets|c
Wall cabinets|c
Loft, frame and shutter|c
Tall unit|c
Pantry unit|c
Oven and microwave tower|c
Glass shutter cabinet|c
Island|c
Breakfast counter|c
Utility cabinet|c
Countertop, quartz|l
Countertop, granite|l
Backsplash tiles|a
Tandem drawer|n
Bottle pull-out|n
Corner unit fitting|n
Cutlery tray|n
Dustbin holder|n
Sink and tap|n
LED profile light|l
Skirting|l`,
bedroom:`Wardrobe, hinged doors|c
Wardrobe, sliding doors|c
Wardrobe loft|c
Bed with storage|n
Headboard panelling|c
Back panel for bed|c
Side table|n
Dressing unit|c
Dressing mirror|n
Study table|c
Study base unit|c
Study wall unit|c
TV unit|c
Bookshelf|c
Ledge|c
Window seating|c
Wall mouldings|a
Wardrobe light|l`,
kids:`Wardrobe, hinged doors|c
Wardrobe, sliding doors|c
Wardrobe loft|c
Study base unit|c
Study wall unit|c
Study table|c
Bed with storage|n
Bunk bed|n
Panelling behind bed|c
Ledge|c
Bookshelf|c
Toy storage|c
Pin board|a
Wall mouldings|a`,
bath:`Vanity unit|c
Vanity counter|l
Mirror cabinet|c
Mirror with light|n
Shower partition, glass|a
Storage above WC|c
Wall tiles|a
Floor tiles|a
Waterproofing|a
Sanitary fittings|n`,
wardrobe:`Open wardrobe|c
Wardrobe with glass doors|c
Island with drawers|c
Shoe rack|c
Dressing unit|c
Mirror|n
LED profile light|l`,
pooja:`Pooja unit|c
Pooja back panel|c
Pooja door with jali|c
Drawers|n
Bells and brass fittings|j
Back light|l`,
study:`Study table|c
Bookshelf|c
Storage unit|c
Wall panelling|c
Ledge|c
Wall mouldings|a`,
balcony:`Storage unit|c
Seating with storage|c
Decking|a
Vertical garden|a
Washing machine cabinet|c
Ceiling panels|a`,
office:`Reception desk|c
Reception back panel|c
Workstations|n
Manager table|n
Meeting table|n
Storage cabinets|c
Glass partition|a
Gypsum partition|a
Wall panelling|c
Logo sign|j
Carpet tiles|a
Acoustic panels|a`,
shop:`Display shelves|c
Cash counter|c
Wall panelling|c
Shopfront glass|a
Storage cabinets|c
Fitting room|n
Seating|n
Logo sign|j`,
service:`Wallpaper|n
False ceiling, gypsum|a
Peripheral false ceiling with channel|a
Painting|j
Painting, walls and ceiling|a
Electrical work|j
Light points|p
Lights supply and fitting|n
Plumbing work|j
Flooring|a
Tile work|a
Demolition|j
Curtains and blinds|n
Glass work|a
Transportation|j
Installation|j
Deep cleaning|j`,
design:`Site measurement|j
2D layout and furniture plan|j
3D views|n
Working drawings|j
Electrical and lighting drawings|j
Material selection|j
Site visits|n
Project supervision|j`};
const items=Object.fromEntries(Object.entries(R).map(([k,t])=>[k,t.split('\n').map(x=>{const [n,c]=x.split('|');return{n,c}})]));
const rooms=[['Living area','living'],['Dining area','living'],['Foyer','living'],['Majlis','living'],['Kitchen','kitchen'],['Utility','kitchen'],['Master bedroom','bedroom'],['Kids bedroom','kids'],['Guest bedroom','bedroom'],['Bedroom 4','bedroom'],['Bedroom 5','bedroom'],["Maid's room",'bedroom'],['Bathrooms','bath'],['Walk-in wardrobe','wardrobe'],['Study room','study'],['Pooja room','pooja'],['Prayer room','study'],['Balcony','balcony'],['Service work','service']];
const work=[['Reception','office'],['Work area','office'],['Manager cabin','office'],['Meeting room','office'],['Pantry','kitchen'],['Shop floor','shop'],['Store room','shop'],['Bathrooms','bath'],['Service work','service']];
const base=['Living area','Kitchen','Master bedroom'];
const homes=[['Studio',['Living area','Kitchen']],['1 BHK',base],['2 BHK',[...base,'Kids bedroom']],['3 BHK',[...base,'Kids bedroom','Guest bedroom']],['4 BHK',[...base,'Kids bedroom','Guest bedroom','Bedroom 4']],['5 BHK',[...base,'Kids bedroom','Guest bedroom','Bedroom 4','Bedroom 5']],['Villa',['Foyer',...base.slice(0,1),'Dining area',...base.slice(1),'Kids bedroom','Guest bedroom',"Maid's room"]],['One room',[]],['Office',['Reception','Work area','Manager cabin','Meeting room'],1],['Shop',['Shop floor','Store room'],1],['Design only',null]];
const typeOf=n=>{n=String(n||'').toLowerCase();const t=[['service',/service|civil|electric|paint|false ceiling|plumb/],['design',/design (work|only)|drawing/],['kitchen',/kitchen|pantry|utility|laundry/],['kids',/kid|child|son|daughter/],['wardrobe',/walk|closet/],['bath',/bath|toilet|wash|powder/],['bedroom',/bed|maid/],['pooja',/pooja|puja|mandir/],['study',/study|prayer|library/],['balcony',/balcon|terrace|garden/],['office',/office|reception|meeting|cabin|work/],['shop',/shop|store|showroom/]].find(x=>x[1].test(n));return t?t[0]:'living'};
window.QROOMS={items,rooms,work,homes,typeOf};
})();
