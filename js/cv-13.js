
(function(){
var svg=document.getElementById('dc-svg');if(!svg)return;
var NS='http://www.w3.org/2000/svg',reduce=window.matchMedia&&matchMedia('(prefers-reduced-motion: reduce)').matches;
function mk(t,a,p){var e=document.createElementNS(NS,t);for(var k in a)e.setAttribute(k,a[k]);if(p)p.appendChild(e);return e}
function $(i){return document.getElementById(i)}
var gZ=mk('g',{},svg),gL=mk('g',{},svg),gF=mk('g',{},svg),gT=mk('g',{},svg),gB=mk('g',{},svg),gP=mk('g',{},svg),gN=mk('g',{},svg);

/* ---------- equipos ---------- */
var AX=450,BX=950,NY=200,SY=420,SX=[205,535,865,1195],ZB=536,FY=650,DY=785,WY=785;
var N=[
 {id:'a',k:'n',x:AX,y:NY,n:'N9K-A · primario',m:'NEXUS 9000',t:'N9K-A · Nexus 9000 primario',r:'Switch primario del vPC domain 10. Recibe un miembro de cada port-channel LACP y comparte con N9K-B el estado de los vPC.',
  rows:[['vPC domain','10 · role primary'],['Peer-link','Po1 · Eth1/53-54 · 2×100 Gb'],['Keepalive','mgmt0 · 192.168.255.1/30'],['Puertos vPC','Po10, Po20, Po30, Po40, Po41']]},
 {id:'b',k:'n',x:BX,y:NY,n:'N9K-B · secundario',m:'NEXUS 9000',t:'N9K-B · Nexus 9000 secundario',r:'Switch secundario del vPC domain 10. Si se pierde el peer-link y el keepalive sigue arriba, suspende sus puertos vPC para evitar un split-brain.',
  rows:[['vPC domain','10 · role secondary'],['Peer-link','Po1 · Eth1/53-54 · 2×100 Gb'],['Keepalive','mgmt0 · 192.168.255.2/30'],['Puertos vPC','Po10, Po20, Po30, Po40, Po41']]},
 {id:'hci',k:'v',x:SX[0],y:SY,n:'HCI-01',sub:'Nutanix',po:'Po10 · vPC 10',z:'HIPERCONVERGENCIA',t:'HCI-01 · Hiperconvergencia',r:'Clúster Nutanix con un enlace a cada Nexus en un solo port-channel LACP y dos puertos FC hacia la SAN.',
  rows:[['Port-channel','Po10 · LACP activo · vPC 10'],['Miembros','Eth1/1 → N9K-A · Eth1/1 → N9K-B'],['Ancho de banda','2×25 Gb activo-activo'],['SAN','FC 32 Gb → SAN-A y SAN-B']]},
 {id:'pwr',k:'v',x:SX[1],y:SY,n:'PWR-01',sub:'IBM Power',po:'Po20 · vPC 20',z:'MISIÓN CRÍTICA',t:'PWR-01 · Misión crítica',r:'Servidor IBM Power de misión crítica con doble conexión en port-channel LACP y dos puertos FC hacia la SAN.',
  rows:[['Port-channel','Po20 · LACP activo · vPC 20'],['Miembros','Eth1/2 → N9K-A · Eth1/2 → N9K-B'],['Ancho de banda','2×25 Gb activo-activo'],['SAN','FC 32 Gb → SAN-A y SAN-B']]},
 {id:'bk',k:'v',x:SX[2],y:SY,n:'BKP-01',sub:'Veritas',po:'Po30 · vPC 30',z:'BACKUP',t:'BKP-01 · Backup',r:'Servidor de respaldo Veritas con doble conexión en port-channel LACP y dos puertos FC hacia la SAN: ve los discos de STG-01 y respalda los volúmenes de HCI-01 y PWR-01.',
  rows:[['Port-channel','Po30 · LACP activo · vPC 30'],['Miembros','Eth1/3 → N9K-A · Eth1/3 → N9K-B'],['Ancho de banda','2×25 Gb activo-activo'],['SAN','FC 32 Gb → SAN-A y SAN-B']]},
 {id:'adc',k:'v',x:1100,y:SY,n:'ADC-01',sub:'Citrix · activo',po:'Po40 · vPC 40',z:'BALANCEADORES',t:'ADC-01 · Citrix activo',r:'Citrix NetScaler activo: tiene la VIP, recibe a los clientes y reparte las peticiones entre los servidores web como reverse proxy.',
  rows:[['Port-channel','Po40 · LACP activo · vPC 40'],['Miembros','Eth1/4 → N9K-A · Eth1/4 → N9K-B'],['VIP','10.20.0.10 · HTTPS 443'],['Alta disponibilidad','Activo · par HA con ADC-02'],['Modo','Reverse proxy · round robin']]},
 {id:'adc2',k:'v',x:1290,y:SY,n:'ADC-02',sub:'Citrix · pasivo',po:'Po41 · vPC 41',t:'ADC-02 · Citrix pasivo',r:'Citrix NetScaler pasivo: sincroniza la configuración y las sesiones con ADC-01 y toma la VIP si el activo falla.',
  rows:[['Port-channel','Po41 · LACP activo · vPC 41'],['Miembros','Eth1/5 → N9K-A · Eth1/5 → N9K-B'],['Alta disponibilidad','Pasivo · toma la VIP si falla ADC-01'],['Sincronización','Configuración y sesiones con ADC-01']]},
 {id:'sana',k:'f',x:455,y:FY,side:'L',n:'SAN-A',sub:'Fabric A · FC 32 Gb',t:'SAN-A · Switch SAN fabric A',r:'Switch Fibre Channel del fabric A. Lleva el I/O de HCI-01, PWR-01 y BKP-01 hacia la controladora A de STG-01.',
  rows:[['Fabric','A · VSAN 10'],['Velocidad','FC 32 Gb'],['Conecta a','HCI-01, PWR-01, BKP-01, STG-01 controladora A']]},
 {id:'sanb',k:'f',x:615,y:FY,side:'R',n:'SAN-B',sub:'Fabric B · FC 32 Gb',t:'SAN-B · Switch SAN fabric B',r:'Switch Fibre Channel del fabric B. Lleva el I/O de HCI-01, PWR-01 y BKP-01 hacia la controladora B de STG-01.',
  rows:[['Fabric','B · VSAN 20'],['Velocidad','FC 32 Gb'],['Conecta a','HCI-01, PWR-01, BKP-01, STG-01 controladora B']]},
 {id:'stg',k:'d',x:535,y:DY,n:'STG-01',sub:'HPE Alletra / 3PAR',z:'ALMACENAMIENTO',t:'STG-01 · Almacenamiento',r:'Arreglo de discos HPE Alletra / 3PAR con dos controladoras, una por fabric. Con multipath, si cae un fabric el I/O sigue por el otro.',
  rows:[['Controladoras','A → SAN-A · B → SAN-B'],['Protocolo','Fibre Channel 32 Gb'],['Multipath','Activo-activo (ALUA)']]},
 {id:'swlb',k:'s',x:1195,y:FY,side:'R',n:'SW-WEB01',sub:'Granja web',t:'SW-WEB01 · Switch de la granja web',r:'Switch de acceso de los servidores web que están detrás del par Citrix.',
  rows:[['Conecta a','ADC-01, ADC-02, WEB-01, WEB-02, WEB-03'],['Segmento','10.20.10.0/24']]},
 {id:'w1',k:'v',x:1065,y:WY,n:'WEB-01',sub:'10.20.10.11',t:'WEB-01 · Servidor web',r:'Backend del pool web de ADC-01.',rows:[['IP','10.20.10.11'],['Pool','web-pool · HTTPS 443'],['Health check','HTTP 200']]},
 {id:'w2',k:'v',x:1195,y:WY,n:'WEB-02',sub:'10.20.10.12',t:'WEB-02 · Servidor web',r:'Backend del pool web de ADC-01.',rows:[['IP','10.20.10.12'],['Pool','web-pool · HTTPS 443'],['Health check','HTTP 200']]},
 {id:'w3',k:'v',x:1325,y:WY,n:'WEB-03',sub:'10.20.10.13',t:'WEB-03 · Servidor web',r:'Backend del pool web de ADC-01.',rows:[['IP','10.20.10.13'],['Pool','web-pool · HTTPS 443'],['Health check','HTTP 200']]}
];
var P={},SI={hci:0,pwr:1,bk:2,adc:3,adc2:4};N.forEach(function(n){P[n.id]=n});

/* ---------- enlaces ---------- */
function port(nx,id){return [(nx==='a'?AX:BX)-72+36*SI[id],NY+30]}
function att(id,nx){return [P[id].x+(nx==='a'?-8:8),SY-22]}
function bot(id,dx){return [P[id].x+dx,ZB]}                       /* salida por el borde inferior del cuadro del servidor */
function top(id,dx){var n=P[id];return [n.x+(dx||0),n.y-(n.k==='d'?25:n.k==='v'?22:24)]}
function btm(id,dx){var n=P[id];return [n.x+(dx||0),n.y+24]}
var LK=[],lkEl={};
['hci','pwr','bk','adc','adc2'].forEach(function(id){['a','b'].forEach(function(nx){LK.push({id:id+'-'+nx,nx:nx,s:id,p:[port(nx,id),att(id,nx)]})})});
LK.push({id:'peer1',peer:1,tr:1,p:[[AX+100,NY-10],[BX-100,NY-10]]},{id:'peer2',peer:1,tr:1,p:[[AX+100,NY+2],[BX-100,NY+2]]},{id:'ka',ka:1,p:[[AX+100,NY+18],[BX-100,NY+18]]});
/* SAN: cada servidor a los dos fabrics, y cada fabric a su controladora */
LK.push({id:'hci-sana',fab:'a',p:[bot('hci',-10),top('sana',-14)]},{id:'hci-sanb',fab:'b',p:[bot('hci',10),top('sanb',-14)]},
 {id:'pwr-sana',fab:'a',p:[bot('pwr',-10),top('sana',0)]},{id:'pwr-sanb',fab:'b',p:[bot('pwr',10),top('sanb',0)]},
 {id:'bk-sana',fab:'a',p:[bot('bk',-10),top('sana',14)]},{id:'bk-sanb',fab:'b',p:[bot('bk',10),top('sanb',14)]},
 {id:'sana-stg',fab:'a',p:[btm('sana'),top('stg',-22)]},{id:'sanb-stg',fab:'b',p:[btm('sanb'),top('stg',22)]});
/* granja web detrás del Citrix */
LK.push({id:'ha',ha:1,p:[[1117,SY],[1273,SY]]},{id:'adc-sw',p:[bot('adc',0),top('swlb',-10)]},{id:'adc2-sw',p:[bot('adc2',0),top('swlb',10)]},{id:'sw-w1',w:'w1',p:[btm('swlb',-12),top('w1')]},{id:'sw-w2',w:'w2',p:[btm('swlb'),top('w2')]},{id:'sw-w3',w:'w3',p:[btm('swlb',12),top('w3')]});
LK.forEach(function(l){lkEl[l.id]=mk('path',{d:'M'+l.p.map(function(q){return q.join(',')}).join(' L'),class:'link'+(l.tr?' trunk':'')+(l.ka?' ka':'')},gL)});

/* ---------- etiquetas ---------- */
var LB=[['Peer-link · Po1 · 2×100 Gb',700,NY-18,'middle','--zp'],['Keepalive · mgmt0',700,NY+36,'middle','--zp'],['VIP 10.20.0.10 · reverse proxy',1132,596,'end',''],['HA · sync',1195,SY-8,'middle','--za']],lbEl=[];
LB.forEach(function(b){var t=mk('text',{x:b[1],y:b[2],class:'lbl','text-anchor':b[3]},gB);t.textContent=b[0];lbEl.push({el:t,f:b[4]})});

/* ---------- iconos ---------- */
var ndEl={};
function txt(g,x,y,cls,s,a,st){var t=mk('text',{x:x,y:y,class:cls,'text-anchor':a||'middle'},g);if(st)t.setAttribute('style',st);t.textContent=s;return t}
function icon(n,g){var x=n.x,y=n.y;
 if(n.k==='n'){mk('rect',{x:x-100,y:y-30,width:200,height:60,rx:8,class:'ic'},g);
  mk('path',{class:'gl',d:'M'+(x-16)+','+(y-12)+' h24 l-5,-5 m5,5 l-5,5 M'+(x+16)+','+(y+2)+' h-24 l5,-5 m-5,5 l5,5'},g);
  for(var i=0;i<8;i++)mk('rect',{x:x-86+i*10,y:y+14,width:7,height:6,rx:1.5,class:'port'},g);
  for(var j=0;j<8;j++)mk('rect',{x:x+9+j*10,y:y+14,width:7,height:6,rx:1.5,class:'port'},g);
  txt(g,x-56,y-6,'model',n.m);txt(g,x,y-40,'nm',n.n,'','font-size:13px');return}
 if(n.k==='s'||n.k==='f'){mk('rect',{x:x-26,y:y-24,width:52,height:48,rx:8,class:'ic'},g);
  if(n.k==='s')mk('path',{class:'gl',d:'M'+(x-14)+','+(y-8)+' h22 l-5,-5 m5,5 l-5,5 M'+(x+14)+','+(y+8)+' h-22 l5,-5 m-5,5 l5,5'},g);
  else{txt(g,x,y+5,'dnsx','FC','','font-size:15px');mk('path',{class:'gl',d:'M'+(x-14)+','+(y+13)+' h28'},g)}}
 else if(n.k==='d'){mk('rect',{x:x-46,y:y-25,width:92,height:50,rx:6,class:'ic'},g);
  for(var r=0;r<3;r++){mk('path',{class:'gl',d:'M'+(x-34)+','+(y-13+r*13)+' h52'},g);mk('circle',{cx:x+30,cy:y-13+r*13,r:2.6,class:'port'},g)}}
 else{mk('rect',{x:x-17,y:y-22,width:34,height:44,rx:4,class:'ic'},g);mk('path',{class:'gl',d:'M'+(x-9)+','+(y-12)+' h18 M'+(x-9)+','+(y-4)+' h18 M'+(x-9)+','+(y+4)+' h18'},g)}
 var h=n.k==='d'?25:n.k==='v'?22:24;
 if(n.side){var sx=n.side==='L'?x-36:x+36,an=n.side==='L'?'end':'start';txt(g,sx,y-2,'nm',n.n,an,'font-size:12px;text-anchor:'+an);txt(g,sx,y+13,'zs',n.sub,an);return}
 txt(g,x,y+h+18,'nm',n.n,'','font-size:12px');if(n.sub)txt(g,x,y+h+33,'zs',n.sub);if(n.po)txt(g,x,y+h+49,'lbl k',n.po)}
N.forEach(function(n){var g=mk('g',{class:'node',tabindex:'0',role:'button','aria-label':n.t+'. Ver detalles.'},gN);icon(n,g);
 g.addEventListener('click',function(){select(n.id)});g.addEventListener('keydown',function(e){if(e.key==='Enter'||e.key===' '){e.preventDefault();select(n.id)}});ndEl[n.id]=g});

/* ---------- zonas (se dibujan cuando el diagrama está visible) ---------- */
var zDone=false;
function zone(ids,extra,fill,title,bottom,y2f){var x1=1e9,y1=1e9,x2=-1e9,y2=-1e9;
 ids.map(function(i){return ndEl[i]}).concat(extra).forEach(function(e){var b=e.getBBox();x1=Math.min(x1,b.x);y1=Math.min(y1,b.y);x2=Math.max(x2,b.x+b.width);y2=Math.max(y2,b.y+b.height)});
 var p=14;x1-=p;x2+=p;y1-=p+(bottom?0:28);y2+=p+(bottom?24:0);if(y2f)y2=y2f;
 var t=mk('text',{x:(x1+x2)/2,y:bottom?y2-11:y1+20,class:'zt','text-anchor':'middle'},gT);t.textContent=title;
 var need=t.getBBox().width+24;if(need>x2-x1){var d=(need-(x2-x1))/2;x1-=d;x2+=d}
 var r=mk('rect',{x:x1,y:y1,width:x2-x1,height:y2-y1,rx:10,class:'zone'},gZ);r.style.fill='var('+fill+')';return r}
function drawZones(){if(zDone)return;if(!svg.getBBox().width)return;zDone=true;
 lbEl.forEach(function(o){var t=o.el,b=t.getBBox(),r=mk('rect',{x:b.x-4,y:b.y-1,width:b.width+8,height:b.height+2,rx:3});t.parentNode.insertBefore(r,t);r.style.fill=o.f?'var('+o.f+')':'var(--card)'});
 zone(['a','b'],[lbEl[0].el,lbEl[1].el],'--zp','vPC DOMAIN 10 · SWITCH LÓGICO ÚNICO');
 ['hci','pwr','bk'].forEach(function(id){zone([id],[],'--za',P[id].z,true,ZB)});
 zone(['adc','adc2'],[lbEl[3].el],'--za','BALANCEADORES',true,ZB);
 zone(['sana','sanb'],[],'--zisp','SAN FC',true);
 zone(['stg'],[],'--za','ALMACENAMIENTO',true);
 zone(['w1','w2','w3'],[],'--za','GRANJA WEB · BACKENDS',true)}

/* ---------- escenarios ---------- */
function C(id){return [P[id].x,P[id].y]}
function lerp(a,b,k){return [a[0]+(b[0]-a[0])*k,a[1]+(b[1]-a[1])*k]}
function via(nx,src,dst){var c=[nx==='a'?AX:BX,NY];return [C(src),att(src,nx),port(nx,src),c,port(nx,dst),att(dst,nx),C(dst)]}
function bounce(src,nx){var a=att(src,nx),m=lerp(a,port(nx,src),.45);return [C(src),a,m,a]}
function san(f){var l=f==='a'?['hci-sana','sana','sana-stg']:['hci-sanb','sanb','sanb-stg'];var p1=LK_(l[0]),p2=LK_(l[2]);return [C('hci'),p1[0],p1[1],C(l[1]),p2[0],p2[1],C('stg')]}
function web(w,d){d=d||'adc';var l=LK_('sw-'+w),u=LK_(d+'-sw');return [C('a'),port('a',d),att(d,'a'),C(d),u[0],u[1],C('swlb'),l[0],l[1],C(w)]}
function LK_(id){for(var i=0;i<LK.length;i++)if(LK[i].id===id)return LK[i].p}
var SRC='hci',DST='bk';
var SC={
 none:{path:via('a',SRC,DST),lbl:'HCI-01 → BKP-01'},
 a:{path:bounce(SRC,'a').concat(via('b',SRC,DST).slice(1)),x:lerp(att(SRC,'a'),port('a',SRC),.45),downN:['a'],downNX:'a',lbl:'HCI-01 → BKP-01'},
 b:{path:via('a',SRC,DST),downN:['b'],downNX:'b',lbl:'HCI-01 → BKP-01'},
 peer:{path:via('a',SRC,DST),down:['peer1','peer2'],suspNX:'b',lbl:'HCI-01 → BKP-01'},
 lhci:{path:bounce(SRC,'a').concat(via('b',SRC,DST).slice(1)),x:lerp(att(SRC,'a'),port('a',SRC),.45),down:['hci-a'],lbl:'HCI-01 → BKP-01'},
 lbk:{path:[C(SRC),att(SRC,'a'),port('a',SRC),[AX,NY],[AX+100,NY-4],[BX-100,NY-4],[BX,NY],port('b',DST),att(DST,'b'),C(DST)],x:lerp(port('a',DST),att(DST,'a'),.5),down:['bk-a'],lbl:'HCI-01 → BKP-01'},
 san:{path:san('a'),lbl:'I/O HCI-01 → STG-01'},
 sana:{path:(function(){var p=LK_('hci-sana'),m=lerp(p[0],p[1],.5);return [C('hci'),p[0],m,p[0]].concat(san('b').slice(1))})(),x:lerp(LK_('hci-sana')[0],LK_('hci-sana')[1],.5),downN:['sana'],downFab:'a',lbl:'I/O HCI-01 → STG-01'},
 bkp:{path:(function(){var a=LK_('sanb-stg'),b=LK_('bk-sanb');return [C('stg'),a[1],a[0],C('sanb'),b[1],b[0],C('bk')]})(),lbl:'Backup STG-01 → BKP-01'},
 lb:{cyc:['w1','w2','w3'],lbl:'Cliente → VIP ADC-01 → granja web'},
 lbw:{cyc:['w1','w3'],downN:['w2'],down:['sw-w2'],lbl:'Cliente → VIP ADC-01 → granja web'},
 lbha:{cyc:['w1','w2','w3'],d:'adc2',downN:['adc'],down:['adc-a','adc-b','adc-sw','ha'],lbl:'Cliente → VIP en ADC-02 → granja web'}
};
var MSG={
 none:'Operación normal: los dos miembros de cada port-channel están activos. El hash de LACP envía el paquete de HCI-01 por N9K-A y N9K-A lo entrega a BKP-01 por su miembro local.',
 a:'Falla de N9K-A. El paquete sale de HCI-01 hacia N9K-A, el enlace no responde y regresa. LACP lo saca del port-channel y el paquete sigue por N9K-B hasta BKP-01. Sin corte, con la mitad del ancho de banda.',
 b:'Falla de N9K-B. Sus enlaces caen y cada port-channel sigue con su miembro hacia N9K-A. El paquete no cambia de camino.',
 peer:'Peer-link caído. El keepalive confirma que N9K-A sigue vivo, así que N9K-B suspende sus puertos vPC para evitar un split-brain. Todo el tráfico pasa por N9K-A.',
 lhci:'Enlace HCI-01 → N9K-A caído. El paquete regresa a HCI-01 y LACP lo envía por el otro miembro, hacia N9K-B, que lo entrega a BKP-01.',
 lbk:'Enlace BKP-01 → N9K-A caído. N9K-A recibe el paquete de HCI-01, no tiene miembro local hacia BKP-01 y lo cruza por el peer-link a N9K-B, que lo entrega.',
 san:'HCI-01 escribe en STG-01 por Fibre Channel. Multipath reparte el I/O entre el fabric A (SAN-A) y el fabric B (SAN-B); aquí va por SAN-A hasta la controladora A.',
 sana:'Falla del switch SAN-A. El I/O de HCI-01 no tiene camino por el fabric A, regresa y multipath lo pasa al fabric B: SAN-B lo lleva a la controladora B de STG-01. Los discos siguen disponibles.',
 bkp:'BKP-01 está en los dos fabrics SAN, así que ve los discos de STG-01. Veritas lee los volúmenes de HCI-01 y PWR-01 directo por Fibre Channel (aquí por SAN-B) y los respalda sin cargar la red LAN.',
 lb:'El cliente llega por N9K-A a la VIP de ADC-01, el Citrix activo. ADC-01 actúa como reverse proxy y reparte cada petición entre WEB-01, WEB-02 y WEB-03 (round robin) a través de SW-WEB01. ADC-02 queda pasivo, sincronizado por el enlace HA.',
 lbha:'Falla de ADC-01. ADC-02 deja de recibir el heartbeat por el enlace HA, pasa a activo y toma la VIP 10.20.0.10. Las peticiones siguen llegando por N9K-A y ADC-02 las reparte entre WEB-01, WEB-02 y WEB-03 sin corte.',
 lbw:'WEB-02 no responde al health check. ADC-01 lo saca del pool y reparte las peticiones solo entre WEB-01 y WEB-03. El servicio sigue sin corte.'
};
var gX=mk('g',{},gF),route=mk('path',{fill:'none',stroke:'none'},gF),rlen=0,env,tpos=0,hold=0,ci=0;
var st={sc:'none',sel:'a',paused:reduce},SPEED=220;
function makeEnv(){env=mk('g',{class:'env'},gP);mk('rect',{x:-11,y:-7.5,width:22,height:15,rx:2,class:'env-b'},env);mk('path',{d:'M-11,-7 L0,1.5 L11,-7',class:'env-f'},env)}
function curPath(){var c=SC[st.sc];return c.cyc?web(c.cyc[ci%c.cyc.length],c.d):c.path}
function setRoute(){var p=curPath();route.setAttribute('d','M'+p.map(function(q){return q[0].toFixed(1)+','+q[1].toFixed(1)}).join(' L'));rlen=route.getTotalLength();tpos=0;hold=0}
function rebuild(){var c=SC[st.sc];ci=0;setRoute();
 while(gX.firstChild)gX.removeChild(gX.firstChild);
 if(c.x)mk('path',{d:'M'+(c.x[0]-7)+','+(c.x[1]-7)+' l14,14 M'+(c.x[0]+7)+','+(c.x[1]-7)+' l-14,14',class:'xm'},gX);
 var el=$('dc-envlbl');if(el)el.textContent='Paquete '+c.lbl;
 if(!env)makeEnv();env.classList.remove('ok');place()}
function place(){var q=route.getPointAtLength(Math.min(tpos,rlen));env.setAttribute('transform','translate('+q.x.toFixed(1)+' '+q.y.toFixed(1)+')')}
function paint(){var c=SC[st.sc];
 LK.forEach(function(l){var e=lkEl[l.id],down=(c.down||[]).indexOf(l.id)>-1||(!!c.downNX&&l.nx===c.downNX)||(!!c.downFab&&l.fab===c.downFab),susp=!!c.suspNX&&l.nx===c.suspNX;
  e.classList.toggle('failed',down);e.classList.toggle('susp',susp)});
 N.forEach(function(n){ndEl[n.id].classList.toggle('failed',(c.downN||[]).indexOf(n.id)>-1);ndEl[n.id].classList.toggle('sel',n.id===st.sel)});
 $('dc-status').textContent=MSG[st.sc]}
function select(id){st.sel=id;var n=P[id];$('dc-dt').textContent=n.t;$('dc-dr').textContent=n.r;var dl=$('dc-rows');dl.textContent='';
 n.rows.forEach(function(r){var d=document.createElement('div'),a=document.createElement('dt'),b=document.createElement('dd');a.textContent=r[0];b.textContent=r[1];d.appendChild(a);d.appendChild(b);dl.appendChild(d)});paint()}
$('dc-fail').addEventListener('change',function(e){st.sc=e.target.value;paint();rebuild()});
var pb=$('dc-pause');function pl(){pb.textContent=st.paused?'Reanudar animación':'Pausar animación';pb.setAttribute('aria-pressed',st.paused)}
pb.addEventListener('click',function(){st.paused=!st.paused;pl()});pl();
var pgP=document.querySelector('[data-page="proyectos"]'),pnl=$('pp-dc'),last=0;
function frame(ts){if(!last)last=ts;var dt=Math.min(.05,(ts-last)/1000);last=ts;var vis=!pgP.hidden&&!pnl.hidden;
 if(vis){drawZones();if(!rlen)rebuild()}
 if(vis&&!st.paused&&rlen){if(tpos>=rlen){hold+=dt;env.classList.add('ok');if(hold>(SC[st.sc].cyc?.6:1)){env.classList.remove('ok');if(SC[st.sc].cyc){ci++;setRoute()}else{tpos=0;hold=0}}}else tpos+=SPEED*dt;place()}
 requestAnimationFrame(frame)}
select('a');rebuild();requestAnimationFrame(frame);
})();


/* ---------- pantalla completa de los proyectos, con flechas para pasar de un diagrama a otro ---------- */
(function(){var w=document.getElementById('proj-fs');if(!w)return;
 var btns=w.querySelectorAll('.fsbtn'),prev=w.querySelector('.fsnav.prev'),next=w.querySelector('.fsnav.next'),tabs=[].slice.call(document.querySelectorAll('.ptab'));
 function on(){return document.fullscreenElement===w||document.webkitFullscreenElement===w||w.classList.contains('fs-css')}
 function cur(){for(var i=0;i<tabs.length;i++)if(tabs[i].getAttribute('aria-selected')==='true')return i;return 0}
 function name(i){var t=tabs[i].querySelector('.tn');return t?t.textContent:''}
 function nav(){var i=cur(),f=on();prev.hidden=!f||i===0;next.hidden=!f||i===tabs.length-1;
  if(i>0){prev.title=name(i-1);prev.setAttribute('aria-label',name(i-1))}if(i<tabs.length-1){next.title=name(i+1);next.setAttribute('aria-label',name(i+1))}}
 function upd(){var f=on();w.classList.toggle('is-fs',f);
  btns.forEach(function(b){b.setAttribute('aria-pressed',f);var t=f?'Salir de pantalla completa':'Pantalla completa';b.title=t;b.setAttribute('aria-label',t)});
  nav();if(!f&&screen.orientation&&screen.orientation.unlock){try{screen.orientation.unlock()}catch(e){}}}
 function exitCss(){w.classList.remove('fs-css');document.body.style.overflow='';upd()}
 function enterCss(){w.classList.add('fs-css');document.body.style.overflow='hidden';upd()}
 btns.forEach(function(btn){btn.addEventListener('click',function(){
  if(on()){if(w.classList.contains('fs-css'))exitCss();else (document.exitFullscreen||document.webkitExitFullscreen).call(document);return}
  var rq=w.requestFullscreen||w.webkitRequestFullscreen;
  if(rq){Promise.resolve(rq.call(w)).then(function(){try{screen.orientation.lock('landscape').catch(function(){})}catch(e){}}).catch(enterCss)}else enterCss()})});
 function go(d){var i=cur()+d;if(i<0||i>=tabs.length)return;tabs[i].click();nav()}
 prev.addEventListener('click',function(){go(-1)});next.addEventListener('click',function(){go(1)});
 tabs.forEach(function(t){t.addEventListener('click',function(){setTimeout(nav,0)})});
 document.addEventListener('fullscreenchange',upd);document.addEventListener('webkitfullscreenchange',upd);
 document.addEventListener('keydown',function(e){if(!on())return;if(e.key==='Escape'&&w.classList.contains('fs-css'))exitCss();
  if(/^(SELECT|INPUT|TEXTAREA)$/.test((e.target.tagName||'')))return;if(e.key==='ArrowRight')go(1);if(e.key==='ArrowLeft')go(-1)});
})();

