/* Founding counter: the real number of professionals live on Decora.
   Update TAKEN when a new studio or designer goes live. */
window.DECORA_FOUNDING={taken:5,total:50};
(function(){
  var f=window.DECORA_FOUNDING,left=f.total-f.taken;
  function run(){
    document.querySelectorAll('.topbar').forEach(function(tb){
      var n=tb.firstChild;
      if(n&&n.nodeType===3&&/Founding studio offer/.test(n.nodeValue)){
        n.nodeValue='Founding offer · '+f.taken+' of '+f.total+' spots taken · '+left+' left with 3 months free';
      }
    });
    var fl=document.getElementById('fLeft'),fb=document.getElementById('fBar');
    if(fl)fl.textContent=left;
    if(fb)fb.style.width=Math.max(4,f.taken/f.total*100)+'%';
  }
  if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',run);else run();
})();
