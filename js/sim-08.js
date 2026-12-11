
(function(){if(!document.documentElement.classList.contains('is-app')||!history.pushState)return;
/* Chrome ignora las entradas de historial creadas sin interacción del usuario,
   por eso se arma solo después de un toque. Primer atrás: aviso; segundo atrás: sale. */
var toast=document.getElementById('backtoast'),armed=false,tt;
function arm(){if(armed)return;try{history.pushState({casmBack:1},'');armed=true}catch(e){}}
['pointerdown','keydown'].forEach(function(t){addEventListener(t,arm,{passive:true})});
addEventListener('popstate',function(){if(!armed)return;armed=false;
  toast.classList.add('on');clearTimeout(tt);tt=setTimeout(function(){toast.classList.remove('on')},2200)});
})();
