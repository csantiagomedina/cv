
(function(){
var NS='http://www.w3.org/2000/svg';
function mk(t,a,p){var e=document.createElementNS(NS,t);for(var k in a)e.setAttribute(k,a[k]);if(p)p.appendChild(e);return e}
function $(i){return document.getElementById(i)}
var reduce=window.matchMedia&&matchMedia('(prefers-reduced-motion: reduce)').matches;

/* ---------- zonas (se ajustan solas al equipo y su nombre) ---------- */
var gZ=$('zones'),gZr=mk('g',{},gZ),gZt=document.createElementNS(NS,'g');$('topo').insertBefore(gZt,$('labels'));
var ZD=[
 {f:'--zp',t:'INSIDE-S2S',m:['fw','edge','s2s02','s2s01'],ta:'end',site:['SITE PRINCIPAL','L','mgmt'],key:'insp'},
 {f:'--zfw',m:['fw'],p:7},
 {f:'--zp',t:'USUARIOS',m:['pc','acc']},
 {f:'--zp',t:'DATACENTER',m:['core','srv']},
 {f:'--zp',t:'GESTIÓN',m:['mgmt'],at:'insp'},
 {f:'--zdmz',t:'OUTSIDE',ta:'middle',m:['bgp1','bgp2'],s:[['AS64500 · iBGP',300,508],['203.0.113.0/24',300,522]]},
 {f:'--zisp',t:'ISP LOCAL',ta:'middle',m:['claro','lib'],x:['AS64510','AS64511']},
 {f:'--zisp',t:'TRÁNSITO',tb:1,m:['cogent'],x:['AS64503']},
 {f:'--zisp',t:'INTERNET',m:['g8'],ta:'middle',cloud:1},
 {f:'--zsp',m:['accc','acca','forc','fora'],x:['iBGP AS64501','iBGP AS64502'],sp:1,pt:14},
 {f:'--zisp',t:'SITE REMOTO',ta:'middle',m:['rds','rdssw','rdssrv'],x:['AS64505']},
 {f:'--za',t:'DATACENTER',m:['asrv','acore']},
 {f:'--za',t:'INSIDE-S2S',m:['afw','as2s02','as2s01','aedge'],site:['SITE SECUNDARIO','R','amgmt'],key:'inss'},
 {f:'--za',t:'GESTIÓN',m:['amgmt'],at:'inss'},
 {f:'--zfw',m:['afw'],p:7},
 {f:'--za',t:'OUTSIDE',ta:'middle',m:['abgp1','abgp2'],s:[['AS64500 · iBGP',1418,508],['198.51.100.0/24',1418,522]]},
 {f:'--zisp',t:'ISP 3',ta:'end',m:['nap'],x:['AS64504']}
];
function bgBehind(el,fill,pad){var b=el.getBBox();pad=pad||3;var r=mk('rect',{x:b.x-pad,y:b.y-1,width:b.width+pad*2,height:b.height+2,rx:3,class:'tbg'});if(el.getAttribute('transform'))r.setAttribute('transform',el.getAttribute('transform'));el.parentNode.insertBefore(r,el);r.style.fill=fill;return r}
var BX={},SITES=[],SPU=[],SPB=null;function drawZones(){
 N.forEach(function(n){n._bg=bgBehind(n._nm,'var(--card)')});
 lbEl.forEach(function(o){o.bg=bgBehind(o.el,'var(--card)')});
 ZD.forEach(function(z){(z.s||[]).forEach(function(a){var t=mk('text',{x:a[1],y:a[2],class:'zs','text-anchor':'middle'},gZt);t.textContent=a[0];(z.els=z.els||[]).push(t)})});
 ZD.forEach(function(z){var x1=1e9,y1=1e9,x2=-1e9,y2=-1e9,els=(z.els||[]).slice(),fill='var('+z.f+')';
  z.m.forEach(function(id){els.push(ndEl[id].el);P[id]._bg.style.fill=fill});
  (z.x||[]).forEach(function(tx){lbEl.forEach(function(o){if(o.el.textContent===tx){els.push(o.el);o.bg.style.fill=fill}})});
  els.forEach(function(e){var b=e.getBBox();x1=Math.min(x1,b.x);y1=Math.min(y1,b.y);x2=Math.max(x2,b.x+b.width);y2=Math.max(y2,b.y+b.height)});
  (z.els||[]).forEach(function(e){bgBehind(e,fill)});
  var p=z.p||12,top=z.t&&!z.tb?26:0;x1-=p;y1-=p+top+(z.pt||0);x2+=p;y2+=p+(z.tb?22:0);if(z.at&&BX[z.at])y1=BX[z.at][1];if(z.key)BX[z.key]=[x1,y1,x2,y2];
  var t=null;if(z.t){t=mk('text',{x:0,y:z.tb?y2-10:y1+19,class:'zt','text-anchor':z.ta||'start'},gZt);t.textContent=z.t;
   var need=t.getBBox().width+22;if(need>x2-x1){var dx=(need-(x2-x1))/2;x1-=dx;x2+=dx}
   t.setAttribute('x',z.ta==='end'?x2-10:z.ta==='middle'?(x1+x2)/2:x1+10)}
  if(z.cloud){var gn=P[z.m[0]],ccx=gn.x,W=256,H=144,X=ccx-W/2,Y=gn.y-70;
   var Q=[[.14,1],[.01,1,-.02,.64,.1,.56],[.04,.32,.18,.2,.28,.26],[.30,-.04,.70,-.06,.74,.22],[.86,.14,1.0,.30,.92,.5],[1.04,.56,1.02,1,.86,1]];
   function q(a,i){return (i%2?Y+a*H:X+a*W).toFixed(1)}
   var d='M'+q(Q[0][0],0)+','+q(Q[0][1],1);for(var i=1;i<Q.length;i++)d+=' C'+Q[i].map(q).join(',');d+=' Z';
   var df=mk('defs',{},gZr),lg=mk('linearGradient',{id:'cloudg',x1:'0',y1:'0',x2:'0',y2:'1'},df);mk('stop',{offset:'0',style:'stop-color:var(--cl1)'},lg);mk('stop',{offset:'1',style:'stop-color:var(--cl2)'},lg);
   var gFl=$('flows'),cr=mk('path',{d:d,class:'cloud'});gFl.insertBefore(cr,gFl.firstChild);z.m.forEach(function(id){P[id]._bg.style.fill='none'});if(t){t.setAttribute('x',ccx);t.setAttribute('y',gn.y-34);t.classList.add('cloudt')}}
  else{var r=mk('rect',{x:x1,y:y1,width:x2-x1,height:y2-y1,rx:10,class:'zone'},gZr);r.style.fill=fill}
  if(z.sp){var cx=(x1+x2)/2,a=mk('text',{x:cx,y:y1-20,class:'big','text-anchor':'middle'},gZt);a.textContent='L2EVPN (BGP-EVPN)';
   var b2=mk('text',{x:cx,y:y2+28,class:'big','text-anchor':'middle'},gZt);b2.textContent='SERVICE PROVIDER';SPU=[r];SPB=[x1,y1-34,x2,y2+34]}
  if(z.site)SITES.push({z:z,b:[x1,y1,x2,y2]});
 });
 /* SITE PRINCIPAL / SECUNDARIO: pegados a INSIDE-S2S y debajo del enlace de gestión */
 var fs=22;SITES.forEach(function(o){var t=mk('text',{x:0,y:0,class:'big'},gZt);t.textContent=o.z.site[0];o.top=P[o.z.site[2]].y+14;o.bot=o.b[3]-6;
  fs=Math.min(fs,Math.floor(22*(o.bot-o.top)/t.getBBox().width));gZt.removeChild(t)});
 SITES.forEach(function(o){var b=o.b,sx=o.z.site[1]==='L'?b[0]-8:b[2]+8+fs*.74,sy=(o.top+o.bot)/2,tr='rotate(-90 '+sx+' '+sy+')';
  var t=mk('text',{x:sx,y:sy,class:'big','text-anchor':'middle',transform:tr,style:'font-size:'+fs+'px'},gZt);t.textContent=o.z.site[0]});
}

/* ---------- equipos ---------- */
/* k: r=router, s=switch, f=firewall, v=servidor, p=pc, g=internet */
var N=[
 {id:'pc',k:'p',x:80,y:100,n:'PC-SP-01',g:'base',t:'PC-SP-01 · Estación de usuario',r:'Equipo de usuario del Site Principal.',rows:[['Conecta a','SW-SP-ACCESS01 Gi3/3'],['Destino','SRV-SS-01 · Site Secundario']]},
 {id:'acc',k:'s',x:210,y:100,n:'SW-SP-ACCESS01',g:'base',t:'SW-SP-ACCESS01 · Acceso',r:'Switch de acceso de usuarios.',rows:[['Hacia el firewall','Gi0/0 · 10.100.1.0/24 · L3 estático']]},
 {id:'core',k:'s',x:400,y:100,n:'SW-SP-CORE01',g:'base',t:'SW-SP-CORE01 · Core del datacenter',r:'Switch de core del Site Principal.',rows:[['Hacia el firewall','Trunk']]},
 {id:'srv',k:'v',x:540,y:100,n:'SRV-SP-01',g:'base',t:'SRV-SP-01 · Servidor',r:'Servidor del datacenter principal.',rows:[['Conecta a','SW-SP-CORE01 Gi3/3']]},
 {id:'mgmt',k:'p',x:50,y:255,n:'MGMT-SP',g:'base',t:'MGMT-SP · Gestión',r:'Estación de gestión del firewall.',rows:[['Conecta a','FW-SP01 em0 / em1']]},
 {id:'fw',k:'f',x:300,y:255,n:'FW-SP01',g:'base',t:'FW-SP01 · Firewall',r:'Separa las zonas DNS, Inside y Outside del Site Principal.',rows:[['Hacia el edge','em2 / em3 → Gi3/2, Gi3/3']]},
 {id:'edge',k:'s',l3:1,x:300,y:388,n:'SW-SP-EDGE01',g:'base',t:'SW-SP-EDGE01 · Switch de borde',r:'Une el firewall, los routers S2S y la DMZ-OUTSIDE.',rows:[['Conecta a','FW-SP01, R-SP-S2S01/02, R-SP-BGP01/02']]},
 {id:'s2s02',k:'r',x:514,y:290,n:'R-SP-S2S02',g:'inter',t:'R-SP-S2S02 · Ruta A',r:'Router de interconexión hacia Proveedor B.',rows:[['Overlay','Túnel VXLAN VNI 10200 del proveedor → R-SS-S2S02'],['Segmento','10.255.0.4/30 · L3 estático'],['Proveedor','Proveedor B · iBGP AS64501'],['Destino','R-SS-S2S02']]},
 {id:'s2s01',k:'r',x:514,y:388,n:'R-SP-S2S01',g:'inter',t:'R-SP-S2S01 · Ruta B',r:'Router de interconexión hacia Proveedor A y hacia el site remoto.',rows:[['Overlay','Túnel VXLAN VNI 10100 del proveedor → R-SS-S2S01'],['Segmento','10.255.0.0/30 · L3 estático'],['Proveedor','Proveedor A · iBGP AS64502'],['Site remoto','Gi0/3 · 10.255.1.0/30 · eBGP']]},
 {id:'bgp1',k:'r',x:210,y:533,n:'R-SP-BGP01',g:'base',t:'R-SP-BGP01 · DMZ-OUTSIDE',r:'Salida a Internet del Site Principal hacia ISP 1.',rows:[['Rol','Primario · salida activa'],['AS propio','AS64500 · iBGP con R-SP-BGP02'],['Red pública','203.0.113.0/24'],['eBGP','ISP 1 AS64510 · 192.0.2.0/30']]},
 {id:'bgp2',k:'r',x:390,y:533,n:'R-SP-BGP02',g:'base',t:'R-SP-BGP02 · DMZ-OUTSIDE',r:'Salida a Internet del Site Principal hacia ISP 2.',rows:[['Rol','Respaldo'],['AS propio','AS64500 · iBGP con R-SP-BGP01'],['Red pública','203.0.113.0/24'],['eBGP','ISP 2 AS64511 · 192.0.2.4/30']]},
 {id:'claro',k:'r',jn:1,x:210,y:690,n:'R-ISP-1',g:'internet',t:'R-ISP-1 · AS64510',r:'ISP local del Site Principal.',rows:[['Hacia el Principal','192.0.2.0/30'],['Hacia Tránsito','192.0.2.8/30 · eBGP']]},
 {id:'lib',k:'r',jn:1,x:390,y:690,n:'R-ISP-2',g:'internet',t:'R-ISP-2 · AS64511',r:'ISP local del Site Principal.',rows:[['Hacia el Principal','192.0.2.4/30'],['Hacia Tránsito','192.0.2.12/30 · eBGP']]},
 {id:'cogent',k:'r',jn:1,x:300,y:843,n:'R-TRANSITO',g:'internet',t:'R-TRANSITO · AS64503',r:'Tránsito al que llegan ISP 1 e ISP 2.',rows:[['Hacia 8.8.8.8','L3 DHCP']]},
 {id:'g8',k:'g',x:815,y:843,n:'8.8.8.8 · 8.8.4.4',tag:'Google DNS',g:'internet',t:'Google DNS · 8.8.8.8 / 8.8.4.4',r:'Destino de prueba en Internet para los dos sites.',rows:[['Site Principal','R-TRANSITO Gi0/0 · L3 DHCP → 8.8.8.8'],['Site Secundario','R-ISP-3 Gi0/0 · L3 DHCP → 8.8.4.4']]},
 {id:'accc',k:'r',x:770,y:290,n:'PROV-B-SP',g:'inter',t:'PROV-B-SP',r:'Proveedor de la Ruta A, lado del Site Principal.',rows:[['Entrega','VLAN 200 (L2) hacia R-SP-S2S02'],['iBGP','AS64501'],['Segmento','10.255.0.4/30'],['VXLAN','VTEP · VNI 10200 · túnel hacia PROV-B-SS']]},
 {id:'acca',k:'r',x:970,y:290,n:'PROV-B-SS',g:'inter',t:'PROV-B-SS',r:'Proveedor de la Ruta A, lado del Site Secundario.',rows:[['Entrega','VLAN 200 (L2) hacia R-SS-S2S02'],['iBGP','AS64501'],['Segmento','10.255.0.4/30'],['VXLAN','VTEP · VNI 10200 · túnel hacia PROV-B-SP']]},
 {id:'forc',k:'r',x:770,y:388,n:'PROV-A-SP',g:'inter',t:'PROV-A-SP',r:'Proveedor de la Ruta B, lado del Site Principal.',rows:[['Entrega','VLAN 100 (L2) hacia R-SP-S2S01'],['iBGP','AS64502'],['Segmento','10.255.0.0/30'],['VXLAN','VTEP · VNI 10100 · túnel hacia PROV-A-SS']]},
 {id:'fora',k:'r',x:970,y:388,n:'PROV-A-SS',g:'inter',t:'PROV-A-SS',r:'Proveedor de la Ruta B, lado del Site Secundario.',rows:[['Entrega','VLAN 100 (L2) hacia R-SS-S2S01'],['iBGP','AS64502'],['Segmento','10.255.0.0/30'],['VXLAN','VTEP · VNI 10100 · túnel hacia PROV-A-SP']]},
 {id:'rds',k:'r',x:876,y:610,n:'R-REM-S2S01',g:'rds',t:'R-REM-S2S01 · AS64505',r:'Router del site remoto, conectado al Site Principal por eBGP.',rows:[['eBGP','10.255.1.0/30 · R-SP-S2S01 Gi0/3'],['LAN','SW-REM-CORE01 → SRV-REM-01']]},
 {id:'rdssw',k:'s',x:942,y:702,n:'SW-REM-CORE01',g:'rds',t:'SW-REM-CORE01',r:'Switch de core del site remoto.',rows:[['Conecta a','R-REM-S2S01 Gi0/0, SRV-REM-01']]},
 {id:'rdssrv',k:'v',x:810,y:702,n:'SRV-REM-01',g:'rds',t:'SRV-REM-01 · Servidor de archivos',r:'Servidor del site remoto.',rows:[['Conecta a','SW-REM-CORE01 Gi3/3']]},
 {id:'asrv',k:'v',x:1200,y:100,n:'SRV-SS-01',g:'base',t:'SRV-SS-01 · Servidor',r:'Servidor del datacenter secundario.',rows:[['Conecta a','SW-SS-CORE01 Gi0/3']]},
 {id:'acore',k:'s',x:1340,y:100,n:'SW-SS-CORE01',g:'base',t:'SW-SS-CORE01 · Core del datacenter secundario',r:'Switch de core del Site Secundario.',rows:[['Hacia el firewall','Trunk']]},
 {id:'amgmt',k:'p',x:1560,y:255,n:'MGMT-SS',g:'base',t:'MGMT-SS · Gestión',r:'Estación de gestión del firewall secundario.',rows:[['Conecta a','FW-SS01 em0 / em1']]},
 {id:'afw',k:'f',x:1418,y:255,n:'FW-SS01',g:'base',t:'FW-SS01 · Firewall',r:'Separa las zonas DNS, Inside y Outside del Site Secundario.',rows:[['Hacia el edge','em2 / em3 → Gi3/2, Gi3/3'],['Hacia el core','em4 · Trunk']]},
 {id:'as2s02',k:'r',x:1226,y:290,n:'R-SS-S2S02',g:'inter',t:'R-SS-S2S02 · Ruta A',r:'Router de interconexión del Site Secundario hacia Proveedor B.',rows:[['Overlay','Túnel VXLAN VNI 10200 del proveedor → R-SP-S2S02'],['Segmento','10.255.0.4/30 · L3 estático'],['Destino','R-SP-S2S02']]},
 {id:'as2s01',k:'r',x:1226,y:388,n:'R-SS-S2S01',g:'inter',t:'R-SS-S2S01 · Ruta B',r:'Router de interconexión del Site Secundario hacia Proveedor A.',rows:[['Overlay','Túnel VXLAN VNI 10100 del proveedor → R-SP-S2S01'],['Segmento','10.255.0.0/30 · L3 estático'],['Destino','R-SP-S2S01']]},
 {id:'aedge',k:'s',l3:1,x:1418,y:388,n:'SW-SS-EDGE01',g:'base',t:'SW-SS-EDGE01 · Switch de borde',r:'Une el firewall, los routers S2S y la DMZ-OUTSIDE del Site Secundario.',rows:[['Conecta a','FW-SS01, R-SS-S2S01/02, R-SS-BGP01/02']]},
 {id:'abgp1',k:'r',x:1328,y:533,n:'R-SS-BGP01',g:'base',t:'R-SS-BGP01 · DMZ-OUTSIDE',r:'Salida a Internet del Site Secundario.',rows:[['Rol','Primario · salida activa'],['AS propio','AS64500 · iBGP con R-SS-BGP02'],['Red pública','198.51.100.0/24'],['eBGP','ISP 3 AS64504 · 192.0.2.16/30']]},
 {id:'abgp2',k:'r',x:1508,y:533,n:'R-SS-BGP02',g:'base',t:'R-SS-BGP02 · DMZ-OUTSIDE',r:'Salida a Internet del Site Secundario.',rows:[['Rol','Respaldo'],['AS propio','AS64500 · iBGP con R-SS-BGP01'],['Red pública','198.51.100.0/24'],['eBGP','ISP 3 AS64504 · 192.0.2.20/30']]},
 {id:'nap',k:'r',jn:1,x:1418,y:690,n:'R-ISP-3',g:'internet',t:'R-ISP-3 · AS64504',r:'ISP 3: salida a Internet del Site Secundario.',rows:[['Enlaces eBGP','192.0.2.16/30 y 192.0.2.20/30'],['Hacia 8.8.4.4','L3 DHCP']]}
];
var P={};N.forEach(function(n){P[n.id]=n});

/* ---------- enlaces ---------- */
function L(a,b,o){o=o||{};return {a:a,b:b,id:o.id||a+'-'+b,g:o.g||'base',tr:o.tr,f:o.f,via:o.via,dx:o.dx||0,ex:o.ex||0}}
function lpts(l){var a=P[l.a],b=P[l.b];return [[a.x+l.dx,a.y]].concat(l.via||[],[[b.x+l.dx+l.ex,b.y]])}
var LK=[
 L('pc','acc'),L('acc','fw',{via:[[290,100]],ex:-10}),L('core','fw',{tr:1,via:[[310,100]],ex:10}),L('core','srv'),L('mgmt','fw'),
 L('fw','edge',{tr:1,dx:-4}),L('fw','edge',{id:'fw-edge2',tr:1,dx:4}),
 L('edge','s2s02',{g:'inter'}),L('edge','s2s01',{g:'inter'}),L('edge','bgp1'),L('edge','bgp2'),L('bgp1','bgp2',{id:'ibgp-p'}),
 L('s2s02','accc',{g:'inter',f:'acc'}),L('accc','acca',{g:'inter',f:'acc'}),L('acca','as2s02',{g:'inter',f:'acc'}),
 L('s2s01','forc',{g:'inter',f:'forti'}),L('forc','fora',{g:'inter',f:'forti'}),L('fora','as2s01',{g:'inter',f:'forti'}),
 L('bgp1','claro',{g:'internet',f:'claro'}),L('bgp2','lib',{g:'internet',f:'liberty'}),
 L('claro','cogent',{g:'internet',f:'claro'}),L('lib','cogent',{g:'internet',f:'liberty'}),L('cogent','g8',{g:'internet'}),
 L('s2s01','rds',{g:'rds',f:'rds'}),L('rds','rdssw',{g:'rds'}),L('rdssw','rdssrv',{g:'rds'}),
 L('asrv','acore'),L('acore','afw',{tr:1,via:[[1408,100]],ex:-10}),L('amgmt','afw'),
 L('afw','aedge',{tr:1,dx:-4}),L('afw','aedge',{id:'afw-edge2',tr:1,dx:4}),
 L('as2s02','aedge',{g:'inter'}),L('as2s01','aedge',{g:'inter'}),L('aedge','abgp1'),L('aedge','abgp2'),L('abgp1','abgp2',{id:'ibgp-a'}),
 L('abgp1','nap',{g:'internet',f:'nap1'}),L('abgp2','nap',{g:'internet',f:'nap2'}),L('nap','g8',{g:'internet',via:[[1120,690],[1120,843]]})
];
function pd(l){return 'M'+lpts(l).map(function(q){return q[0]+','+q[1]}).join(' L')}
var gL=$('links'),lkEl={};
LK.forEach(function(l){lkEl[l.id]={el:mk('path',{d:pd(l),class:'link'+(l.tr?' trunk':'')},gL),l:l}});
/* ---------- túneles VXLAN (overlay) entre los routers S2S de ambos sites ---------- */
var TUN={A:{a:'s2s02',b:'as2s02',va:'accc',vb:'acca',vni:'VNI 10200',isp:'ISP-02',ip:'10.255.0.4/30 · L3 STATIC'},B:{a:'s2s01',b:'as2s01',va:'forc',vb:'fora',vni:'VNI 10100',isp:'ISP-01',ip:'10.255.0.0/30 · L3 STATIC'}},gTun=mk('g',{class:'tunnels'},gL);
/* VTEP oculto: aparece solo al pasar el mouse por los equipos del proveedor */
var gVt=mk('g',{class:'vteps'},$('labels'));
/* el túnel va recto, por encima del mismo camino del underlay: los routers S2S se ven a un salto */
function tc(k){var t=TUN[k],a=P[t.a],b=P[t.b];return [[a.x,a.y],[b.x,b.y]]}
function bez(c,t){return [c[0][0]+(c[1][0]-c[0][0])*t,c[0][1]+(c[1][1]-c[0][1])*t]}
function tpts(k,t0,t1){var c=tc(k);return [bez(c,t0),bez(c,t1)]}
Object.keys(TUN).forEach(function(k){var c=tc(k),d='M'+c[0]+' L'+c[1],y=c[0][1];
 TUN[k].tube=mk('path',{d:d,class:'tun'},gTun);TUN[k].core=mk('path',{d:d,class:'tunc'},gTun);
 /* enlace que se ve directo: solo el ISP, debajo y en el medio, paralelo al direccionamiento IP */
 var lb=mk('text',{x:(c[0][0]+c[1][0])/2,y:y+21,class:'tunl tunip','text-anchor':'middle'},gTun);lb.textContent=TUN[k].isp;
 /* VXLAN · VNI del lado del proveedor: oculto, sale con el mouse, centrado entre sus dos routers, debajo de la línea que los une */
 var pa=P[TUN[k].va],pb=P[TUN[k].vb],vx=mk('text',{x:(pa.x+pb.x)/2,y:pa.y+17,class:'tunl','text-anchor':'middle'},gVt);vx.textContent='VXLAN · '+TUN[k].vni;
 /* direccionamiento IP visible en el medio del túnel */
 var ip=mk('text',{x:(c[0][0]+c[1][0])/2,y:y-11,class:'tunl tunip','text-anchor':'middle'},gTun);ip.textContent=TUN[k].ip;
 /* VTEP: lo hacen los equipos del proveedor, no los routers S2S */
 [P[TUN[k].va],P[TUN[k].vb]].map(function(n){return [n.x,n.y-36]}).forEach(function(e){var g=mk('g',{class:'vtep'},gVt),x=e[0],yy=e[1];mk('rect',{x:x-16,y:yy-7,width:32,height:13,rx:6.5},g);var tx=mk('text',{x:x,y:yy+2.8},g);tx.textContent='VTEP'})});

/* VLAN que entrega el proveedor en cada ruta (se ve al pasar el mouse por el Service Provider) */
var gVl=mk('g',{class:'vlans'},$('labels'));
[[290,'VLAN 200 · L2 · Ruta A'],[388,'VLAN 100 · L2 · Ruta B']].forEach(function(v){[642,1098].forEach(function(x){var t=mk('text',{x:x,y:v[0]-8,class:'lbl vlan','text-anchor':'middle'},gVl);t.textContent=v[1]})});

/* ---------- etiquetas ---------- */
var LB=[
 ['10.100.1.0/24 · L3 STATIC',282,172,'end','base'],
 ['Trunk',318,172,'start','base'],
 ['10.255.0.4/30 · L3 STATIC',642,282,'middle','inter'],
 ['10.255.0.0/30 · L3 STATIC',642,380,'middle','inter'],
 ['iBGP AS64501',870,276,'middle','inter','k'],
 ['iBGP AS64502',870,374,'middle','inter','k'],
 ['10.255.0.4/30 · L3 STATIC',1098,282,'middle','inter'],
 ['10.255.0.0/30 · L3 STATIC',1098,380,'middle','inter'],
 ['10.255.1.0/30 · eBGP',698.7,493.0,'middle','rds','',31.52],
 ['AS64505',908,614,'start','rds','k'],
 ['192.0.2.0/30 · eBGP',202,616,'end','internet'],
 ['192.0.2.4/30 · eBGP',398,616,'start','internet'],
 ['AS64510',178,694,'end','internet','k'],
 ['AS64511',422,694,'start','internet','k'],
 ['AS64503',322,822,'start','internet','k'],
 ['192.0.2.8/30 · eBGP',250,778,'end','internet'],
 ['192.0.2.12/30 · eBGP',350,778,'start','internet'],
 ['L3 DHCP',560,835,'middle','internet'],
 ['Trunk',1416,172,'start','base'],
 ['192.0.2.16/30 · eBGP',1360,616,'end','internet'],
 ['192.0.2.20/30 · eBGP',1473,616,'start','internet'],
 ['AS64504',1448,694,'start','internet','k'],
 ['L3 DHCP',1270,682,'middle','internet']
];
var gB=$('labels'),lbEl=[];
LB.forEach(function(b){var t=mk('text',{x:b[1],y:b[2],class:'lbl'+(b[5]?' '+b[5]:''),'text-anchor':b[3]},gB);if(b[6])t.setAttribute('transform','rotate('+b[6]+' '+b[1]+' '+b[2]+')');t.textContent=b[0];lbEl.push({el:t,g:b[4]})});

/* ---------- iconos ---------- */
var gN=$('nodes'),ndEl={};
function icon(n,g){var x=n.x,y=n.y;
 if(n.k==='r'&&n.jn){var ty=y-9,by=y+13;mk('path',{class:'ic',d:'M'+(x-24)+','+ty+' V'+by+' A24,9 0 0 0 '+(x+24)+','+by+' V'+ty+' Z'},g);mk('path',{d:'M'+(x-24)+','+ty+' V'+by+' A24,9 0 0 0 '+(x+24)+','+by+' V'+ty+' A24,9 0 0 1 '+(x-24)+','+ty+' Z',style:'fill:var(--accent);opacity:.12;pointer-events:none'},g);mk('ellipse',{cx:x,cy:ty,rx:24,ry:9,class:'ic'},g);mk('path',{class:'gl',style:'stroke-width:1.7',d:'M'+(x-19)+','+ty+' h11 l-3.5,-2 m3.5,2 l-3.5,2 M'+(x+19)+','+ty+' h-11 l3.5,-2 m-3.5,2 l3.5,2 M'+x+','+(ty-1.5)+' v-5.5 l-3,1.6 m3,-1.6 l3,1.6 M'+x+','+(ty+1.5)+' v5.5 l-3,-1.6 m3,1.6 l3,-1.6'},g)} else if(n.k==='r'){mk('circle',{cx:x,cy:y,r:24,class:'ic'},g);mk('path',{class:'gl',d:'M'+(x-10)+','+(y-10)+' l7,7 M'+(x-10)+','+(y-10)+' h6 M'+(x-10)+','+(y-10)+' v6 M'+(x+10)+','+(y+10)+' l-7,-7 M'+(x+10)+','+(y+10)+' h-6 M'+(x+10)+','+(y+10)+' v-6 M'+(x+10)+','+(y-10)+' l-7,7 M'+(x-10)+','+(y+10)+' l7,-7'},g)}
 else if(n.k==='s'&&n.l3){var c=y-5;mk('rect',{x:x-26,y:y-24,width:52,height:48,rx:8,class:'ic'},g);mk('path',{class:'gl',d:'M'+(x+4)+','+c+' h12 l-4,-4 m4,4 l-4,4 M'+(x-4)+','+c+' h-12 l4,-4 m-4,4 l4,4 M'+x+','+(c-4)+' v-10 l-4,4 m4,-4 l4,4 M'+x+','+(c+4)+' v9 l-4,-4 m4,4 l4,-4'},g);for(var i=0;i<5;i++)mk('rect',{x:x-21+i*9,y:y+12,width:6,height:5,rx:1.5,class:'port'},g)}
 else if(n.k==='s'){mk('rect',{x:x-26,y:y-24,width:52,height:48,rx:8,class:'ic'},g);mk('path',{class:'gl',d:'M'+(x-14)+','+(y-8)+' h22 l-5,-5 m5,5 l-5,5 M'+(x+14)+','+(y+8)+' h-22 l5,-5 m-5,5 l5,5'},g)}
 else if(n.k==='f'){mk('rect',{x:x-24,y:y-22,width:48,height:44,rx:7,class:'ic'},g);mk('path',{class:'gl',d:'M'+(x-15)+','+(y-8)+' h30 M'+(x-15)+','+(y+2)+' h30 M'+(x-15)+','+(y+12)+' h30 M'+(x-5)+','+(y-8)+' v10 M'+(x+5)+','+(y+2)+' v10'},g);mk('path',{d:'M'+x+','+(y-19)+' c6,6 7,10 0,15 c-7,-5 -6,-9 0,-15z',style:'fill:#e0650f'},g)}
 else if(n.k==='v'){mk('rect',{x:x-17,y:y-22,width:34,height:44,rx:4,class:'ic'},g);mk('path',{class:'gl',d:'M'+(x-9)+','+(y-12)+' h18 M'+(x-9)+','+(y-4)+' h18 M'+(x-9)+','+(y+4)+' h18'},g)}
 else if(n.k==='p'){mk('rect',{x:x-22,y:y-18,width:44,height:30,rx:4,class:'ic'},g);mk('path',{class:'gl',d:'M'+(x-8)+','+(y+18)+' h16 M'+x+','+(y+12)+' v6'},g)}
 else {mk('path',{class:'ic',d:'M'+(x-20)+','+(y-15)+' v30 a20,6 0 0 0 40,0 v-30'},g);mk('ellipse',{cx:x,cy:y-15,rx:20,ry:6,class:'ic'},g);mk('path',{class:'gl',d:'M'+(x-20)+','+(y+15)+' a20,6 0 0 0 40,0',style:'opacity:.0'},g);var d=mk('text',{x:x,y:y+9,class:'dnsx'},g);d.textContent='DNS'}
 var ty=y+(n.k==='p'?34:n.k==='r'||n.k==='g'?40:38);var t=mk('text',{x:x,y:ty,class:'nm'},g);t.textContent=n.n;n._nm=t;
 if(n.tag){var w=n.tag.length*6.2+16,pg=mk('g',{class:'tag'},g);mk('rect',{x:x-w/2,y:ty+6,width:w,height:18,rx:9},pg);var tt=mk('text',{x:x,y:ty+18.5},pg);tt.textContent=n.tag}}
N.forEach(function(n){var g=mk('g',{class:'node',tabindex:'0',role:'button','aria-label':n.t+'. Ver detalles.'},gN);icon(n,g);
 g.addEventListener('click',function(){select(n.id)});g.addEventListener('keydown',function(e){if(e.key==='Enter'||e.key===' '){e.preventDefault();select(n.id)}});ndEl[n.id]={el:g,g:n.g}});
var zDone=false,svgT=$('topo');function tryZones(){if(zDone)return;var bb=svgT.getBBox();if(!bb.width)return;zDone=true;drawZones();paint()}

/* ---------- flujo activo / respaldo ---------- */
function pt(id){return [P[id].x,P[id].y]}
function mid(a,b,k){return [P[a].x+(P[b].x-P[a].x)*k,P[a].y+(P[b].y-P[a].y)*k]}
var HEAD=['pc','acc','fw','edge'],TAIL=['aedge','afw','acore','asrv'];
var ACT=['s2s01','forc','fora','as2s01'],STB=['s2s02','accc','acca','as2s02'];
function seg(a,b){for(var i=0;i<LK.length;i++){var l=LK[i];if(l.a===a&&l.b===b)return lpts(l);if(l.a===b&&l.b===a)return lpts(l).reverse()}return [pt(a),pt(b)]}
function walk(ids){var a=[];for(var i=1;i<ids.length;i++){var q=seg(ids[i-1],ids[i]);a=a.concat(i>1?q.slice(1):q)}return a}
var NETP=['pc','acc','fw','edge','bgp1','claro','cogent','g8'],NETS=['asrv','acore','afw','aedge','abgp1','nap','g8'];
/* escenarios: path = ruta normal; pre + x + post = llega al enlace caído, regresa y toma el respaldo */
var SC={
 none:{path:HEAD.concat(ACT,TAIL),lbl:'PC-SP-01 → SRV-SS-01'},
 forti:{pre:HEAD.concat(['s2s01']),x:['s2s01','forc'],xm:[['s2s01',1],['as2s01',-1]],post:['s2s01','edge'].concat(STB,TAIL),bad:['s2s01-forc'],lbl:'PC-SP-01 → SRV-SS-01'},
 acc:{path:HEAD.concat(ACT,TAIL),xm:[['s2s02',1],['as2s02',-1]],badF:'acc',badN:['accc','acca'],lbl:'PC-SP-01 → SRV-SS-01'},
 net1:{path:NETP,lbl:'PC-SP-01 → 8.8.8.8'},
 isp1:{pre:['pc','acc','fw','edge','bgp1'],x:['bgp1','claro'],xe:['bgp1','claro'],post:['bgp1','bgp2','lib','cogent','g8'],bad:['bgp1-claro'],lbl:'PC-SP-01 → 8.8.8.8'},
 isp2:{path:NETP,xe:['bgp2','lib'],bad:['bgp2-lib'],lbl:'PC-SP-01 → 8.8.8.8'},
 net2:{path:NETS,lbl:'SRV-SS-01 → 8.8.4.4'},
 isp3a:{pre:['asrv','acore','afw','aedge','abgp1'],x:['abgp1','nap'],xe:['abgp1','nap'],post:['abgp1','abgp2','nap','g8'],bad:['abgp1-nap'],lbl:'SRV-SS-01 → 8.8.4.4'},
 isp3b:{path:NETS,xe:['abgp2','nap'],bad:['abgp2-nap'],lbl:'SRV-SS-01 → 8.8.4.4'}
};
/* X de falla pegada al lado WAN de cada router S2S (d=1 mira al este, d=-1 al oeste) */
function wx(id,d){return [P[id].x+d*38,P[id].y]}
/* X de falla eBGP pegada al router del cliente, sobre el enlace hacia el ISP, 56 px por debajo, pasando su nombre */
function ex(a,b){var A=P[a],B=P[b],dx=B.x-A.x,dy=B.y-A.y,k=56/Math.abs(dy);return [A.x+dx*k,A.y+dy*k]}
function ovl(){return st.view==='ovl'&&['none','forti','acc'].indexOf(st.fail)>-1}
function pts(f){if(ovl()){var h=walk(HEAD.concat(['s2s01']));
  if(f==='forti'){var half=[pt('s2s01'),wx('s2s01',1)];return h.concat(half,half.slice().reverse(),walk(['s2s01','edge','s2s02']).slice(1),tpts('A',0,1),walk(['as2s02'].concat(TAIL)).slice(1))}
  return h.concat(tpts('B',0,1),walk(['as2s01'].concat(TAIL)).slice(1))}
 var c=SC[f];if(c.path)return walk(c.path);var a=walk(c.pre);a.push(c.xm?wx(c.xm[0][0],c.xm[0][1]):c.xe?ex(c.xe[0],c.xe[1]):mid(c.x[0],c.x[1],.55));return a.concat(walk(c.post))}
var gF=$('flows'),route=mk('path',{fill:'none',stroke:'none'},gF),rlen=0;
var gX=mk('g',{class:'xmark'},gF);
var MSG={
 none:'El paquete sale de PC-SP-01 y va por el router activo R-SP-S2S01 y la Ruta B (iBGP AS64502) hasta SRV-SS-01. R-SP-S2S02 (Ruta A) queda de respaldo.',
 forti:'Enlace de R-SP-S2S01 con Proveedor A caído. El paquete llega a R-SP-S2S01, no puede seguir, regresa a SW-SP-EDGE01 y sale por el respaldo R-SP-S2S02 y la Ruta A (AS64501) hasta SRV-SS-01.',
 acc:'Ruta A caída. Es la ruta de respaldo: el tráfico sigue por el router activo R-SP-S2S01 y la Ruta B sin cambios, pero ya no hay respaldo disponible.',
 net1:'El paquete sale de PC-SP-01 hacia 8.8.8.8 por el router BGP activo R-SP-BGP01, ISP 1 (AS64510) y Tránsito (AS64503). R-SP-BGP02 e ISP 2 quedan de respaldo.',
 isp1:'Sesión eBGP de R-SP-BGP01 con ISP 1 caída. El paquete llega a R-SP-BGP01, no puede salir, pasa por iBGP a R-SP-BGP02 y sale por ISP 2 (AS64511) y Tránsito hasta 8.8.8.8.',
 isp2:'Enlace de R-SP-BGP02 con ISP 2 caído. Es el respaldo: la salida a Internet sigue por R-SP-BGP01 e ISP 1 sin cambios, pero ya no hay segundo proveedor.',
 net2:'SRV-SS-01 sale hacia 8.8.4.4 por el router BGP activo R-SS-BGP01 y el primer enlace eBGP con ISP 3 (AS64504). R-SS-BGP02 queda de respaldo.',
 isp3a:'Primer enlace eBGP con ISP 3 caído. El paquete llega a R-SS-BGP01, no puede salir, pasa por iBGP a R-SS-BGP02 y sale por el segundo enlace con ISP 3 hasta 8.8.4.4.',
 isp3b:'Segundo enlace eBGP con ISP 3 caído. Es el respaldo: la salida sigue por R-SS-BGP01 y el primer enlace sin cambios, pero ya no hay respaldo.'
};
var MSGO={
 none:'Vista lógica: los equipos del proveedor son VTEP y levantan un túnel VXLAN (VNI 10100) sobre su underlay BGP-EVPN. A R-SP-S2S01 y R-SS-S2S01 les entregan un enlace capa 2 puro, como si estuvieran conectados directo: el paquete de PC-SP-01 cruza el túnel hasta SRV-SS-01 sin ver los equipos del proveedor.',
 forti:'Cae el underlay de la Ruta B y el túnel VXLAN VNI 10100 cae con él. El paquete regresa a SW-SP-EDGE01 y entra al túnel de respaldo VNI 10200 entre R-SP-S2S02 y R-SS-S2S02 hasta SRV-SS-01.',
 acc:'Cae el túnel de respaldo VNI 10200 (Ruta A). El tráfico sigue por el túnel activo VNI 10100 entre R-SP-S2S01 y R-SS-S2S01, pero ya no queda respaldo.'};
var st={view:'ovl',fail:'none',paused:reduce,sel:'pc'},gP=$('packets'),SPEED=210,env,tpos=0,hold=0;
function makeEnv(){env=mk('g',{class:'env'},gP);mk('rect',{x:-11,y:-7.5,width:22,height:15,rx:2,class:'env-b'},env);mk('path',{d:'M-11,-7 L0,1.5 L11,-7',class:'env-f'},env)}
function rebuild(){var a=pts(st.fail);route.setAttribute('d','M'+a.map(function(q){return q[0].toFixed(1)+','+q[1].toFixed(1)}).join(' L'));rlen=route.getTotalLength();tpos=0;hold=0;
 while(gX.firstChild)gX.removeChild(gX.firstChild);
 var c=SC[st.fail],XM=function(m){mk('path',{d:'M'+(m[0]-7)+','+(m[1]-7)+' l14,14 M'+(m[0]+7)+','+(m[1]-7)+' l-14,14',class:'xm'},gX)};
 if(c.xm)c.xm.forEach(function(r){XM(wx(r[0],r[1]))});else if(c.xe)XM(ex(c.xe[0],c.xe[1]));else if(c.x)XM(mid(c.x[0],c.x[1],.55));
 var el=$('envlbl');if(el)el.textContent='Paquete '+c.lbl;
 if(!env)makeEnv();place()}
function place(){var q=route.getPointAtLength(Math.min(tpos,rlen));env.setAttribute('transform','translate('+q.x.toFixed(1)+' '+q.y.toFixed(1)+')')}
function paint(){Object.keys(lkEl).forEach(function(id){var o=lkEl[id],l=o.l;
  var c=SC[st.fail],bad=(c.bad||[]).indexOf(id)>-1||(!!c.badF&&l.f===c.badF);
  o.el.classList.toggle('failed',bad);o.el.classList.remove('dim')});
 Object.keys(ndEl).forEach(function(id){var o=ndEl[id];o.el.classList.toggle('failed',(SC[st.fail].badN||[]).indexOf(id)>-1);o.el.classList.remove('dim');o.el.classList.toggle('sel',id===st.sel)});
 var O=st.view==='ovl',UN=['s2s02-accc','accc-acca','acca-as2s02','s2s01-forc','forc-fora','fora-as2s01'];
 $('topo').classList.toggle('ovl',O);var lw=$('topo').closest('.dwrap');if(lw)lw.classList.toggle('ovlon',O);
 /* overlay: el proveedor queda tenue y el túnel visible; al pasar el mouse por el Service Provider se invierte */
 var U=[];UN.forEach(function(id){U.push(lkEl[id].el)});['accc','acca','forc','fora'].forEach(function(id){U.push(ndEl[id].el)});
 lbEl.forEach(function(o){var t=o.el.textContent;if(/^iBGP AS645|^10\.255\.0\./.test(t)){U.push(o.el);if(o.bg)U.push(o.bg)}});U=U.concat(SPU);
 /* sin mouse el proveedor no se ve nada, igual que las etiquetas VLAN */ var H=!!(O&&st.hov);U.forEach(function(e){e.classList.remove('dim');e.classList.toggle('dim0',O&&!H)});
 lbEl.forEach(function(o){if(/^iBGP AS645/.test(o.el.textContent)){o.el.classList.toggle('dim0',O&&!H);if(o.bg)o.bg.classList.toggle('dim0',O&&!H)}
  /* en la vista de túnel la IP va en el medio del túnel; con el mouse en el Service Provider se ve la VLAN L2 que entrega el proveedor */
  if(/^10\.255\.0\./.test(o.el.textContent)){o.el.classList.toggle('dim0',O);if(o.bg)o.bg.classList.toggle('dim0',O)}});
 gVl.classList.toggle('on',H);gVt.classList.toggle('on',H);gTun.classList.toggle('tdim',H)
 TUN.A.tube.classList.toggle('failed',st.fail==='acc');TUN.A.core.classList.toggle('failed',st.fail==='acc');
 TUN.B.tube.classList.toggle('failed',st.fail==='forti');TUN.B.core.classList.toggle('failed',st.fail==='forti');
 $('status').textContent=(ovl()?MSGO:MSG)[st.fail]}
function select(id){st.sel=id;var n=P[id];$('d-title').textContent=n.t;$('d-role').textContent=n.r;var dl=$('d-rows');dl.textContent='';
 n.rows.forEach(function(r){var d=document.createElement('div'),a=document.createElement('dt'),b=document.createElement('dd');a.textContent=r[0];b.textContent=r[1];d.appendChild(a);d.appendChild(b);dl.appendChild(d)});paint()}
function sync(){paint();rebuild()}
$('fail').addEventListener('change',function(e){st.fail=e.target.value;sync()});
$('view').addEventListener('change',function(e){st.view=e.target.value;sync()});
(function(){var sv=$('topo');function hv(e){if(!SPB||st.view!=='ovl')return;var m=sv.getScreenCTM();if(!m)return;var p=sv.createSVGPoint();p.x=e.clientX;p.y=e.clientY;p=p.matrixTransform(m.inverse());
 var h=p.x>=SPB[0]&&p.x<=SPB[2]&&p.y>=SPB[1]&&p.y<=SPB[3];if(h!==!!st.hov){st.hov=h;paint()}}
 sv.addEventListener('pointermove',hv);sv.addEventListener('pointerdown',hv);sv.addEventListener('pointerleave',function(){if(st.hov){st.hov=false;paint()}})})();
var pb=$('pause');function pl(){pb.textContent=st.paused?'Reanudar animación':'Pausar animación';pb.setAttribute('aria-pressed',st.paused)}
pb.addEventListener('click',function(){st.paused=!st.paused;pl()});pl();
var last=0,pgP=document.querySelector('[data-page="proyectos"]');function frame(ts){if(!last)last=ts;var dt=Math.min(.05,(ts-last)/1000);last=ts;
 if(!pgP.hidden){tryZones();if(!rlen)rebuild()}
 if(!st.paused&&!pgP.hidden&&rlen){if(tpos>=rlen){hold+=dt;env.classList.add('ok');if(hold>1){tpos=0;hold=0;env.classList.remove('ok')}}else tpos+=SPEED*dt;place()}requestAnimationFrame(frame)}
select('pc');rebuild();requestAnimationFrame(frame);
})();
