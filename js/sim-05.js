
(function(){var root=document.documentElement,KEY='cs-theme';
function applyTheme(m){if(m==='system')root.removeAttribute('data-theme');else root.setAttribute('data-theme',m);document.querySelectorAll('.theme button').forEach(function(b){b.setAttribute('aria-pressed',b.dataset.t===m)})}
var saved='system';try{saved=localStorage.getItem(KEY)||'system'}catch(e){}applyTheme(saved);
document.querySelectorAll('.theme button').forEach(function(b){b.addEventListener('click',function(){applyTheme(b.dataset.t);try{localStorage.setItem(KEY,b.dataset.t)}catch(e){}})});
var th=document.querySelector('.theme');
th.addEventListener('click',function(e){if(e.target===th)th.classList.toggle('open');else setTimeout(function(){th.classList.remove('open')},400)});
document.addEventListener('click',function(e){if(!th.contains(e.target))th.classList.remove('open')});})();
