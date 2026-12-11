
(function(){var w=document.querySelector('.avwrap');if(!w)return;var f=w.querySelector('.avfull'),im=f&&f.querySelector('img'),bio=document.querySelector('.hbio');if(!im||!bio)return;
function fit(){f.classList.remove('avc');f.style.left='';var r=w.getBoundingClientRect(),bioL=bio.getBoundingClientRect().left,ratio=(im.naturalWidth/im.naturalHeight)||.47,H=Math.min(400,innerHeight*.6),pt=r.top-6,FR=14,sib=[];
 Array.prototype.forEach.call(w.parentNode.children,function(c){if(c!==w&&!c.contains(w))sib.push(c)});
 var boxes=[];sib.forEach(function(c){var tw=document.createTreeWalker(c,NodeFilter.SHOW_TEXT|NodeFilter.SHOW_ELEMENT);var n;while(n=tw.nextNode()){if(n.nodeType===3){if(!n.textContent.trim())continue;var rg=document.createRange();rg.selectNodeContents(n);Array.prototype.forEach.call(rg.getClientRects(),function(q){boxes.push(q)})}else if(/^(svg|img)$/i.test(n.tagName)||n.classList.contains('pill')){boxes.push(n.getBoundingClientRect())}}});
 var tb=document.querySelector('.top'),pt=Math.max(pt-16,(tb?tb.getBoundingClientRect().bottom:0)+10),cands=[r.right+8];boxes.forEach(function(q){if(q.right>r.right)cands.push(q.right+8)});
 var best=[0,0];cands.forEach(function(L){var h=Math.min(H,(bioL-14-L-FR)/ratio);boxes.forEach(function(q){if(q.right>L&&q.bottom>pt)h=Math.min(h,q.top-8-pt-FR)});if(h>best[0])best=[h,L]});
 if(innerWidth>760&&best[0]>=200){f.style.left=(best[1]-r.left)+'px';f.style.setProperty('top',(pt-r.top)+'px','important');f.style.setProperty('--avh',Math.floor(best[0])+'px')}
 else{f.classList.add('avc');f.style.removeProperty('top');f.style.setProperty('--avh',Math.min(H,r.height-8)+'px')}}
w.addEventListener('mouseenter',fit);w.addEventListener('focus',fit);addEventListener('resize',fit);fit();})();
