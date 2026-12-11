
document.querySelectorAll('.etab .cnt').forEach(function(c){ var n=document.getElementById(c.dataset.c).querySelectorAll('.edu-item').length; c.textContent=n; c.setAttribute('aria-label',n+' elementos'); });
