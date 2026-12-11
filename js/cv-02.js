
  const now = new Date(), y = now.getFullYear();
  const yrs = (yy, mm) => Math.floor(((y - yy) * 12 + (now.getMonth() + 1 - mm)) / 12);
  document.getElementById('yRedes').textContent = yrs(2015, 4) + '+';
  document.getElementById('yCard').textContent  = yrs(2009, 10) + '+';
  document.getElementById('yr').textContent = y;
  const root=document.documentElement, KEY='cs-theme';
  function applyTheme(m){ if(m==='system') root.removeAttribute('data-theme'); else root.setAttribute('data-theme',m);
    document.querySelectorAll('.theme button').forEach(b=>b.setAttribute('aria-pressed',b.dataset.t===m)); }
  let saved='system'; try{ saved=localStorage.getItem(KEY)||'system'; }catch(e){}
  applyTheme(saved);
  document.querySelectorAll('.theme button').forEach(b=>b.addEventListener('click',()=>{ applyTheme(b.dataset.t); try{ localStorage.setItem(KEY,b.dataset.t); }catch(e){} }));
  const th=document.querySelector('.theme');
  th.addEventListener('click',e=>{ if(e.target===th) th.classList.toggle('open'); else setTimeout(()=>th.classList.remove('open'),400); });
  document.addEventListener('click',e=>{ if(!th.contains(e.target)) th.classList.remove('open'); });
