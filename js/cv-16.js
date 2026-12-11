
(function(){var now=new Date();document.querySelectorAll('[data-since]').forEach(function(e){var p=e.getAttribute('data-since').split('-'),y=now.getFullYear()-(+p[0]),m=now.getMonth()+1-(+p[1]);if(m<0)y--;e.textContent=y+(e.hasAttribute('data-plus')?'+':'')});var yr=document.getElementById('yr');if(yr)yr.textContent=now.getFullYear();})();
