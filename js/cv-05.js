
(function(){
  var pages=document.querySelectorAll('.page'), links=document.querySelectorAll('[data-nav]');
  var names=Array.prototype.map.call(pages,function(p){return p.dataset.page;});
  function show(h,push){
    if(names.indexOf(h)<0) h='inicio';
    pages.forEach(function(p){ p.hidden=p.dataset.page!==h; });
    links.forEach(function(a){ if(a.dataset.nav===h) a.setAttribute('aria-current','page'); else a.removeAttribute('aria-current'); });
    if(push){ try{ history.pushState({p:h},'','#'+h); }catch(e){} }
    window.scrollTo(0,0);
    document.dispatchEvent(new Event('pagechange'));
  }
  document.querySelectorAll('a[href^="#"]').forEach(function(a){
    var h=a.getAttribute('href').slice(1);
    if(names.indexOf(h)<0) return;
    a.addEventListener('click',function(e){ e.preventDefault(); show(h,true); });
  });
  window.addEventListener('popstate',function(){ show((location.hash||'#inicio').slice(1),false); });
  window.addEventListener('hashchange',function(){ show((location.hash||'#inicio').slice(1),false); });
  show((location.hash||'#inicio').slice(1),false);
})();
