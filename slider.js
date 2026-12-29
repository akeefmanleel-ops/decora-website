/* Moving photo rows (.hs[data-auto] > .hs-t). The row drifts by itself, but the visitor's finger always wins:
   while they touch it, and until the row has been still for 3 seconds, this script never moves it. */
window.decoraSlide=function(h){
  var t=h.querySelector('.hs-t'),n=t.children.length;
  if(n<3||h.dataset.on||matchMedia('(prefers-reduced-motion: reduce)').matches)return;
  h.dataset.on=1;
  var one=[].slice.call(t.children);
  var sets=n>15?3:5,mid=(sets-1)/2; // short rows get more copies
  for(var c=1;c<sets;c++)one.forEach(function(e){var k=e.cloneNode(true);k.setAttribute('aria-hidden','true');k.tabIndex=-1;t.appendChild(k)});
  h.classList.add('auto');
  var x=0,last=-1,still=0,touch=false,hover=false,seen=false;
  function size(){return t.children[n].offsetLeft-t.children[0].offsetLeft} // exact length of one set of photos
  function put(v){x=v;h.scrollLeft=v;last=h.scrollLeft}
  function busy(){still=Date.now()+3000}
  h.addEventListener('touchstart',function(){touch=true;busy()},{passive:true});
  ['touchend','touchcancel'].forEach(function(e){h.addEventListener(e,function(){touch=false;busy();clearTimeout(idle);idle=setTimeout(centre,180)},{passive:true})});
  h.addEventListener('wheel',busy,{passive:true});h.addEventListener('focusin',busy);
  h.addEventListener('pointerenter',function(e){if(e.pointerType==='mouse')hover=true});
  h.addEventListener('pointerleave',function(e){if(e.pointerType==='mouse'){hover=false;busy()}});
  var idle;
  function centre(){ // once the row has fully stopped, go back to the same photo in the middle set, so it never runs out on either side
    if(touch)return;var s=size(),v=h.scrollLeft;if(s>0&&(v<s*(mid-.5)||v>=s*(mid+.75)))put(mid*s+(v%s))}
  h.addEventListener('scroll',function(){if(Math.abs(h.scrollLeft-last)<=1.5)return;busy();clearTimeout(idle);idle=setTimeout(centre,180)},{passive:true}); // moved by the visitor, or still gliding
  if('IntersectionObserver' in window)new IntersectionObserver(function(e){seen=e[e.length-1].isIntersecting}).observe(h);else seen=true;
  put(mid*size()); // start in the middle set, so there are photos on both sides
  (function step(){
    if(seen&&!touch&&!hover&&Date.now()>still){
      if(Math.abs(h.scrollLeft-last)>1.5)x=h.scrollLeft; // carry on from where the visitor left it
      var s=size();if(s>0){x+=0.45;while(x>=(mid+1)*s)x-=s;while(x<mid*s)x+=s;put(x)}
    }
    requestAnimationFrame(step)})();
};
document.querySelectorAll('.hs[data-auto]').forEach(window.decoraSlide);
