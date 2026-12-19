/* Service worker de CASMITPro / CV de Carlos Santiago: permite instalar la app y abrirla sin conexión */
const CACHE='casmitpro-v40';
const CORE=['./','index.html','site.webmanifest','icon-192.png','icon-512.png','icon-maskable-512.png','favicon-32.png','apple-touch-icon.png','js/cv-01.js?v=28a73a14','js/cv-02.js?v=397ade66','js/cv-03.js?v=c2d0d01d','js/cv-04.js?v=db3193ec','js/cv-05.js?v=64b2517c','js/cv-06.js?v=eaf7567f','js/cv-07.js?v=b10668ac','js/cv-08.js?v=75a11da4','js/cv-09.js?v=5ccd7cfe','js/cv-10.js?v=897e6899','js/cv-11.js?v=75a11da4','js/cv-12.js?v=71ff9019','js/cv-13.js?v=b93d51f5','js/cv-14.js?v=68c5c69a','js/cv-15.js?v=a121bd9b','js/cv-16.js?v=5ecba313','js/cv-17.js?v=3559c427','js/cv-18.js?v=ae18944c','js/cv-19.js?v=1715347c','js/cv-20.js?v=fb653b31','js/cv-21.js?v=b15c5685','js/cv-gc.js?v=fa9c50d2'];
self.addEventListener('install',e=>{e.waitUntil(caches.open(CACHE).then(c=>c.addAll(CORE.map(u=>new Request(u,{cache:'reload'})))).catch(()=>{}));self.skipWaiting()});
self.addEventListener('activate',e=>{e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x!==CACHE).map(x=>caches.delete(x)))).then(()=>self.clients.claim()))});
self.addEventListener('fetch',e=>{
  const r=e.request; if(r.method!=='GET')return;
  const u=new URL(r.url); if(u.origin!==location.origin||u.pathname.endsWith('.apk'))return;
  if(r.mode==='navigate'){ // páginas: primero la red, si no hay conexión usar la copia
    e.respondWith(fetch(r).then(res=>{const cp=res.clone();caches.open(CACHE).then(c=>c.put(r,cp));return res}).catch(()=>caches.match(r).then(m=>m||caches.match('index.html'))));
    return;
  }
  e.respondWith(caches.match(r).then(m=>m||fetch(r).then(res=>{if(res.ok){const cp=res.clone();caches.open(CACHE).then(c=>c.put(r,cp))}return res})));
});
