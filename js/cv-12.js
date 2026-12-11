
(function(){
  var D=JSON.parse(document.getElementById('edudata').textContent), dlg=document.getElementById('eviewer');
  if(!dlg) return;
  function open(i){ var d=D[+i]; document.getElementById('ev-img').src=d[0]; document.getElementById('ev-img').alt=d[1]; document.getElementById('ev-title').textContent=d[2];
    if(dlg.showModal) dlg.showModal(); else dlg.setAttribute('open',''); }
  document.addEventListener('click',function(e){ var b=e.target.closest('[data-cert]'); if(b) open(b.dataset.cert); });
  document.getElementById('ev-x').addEventListener('click',function(){ dlg.close(); });
  dlg.addEventListener('click',function(e){ if(e.target===dlg) dlg.close(); });
  var f=document.querySelectorAll('.efil');
  f.forEach(function(b){ b.addEventListener('click',function(){
    f.forEach(function(x){ x.setAttribute('aria-pressed',x===b); });
    document.querySelectorAll('.egroup').forEach(function(g){ g.hidden=!(b.dataset.f==='*'||g.dataset.g===b.dataset.f); });
    document.querySelectorAll('.ecol').forEach(function(c){ c.hidden=![].some.call(c.querySelectorAll('.egroup'),function(g){return !g.hidden;}); });
    document.querySelector('.egroups').style.gridTemplateColumns=(b.dataset.f==='*')?'':'1fr';
  }); });
})();
