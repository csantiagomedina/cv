
(function(){
  var tabs=document.querySelectorAll('.etab:not(.ptab)');
  function sel(k,focus){ tabs.forEach(function(b){ var on=b.dataset.t===k; b.setAttribute('aria-selected',on); b.tabIndex=on?0:-1; document.getElementById(b.getAttribute('aria-controls')).hidden=!on; if(on&&focus) b.focus(); }); }
  tabs.forEach(function(b,i){
    b.addEventListener('click',function(){ sel(b.dataset.t); });
    b.addEventListener('keydown',function(e){ if(e.key==='ArrowRight'||e.key==='ArrowLeft'){ e.preventDefault(); sel(tabs[(i+(e.key==='ArrowRight'?1:tabs.length-1))%tabs.length].dataset.t,true); } });
  });
  function fromHash(){ if(location.hash==='#certificaciones'){ document.querySelector('a[data-nav=educacion]').click(); sel('edu'); } }
  window.addEventListener('hashchange',fromHash); fromHash();
})();
