
(function(){
  // evita que la página se muestre dentro de otro sitio (clickjacking)
  // solo en el sitio publicado; así la vista previa (que usa un marco) sigue funcionando
  if(/github\.io$/.test(location.hostname) && window.top!==window.self){ try{ window.top.location.replace(location.href); }catch(e){} }
  var prot='img,svg image,.cert,.cicon,.cpop,.avwrap,.avfull,.banner,.diploma';
  // sin menú del clic derecho en toda la página (deja los campos de texto y el QR)
  document.addEventListener('contextmenu',function(e){ if(e.target.closest('.qr,input,textarea,select,[contenteditable]')) return; e.preventDefault(); });
  document.addEventListener('dragstart',function(e){ if(e.target.closest('.qr')) return; if(e.target.closest('img,.cert,.avwrap,.banner')) e.preventDefault(); });
  document.addEventListener('copy',function(e){ var s=window.getSelection(); if(s && s.anchorNode && s.anchorNode.parentElement && s.anchorNode.parentElement.closest('.cpop,.diploma,.avfull')) e.preventDefault(); });
  // atajos para guardar, ver código fuente o abrir herramientas de desarrollo
  window.addEventListener('keydown',function(e){
    var k=(e.key||'').toLowerCase(), cd=e.code||'', c=e.ctrlKey||e.metaKey, L=function(x){return k===x||cd==='Key'+x.toUpperCase()};
    // F12, Ctrl/Cmd+U (ver código), Ctrl/Cmd+S, Ctrl/Cmd+P, Ctrl+Shift+I/J/C y en Mac Cmd+Opt+U/I/J/C
    if(k==='f12' || (c && !e.altKey && !e.shiftKey && (L('s')||L('u')||L('p'))) || (c && (e.shiftKey||e.altKey) && (L('i')||L('j')||L('c')||L('u')))){ e.preventDefault(); e.stopPropagation(); return false; }
  },true);
})();
