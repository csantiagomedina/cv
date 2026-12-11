/* Envía la visita a GoatCounter cuando cargue js/count.v4.js (antes era onload en la etiqueta) */
(function(){var s=document.querySelector('script[data-goatcounter]');
function go(){window.goatcounter&&goatcounter.count({path:'/cv/simulador/',title:'simulador CCNA'})}
if(window.goatcounter&&window.goatcounter.count)go();else if(s)s.addEventListener('load',go);})();
