/* Menú Simuladores del encabezado: abre y cierra con toque o clic (en iPhone el botón no toma foco) */
(function(){var w=document.getElementById('simsw'),b=document.getElementById('simbtn');if(!w||!b)return;
function set(o){w.classList.toggle('open',o);b.setAttribute('aria-expanded',o?'true':'false')}
b.addEventListener('click',function(e){e.preventDefault();e.stopPropagation();set(!w.classList.contains('open'))});
w.querySelectorAll('.sims-menu a').forEach(function(a){a.addEventListener('click',function(){set(false);a.blur();b.blur()})});
document.addEventListener('click',function(e){if(!w.contains(e.target))set(false)});
document.addEventListener('keydown',function(e){if(e.key==='Escape'&&w.classList.contains('open')){set(false);b.focus()}});
})();
