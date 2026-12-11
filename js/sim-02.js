
(function(){var ua=navigator.userAgent,f=/[?&]apk-demo/.test(location.search),app=false;
try{var av=new URLSearchParams(location.search).get('app');if(av){sessionStorage.setItem('cs-app','1');sessionStorage.setItem('cs-appver',av)}if(document.referrer.indexOf('android-app://')===0)sessionStorage.setItem('cs-app','1');app=sessionStorage.getItem('cs-app')==='1'}catch(e){}
if(matchMedia('(display-mode: standalone),(display-mode: fullscreen)').matches)app=true;
if(f||(/Android/i.test(ua)&&!app))document.documentElement.classList.add('is-android');if(app)document.documentElement.classList.add('is-app');})();
