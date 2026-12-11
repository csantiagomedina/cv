
(function(){var s=document.querySelector('.soc'),t=document.querySelector('.theme');
s.addEventListener('click',function(e){if(e.target===s){s.classList.toggle('open');t&&t.classList.remove('open')}});
document.addEventListener('click',function(e){if(!s.contains(e.target))s.classList.remove('open')});})();
