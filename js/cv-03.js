
(function(){
  var w=document.getElementById('navwrap'), b=document.getElementById('menubtn'); if(!w||!b) return;
  var hold=false;
  function set(o){ w.classList.toggle('open',o); b.setAttribute('aria-expanded',o?'true':'false'); }
  // con mouse: se abre al pasar por encima y se queda fijo
  b.addEventListener('pointerenter',function(e){ if(e.pointerType==='mouse' && !hold) set(true); });
  w.addEventListener('pointerleave',function(e){ if(e.pointerType==='mouse') hold=false; });
  // clic en el botón: alterna (si estaba abierto, lo oculta)
  b.addEventListener('click',function(){ var o=!w.classList.contains('open'); set(o); hold=!o; });
  document.addEventListener('keydown',function(e){ if(e.key==='Escape'){ set(false); hold=true; b.focus(); } });
  // en celular, al elegir una sección se cierra el desplegable
  w.querySelectorAll('.nav a').forEach(function(a){ a.addEventListener('click',function(){ if(window.matchMedia('(max-width:760px)').matches) set(false); }); });
})();
