/* Decora: ready item lists for quotations. No prices on purpose: every professional uses their own.
   Each line: name | specification | how it is measured (a = width x height, l = length, or a unit name). */
(function(){
const T=[
['Design work',`Site measurement|Measured survey of every wall|job
Layout design|Furniture layouts and zoning|job
Mood boards|Design direction, colours and references|job
3D views|Realistic room views|view
Detailed drawings|Plans, elevations, sections and joinery details|job
Lighting, power, plumbing and AC drawings|For the contractor to follow|job
Material selection|Samples and finish list for approval|job
Purchase coordination|Supplier follow-up|job
Site visits|Checks and reports during the work|visit
Approval drawings|Building or authority submission, fees not included|job
Site protection|Floors, doors and common areas|job
Waste removal and final cleaning||job`],
['Living and dining',`Entrance console||no.
Shoe cabinet||no.
TV wall panelling|Panels, backing and cable access|a
TV unit|Storage, drawers and service access|l
Wall panelling|Wood, veneer or laminate|a
Display cabinet|Glass doors, shelves and lights|no.
Dining sideboard||no.
Bar or crockery unit||no.
Partition or screen|Wood or metal|a
Mirror|Mirror, backing and edge|a`],
['Kitchen',`Base cabinets|18 mm board, soft-close hinges|l
Wall cabinets|18 mm board, soft-close hinges|l
Tall pantry unit|Full height with fittings|no.
Oven tower|Full height|no.
Glass crockery cabinet|Frame, glass, shelves and light|no.
Island|Cabinets, side panels and services|no.
Worktop|Quartz or stone, 20 mm|l
Backsplash|Tile or stone, with edge finish|a
Drawer systems|Soft close|no.
Pull-out fittings|Spice, bottle, waste or pantry|no.
Sink and tap||set
Appliance fitting|Hob, hood, oven and fridge|job
Utility cabinets||l
Under-cabinet lighting|LED profile, driver and wiring|l
Plinth and filler panels||l
Delivery and installation|Fitting, levelling and cleaning|job`],
['Bedroom',`Hinged wardrobe|18 mm board, inside fittings|a
Sliding wardrobe|18 mm board, sliding system|a
Drawers and accessories|Slides, rails and organisers|no.
Headboard wall|Upholstered or wood panels|a
Bed frame||no.
Bedside units||no.
Dressing table|Drawers and top|no.
Dressing mirror|With frame or light|no.
Study desk|Top, storage and cable access|no.
Bookshelves||l
Window seat|Storage and cushion|l
Wardrobe lighting|LED strip with sensor|set`],
['Bathroom',`Removal of old fixtures and tiles||job
Waterproofing|With flood test|a
Wall tiles||a
Floor tiles|Anti-slip, sloped to drain|a
Vanity cabinet|Moisture-resistant board|no.
Vanity top|Stone or quartz with basin cut-out|l
Basin and mixer||set
WC|With seat and cistern|no.
Shower set||set
Shower glass|Tempered glass and fittings|a
Bathroom mirror||no.
Accessories|Rails, hooks and holders|set
Plumbing and drainage||job
Exhaust fan||no.`],
['Civil and finishes',`Demolition||a
Block wall|With plaster|a
Gypsum partition||a
Gypsum ceiling|Frame, board and joints|a
Ceiling cove|For hidden lighting|l
Floor levelling||a
Floor tiles|Tile, adhesive and grout|a
Stone or marble floor|Laying and polishing|a
Wood flooring|With underlay and trims|a
Skirting||l
Wall preparation|Repair, skim coat and primer|a
Wall and ceiling paint||a
Wallpaper||a
Doors and frames|With hardware|no.`],
['Electrical, plumbing and AC',`Electrical first fix|Conduits, boxes and cables|point
Switches and sockets||point
Lighting points|Wiring and switch|point
Downlights||no.
Pendant and wall lights||no.
LED strips and profiles|With driver and diffuser|l
Distribution board changes||job
Data and TV points||point
Smart controls|Set-up and testing|job
Water supply lines||l
Drainage lines||l
AC grilles||no.
AC duct changes||job
Testing and handover||job`],
['Furniture and decor',`Sofa||no.
Dining table||no.
Dining chairs||no.
Coffee and side tables||no.
Bed and mattress||no.
Accent chairs||no.
Rugs||no.
Curtains and blinds|Fabric, lining and track|l
Decor and artwork||job
Kitchen appliances||set
Delivery and assembly||job`]];
window.QTPL={sections:T.map(([name,t])=>({name,items:t.split('\n').map(x=>{const [n,s,u]=x.split('|');return{n,s,m:u==='a'?'area':u==='l'?'len':'qty',u:u.length>1?u:''}})})),
 start:[['design','Design only','Drawings and 3D views, no building work',['Design work']],['kitchen','Kitchen','Cabinets, worktop, fittings and installation',['Kitchen']],['wardrobe','Wardrobes and bedrooms','Wardrobes, beds and study areas',['Bedroom']],['full','Full home','Choose the rooms you need',null],['blank','Empty quote','Type everything yourself',[]]]};
})();
