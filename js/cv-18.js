
(function(){
  var last='';
  function send(){
    var gc=window.goatcounter; if(!gc||!gc.count) return;
    var pg=document.querySelector('.page:not([hidden])'), sec=pg?pg.getAttribute('data-page'):'inicio',
        en=document.documentElement.lang==='en', path='/cv/'+(sec==='inicio'?'':sec)+(en?'?lang=en':'');
    if(path===last) return; last=path;
    var o={path:path,title:(sec==='inicio'?'bio':sec)+(en?' (EN)':'')};
    if(!window.__gcQr&&/[?&]qr(=|&|$)/.test(location.search)){o.referrer='QR del CV';window.__gcQr=1;}
    gc.count(o);
  }
  window.__gcSend=send;
  var ps=document.querySelectorAll('.page'), t0;
  var mo=new MutationObserver(function(){clearTimeout(t0);t0=setTimeout(send,300)});
  ps.forEach(function(p){mo.observe(p,{attributes:true,attributeFilter:['hidden']})});
  new MutationObserver(function(){clearTimeout(t0);t0=setTimeout(send,300)}).observe(document.documentElement,{attributes:true,attributeFilter:['lang']});
})();
