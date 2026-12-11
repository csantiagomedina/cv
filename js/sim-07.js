
(function(){if(!document.documentElement.classList.contains('is-app')||!('Notification' in window))return;
var asked=false;function ask(){if(asked||Notification.permission!=='default')return;asked=true;try{var r=Notification.requestPermission();if(r&&r.then)r.then(function(v){if(v==='default')asked=false})}catch(e){asked=false}}
setTimeout(ask,800);['pointerdown','keydown'].forEach(function(t){addEventListener(t,ask,{passive:true})});})();
