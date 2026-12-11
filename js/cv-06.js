
(function(){
  var b=document.getElementById('qrdl'); if(!b) return;
  b.addEventListener('click',function(){
    try{
      var en=document.documentElement.lang==='en', f=en?'CV-Carlos-Santiago-EN.pdf':'CV-Carlos-Santiago.pdf';
      var l=document.createElement('a'); l.href='docs/'+f; l.download=f; document.body.appendChild(l); l.click();
      setTimeout(function(){ l.remove(); },1000);
    }catch(err){}
  });
})();
