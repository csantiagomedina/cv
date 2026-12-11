
(function(){
  var tb=document.querySelectorAll('.ptab');
  function sel(k){ tb.forEach(function(b){ var on=b.dataset.p===k; b.setAttribute('aria-selected',on); b.tabIndex=on?0:-1; document.getElementById(b.getAttribute('aria-controls')).hidden=!on; }); }
  tb.forEach(function(b,i){ b.addEventListener('click',function(){ sel(b.dataset.p); });
    b.addEventListener('keydown',function(e){ if(e.key==='ArrowRight'||e.key==='ArrowLeft'){ e.preventDefault(); var n=tb[(i+1)%tb.length]; sel(n.dataset.p); n.focus(); } }); });
})();
