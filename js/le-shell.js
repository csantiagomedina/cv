/* Simulador Linux Essentials · CASMITPro */
const SH=(function(){var module={exports:{}};
/* ===== Terminal Linux simulada · CASMITPro · Simulador Linux Essentials =====
   Bash simplificado sobre un sistema de archivos en memoria (Ubuntu 24.04 simulado).
   Sin DOM: lo usan la página y las pruebas automáticas. */
const HOST="lpi-lab",ME="estudiante";
const MON=["Jan","Feb","Mar","Apr","May","Jun","Jul","Aug","Sep","Oct","Nov","Dec"];
const pad=(s,n,r)=>{s=String(s);while(s.length<n)s=r?s+" ":" "+s;return s};
function stampNow(){const d=new Date();return MON[d.getMonth()]+" "+pad(d.getDate(),2)+" "+String(d.getHours()).padStart(2,"0")+":"+String(d.getMinutes()).padStart(2,"0")}
const D0="Dec 15 09:12";
function dn(m,u,g,t){return {t:"d",m,u:u||"root",g:g||u||"root",c:{},ts:t||D0}}
function fn(x,m,u,g,t){return {t:"f",m:m==null?0o644:m,u:u||"root",g:g||u||"root",x:x||"",ts:t||D0}}
function ln(to,u,g){return {t:"l",m:0o777,u:u||"root",g:g||u||"root",to,ts:D0}}
function dev(k,maj){return {t:"f",dv:k,m:k==="b"?0o660:0o666,u:"root",g:k==="b"?"disk":"root",x:"",ts:D0,maj}}

/* ---------- sistema de archivos base ---------- */
const BIN="bash cat chmod chown chgrp cp date dmesg echo false grep gzip gunzip hostname ip journalctl kill less ln ls mkdir more mv nano ping ps pwd rm rmdir sed sort ss su sudo systemctl tar touch true uname vi vim which wc head tail cut uniq find xz bzip2 zip unzip file id whoami groups free top man passwd ssh scp ssh-keygen apt dpkg host resolvectl tee tr env history type lsblk lspci lsusb lsmod df du mount uptime w who last seq sleep clear".split(" ");
const SBIN="useradd usermod userdel groupadd groupdel adduser ip modprobe shutdown reboot".split(" ");
function baseFS(){
  const r=dn(0o755);const C=(p,n)=>{p.c[Object.keys(n)[0]]=Object.values(n)[0];return Object.values(n)[0]};
  r.c.bin=ln("usr/bin");r.c.sbin=ln("usr/sbin");r.c.lib=ln("usr/lib");
  const boot=r.c.boot=dn(0o755);boot.c["vmlinuz-6.8.0-45-generic"]=fn("\u0000BIN",0o600);boot.c["initrd.img-6.8.0-45-generic"]=fn("\u0000BIN",0o644);boot.c.grub=dn(0o755);boot.c.grub.c["grub.cfg"]=fn("# GRUB2 (simulado)\nset default=0\nset timeout=5\nmenuentry 'Ubuntu' {\n  linux /boot/vmlinuz-6.8.0-45-generic root=/dev/sda2 ro quiet splash\n}\n",0o444);
  const d=r.c.dev=dn(0o755);["null","zero","urandom","random","tty","console"].forEach(n=>d.c[n]=dev("c"));["sda","sda1","sda2"].forEach(n=>d.c[n]=dev("b"));d.c.shm=dn(0o1777);
  const e=r.c.etc=dn(0o755);
  e.c.hostname=fn(HOST+"\n");
  e.c.hosts=fn("127.0.0.1\tlocalhost\n127.0.1.1\t"+HOST+"\n192.168.1.20\tservidor servidor.casmitpro.local\n\n::1\tip6-localhost ip6-loopback\n");
  e.c["resolv.conf"]=ln("../run/systemd/resolve/stub-resolv.conf");
  e.c["os-release"]=fn('PRETTY_NAME="Ubuntu 24.04.1 LTS"\nNAME="Ubuntu"\nVERSION_ID="24.04"\nVERSION="24.04.1 LTS (Noble Numbat)"\nID=ubuntu\nID_LIKE=debian\nHOME_URL="https://www.ubuntu.com/"\n');
  e.c.fstab=fn("# /etc/fstab (simulado)\nUUID=3f2a-77c1  /boot/efi  vfat  umask=0077  0  1\nUUID=9b1e0d2c   /          ext4  errors=remount-ro  0  1\n/swap.img       none       swap  sw  0  0\n");
  e.c.shells=fn("/bin/sh\n/bin/bash\n/usr/bin/bash\n/bin/dash\n");
  e.c["login.defs"]=fn("UID_MIN\t\t\t 1000\nUID_MAX\t\t\t60000\nUSERGROUPS_ENAB yes\n");
  e.c.skel=dn(0o755);e.c.skel.c[".bashrc"]=fn("# ~/.bashrc\nalias ll='ls -alF'\nexport HISTSIZE=1000\n");e.c.skel.c[".profile"]=fn("# ~/.profile\nif [ -n \"$BASH_VERSION\" ]; then . \"$HOME/.bashrc\"; fi\n");e.c.skel.c[".bash_logout"]=fn("# ~/.bash_logout\nclear\n");
  e.c.ssh=dn(0o755);e.c.ssh.c.sshd_config=fn("# sshd_config (simulado)\nPort 22\nPermitRootLogin prohibit-password\nPubkeyAuthentication yes\nPasswordAuthentication yes\n");
  e.c.apt=dn(0o755);e.c.apt.c["sources.list"]=fn("# Ubuntu usa /etc/apt/sources.list.d/ubuntu.sources\n");
  e.c.nginx=dn(0o755);e.c.nginx.c["nginx.conf"]=fn("user www-data;\nworker_processes auto;\nhttp {\n  include /etc/nginx/sites-enabled/*;\n}\n");
  e.c.crontab=fn("# m h dom mon dow user command\n17 *  * * *  root  cd / && run-parts --report /etc/cron.hourly\n");
  e.c.sudoers=fn("root ALL=(ALL:ALL) ALL\n%sudo ALL=(ALL:ALL) ALL\n",0o440);
  ["passwd","group"].forEach(n=>e.c[n]=fn(""));e.c.shadow=fn("",0o640,"root","shadow");e.c.gshadow=fn("",0o640,"root","shadow");
  const h=r.c.home=dn(0o755);
  const me=h.c[ME]=dn(0o750,ME);
  Object.assign(me.c,{".bashrc":fn("# ~/.bashrc\nalias ll='ls -alF'\nexport HISTSIZE=1000\n",0o644,ME),".profile":fn("# ~/.profile\n",0o644,ME),".ssh":dn(0o700,ME)});
  me.c.Documentos=dn(0o755,ME);me.c.Documentos.c["informe.txt"]=fn("Informe mensual de soporte\nTickets abiertos: 14\nTickets cerrados: 52\nPendiente: revisar el servidor de respaldo\n",0o644,ME);me.c.Documentos.c["notas.md"]=fn("# Notas\n- Estudiar Linux Essentials\n- Practicar comandos todos los días\n",0o644,ME);me.c.Documentos.c["Contrato.TXT"]=fn("Contrato de servicio (borrador)\n",0o644,ME);
  me.c.Descargas=dn(0o755,ME);me.c.Descargas.c["ubuntu-24.04.1-desktop-amd64.iso"]=fn("\u0000BIN",0o644,ME);
  me.c.datos=dn(0o755,ME);
  me.c.datos.c["ventas.csv"]=fn("fecha,sucursal,producto,monto\n2026-12-01,Santiago,router,4500\n2026-12-01,Santo Domingo,switch,12500\n2026-12-02,La Vega,router,4500\n2026-12-02,Santo Domingo,cable,350\n2026-12-03,Santiago,switch,12500\n2026-12-03,Santo Domingo,router,4500\n2026-12-04,Punta Cana,ap,6800\n2026-12-04,Santiago,cable,350\n",0o644,ME);
  me.c.datos.c["accesos.log"]=fn("2026-12-15 08:01:12 INFO login ok usuario=ana ip=192.168.1.31\n2026-12-15 08:03:40 WARN login fallido usuario=root ip=203.0.113.9\n2026-12-15 08:03:44 WARN login fallido usuario=root ip=203.0.113.9\n2026-12-15 08:05:02 INFO login ok usuario=luis ip=192.168.1.32\n2026-12-15 08:07:19 ERROR disco lleno en /var/backups\n2026-12-15 08:10:55 WARN login fallido usuario=admin ip=198.51.100.7\n2026-12-15 08:12:30 INFO logout usuario=ana\n2026-12-15 08:20:08 ERROR servicio nginx no responde\n2026-12-15 08:21:14 INFO login ok usuario=ana ip=192.168.1.31\n",0o644,ME);
  me.c.datos.c["usuarios.txt"]=fn("ana\nluis\nmaria\nana\npedro\nluis\nana\n",0o644,ME);
  me.c.datos.c["ips.txt"]=fn("192.168.1.31\n10.0.0.5\n192.168.1.32\n172.16.4.1\n192.168.1.31\n8.8.8.8\n",0o644,ME);
  me.c.fotos=dn(0o755,ME);["playa.jpg","montana.jpg","logo.png","fondo.png"].forEach(n=>me.c.fotos.c[n]=fn("\u0000BIN",0o644,ME));
  me.c.scripts=dn(0o755,ME);me.c.scripts.c["README"]=fn("Guarda aquí tus scripts de práctica.\n",0o644,ME);
  h.c.ana=dn(0o750,"ana");h.c.ana.c["proyecto.txt"]=fn("Proyecto de inventario de red\n",0o640,"ana");
  r.c.media=dn(0o755);r.c.mnt=dn(0o755);r.c.opt=dn(0o755);r.c.srv=dn(0o755);r.c.srv.c.web=dn(0o755);r.c.srv.c.web.c["index.html"]=fn("<h1>Hola desde lpi-lab</h1>\n");
  const p=r.c.proc=dn(0o555);
  p.c.cpuinfo=fn("processor\t: 0\nvendor_id\t: GenuineIntel\nmodel name\t: Intel(R) Core(TM) i5-10500 CPU @ 3.10GHz\ncpu cores\t: 2\n\nprocessor\t: 1\nvendor_id\t: GenuineIntel\nmodel name\t: Intel(R) Core(TM) i5-10500 CPU @ 3.10GHz\ncpu cores\t: 2\n",0o444);
  p.c.meminfo=fn("MemTotal:        4012364 kB\nMemFree:         1803220 kB\nMemAvailable:    2950112 kB\nSwapTotal:       2097148 kB\nSwapFree:        2097148 kB\n",0o444);
  p.c.version=fn("Linux version 6.8.0-45-generic (buildd@lcy02-amd64-075) (gcc 13.2.0) #45-Ubuntu SMP PREEMPT_DYNAMIC\n",0o444);
  p.c.uptime=fn("185342.71 362011.40\n",0o444);p.c.cmdline=fn("BOOT_IMAGE=/boot/vmlinuz-6.8.0-45-generic root=/dev/sda2 ro quiet splash\n",0o444);
  r.c.root=dn(0o700);r.c.root.c[".bashrc"]=fn("# root\n");
  const run=r.c.run=dn(0o755);run.c.systemd=dn(0o755);run.c.systemd.c.resolve=dn(0o755);run.c.systemd.c.resolve.c["stub-resolv.conf"]=fn("# Gestionado por systemd-resolved\nnameserver 127.0.0.53\noptions edns0 trust-ad\nsearch casmitpro.local\n");
  const sys=r.c.sys=dn(0o555);sys.c.class=dn(0o755);sys.c.class.c.net=dn(0o755);["lo","enp0s3"].forEach(n=>sys.c.class.c.net.c[n]=dn(0o755));sys.c.block=dn(0o755);["sda"].forEach(n=>sys.c.block.c[n]=dn(0o755));
  r.c.tmp=dn(0o1777);r.c.tmp.c["sesion.lock"]=fn("812\n",0o644,ME);
  const u=r.c.usr=dn(0o755);u.c.bin=dn(0o755);u.c.sbin=dn(0o755);u.c.lib=dn(0o755);u.c.local=dn(0o755);u.c.local.c.bin=dn(0o755);
  BIN.forEach(n=>u.c.bin.c[n]=fn("\u0000BIN",0o755));SBIN.forEach(n=>u.c.sbin.c[n]=fn("\u0000BIN",0o755));u.c.bin.c.passwd.m=0o4755;u.c.bin.c.sudo.m=0o4755;u.c.bin.c.vi=ln("vim");
  u.c.share=dn(0o755);u.c.share.c.doc=dn(0o755);["bash","tar","coreutils","grep","openssh-client"].forEach(n=>{u.c.share.c.doc.c[n]=dn(0o755);u.c.share.c.doc.c[n].c.copyright=fn("Licencia: GPL-3+ (simulado)\n")});
  const v=r.c.var=dn(0o755);v.c.tmp=dn(0o1777);v.c.log=dn(0o775,"root","syslog");v.c.backups=dn(0o755);v.c.www=dn(0o755);v.c.www.c.html=dn(0o755);v.c.www.c.html.c["index.nginx-debian.html"]=fn("<h1>Welcome to nginx!</h1>\n");
  v.c.log.c.syslog=fn("Dec 16 08:00:01 lpi-lab CRON[1201]: (root) CMD (run-parts /etc/cron.hourly)\nDec 16 08:05:12 lpi-lab systemd[1]: Started ssh.service - OpenBSD Secure Shell server.\nDec 16 08:07:19 lpi-lab kernel: EXT4-fs warning (device sda2): disco casi lleno\n",0o640,"syslog","adm");
  v.c.log["auth.log"]=null;delete v.c.log["auth.log"];
  v.c.log.c["auth.log"]=fn("Dec 16 08:03:40 lpi-lab sshd[1302]: Failed password for root from 203.0.113.9 port 51544 ssh2\nDec 16 08:05:02 lpi-lab sshd[1310]: Accepted publickey for estudiante from 192.168.1.32 port 50122 ssh2\n",0o640,"syslog","adm");
  v.c.log["dpkg.log"]=null;delete v.c.log["dpkg.log"];v.c.log.c["dpkg.log"]=fn("2026-12-10 10:01:22 install nginx:amd64 <none> 1.24.0-2ubuntu7\n");
  return r;
}
function baseUsers(){return {
  users:[["root",0,0,"root","/root","/bin/bash"],["daemon",1,1,"daemon","/usr/sbin","/usr/sbin/nologin"],["www-data",33,33,"www-data","/var/www","/usr/sbin/nologin"],["sshd",109,65534,"","/run/sshd","/usr/sbin/nologin"],[ME,1000,1000,"Estudiante LPI","/home/"+ME,"/bin/bash"],["ana",1001,1001,"Ana Pérez","/home/ana","/bin/bash"]].map(a=>({n:a[0],uid:a[1],gid:a[2],gc:a[3],home:a[4],sh:a[5],pw:a[0]===ME||a[0]==="ana"?"set":a[0]==="root"?"lock":"*"})),
  groups:[["root",0],["daemon",1],["adm",4,[ME]],["sudo",27,[ME]],["www-data",33],["shadow",42],["users",100],["nogroup",65534],["syslog",104],["disk",6],[ME,1000],["ana",1001]].map(a=>({n:a[0],gid:a[1],mem:a[2]||[]}))}}
function syncEtc(st){const e=st.fs.c.etc.c;
  e.passwd.x=st.users.map(u=>[u.n,"x",u.uid,u.gid,u.gc,u.home,u.sh].join(":")).join("\n")+"\n";
  e.group.x=st.groups.map(g=>[g.n,"x",g.gid,g.mem.join(",")].join(":")).join("\n")+"\n";
  e.shadow.x=st.users.map(u=>[u.n,u.pw==="set"?"$y$j9T$simulado$"+u.n.length+"Xq2":u.pw==="lock"?"!":u.pw==="none"?"!":"*","20437","0","99999","7","","",""].join(":")).join("\n")+"\n";
  e.gshadow.x=st.groups.map(g=>[g.n,"!","",g.mem.join(",")].join(":")).join("\n")+"\n"}
function baseSvc(){return {
  ssh:{u:"ssh.service",d:"OpenBSD Secure Shell server",a:1,e:1,pid:812,mem:"5.2M"},
  cron:{u:"cron.service",d:"Regular background program processing daemon",a:1,e:1,pid:640,mem:"1.1M"},
  nginx:{u:"nginx.service",d:"A high performance web server and a reverse proxy server",a:0,e:0,pid:0,mem:"0B",fail:"nginx no responde (simulado: arranca con systemctl start)"},
  "systemd-journald":{u:"systemd-journald.service",d:"Journal Service",a:1,e:1,pid:301,mem:"9.8M"},
  "systemd-resolved":{u:"systemd-resolved.service",d:"Network Name Resolution",a:1,e:1,pid:577,mem:"7.6M"},
  cups:{u:"cups.service",d:"CUPS Scheduler",a:0,e:0,pid:0,mem:"0B"}}}
function baseProcs(){return [[1,"root","/sbin/init splash",0.0,0.3],[301,"root","/usr/lib/systemd/systemd-journald",0.0,0.4],[577,"systemd-resolve","/usr/lib/systemd/systemd-resolved",0.0,0.3],[640,"root","/usr/sbin/cron -f -P",0.0,0.1],[812,"root","sshd: /usr/sbin/sshd -D [listener]",0.0,0.2],[1310,ME,"sshd: estudiante@pts/0",0.0,0.2],[1311,ME,"-bash",0.0,0.1],[1420,ME,"python3 reporte.py",38.5,2.1],[1433,"ana","vim proyecto.txt",0.0,0.3]].map(a=>({pid:a[0],u:a[1],cmd:a[2],cpu:a[3],mem:a[4]}))}

/* ---------- estado ---------- */
function newState(setup){
  const U=baseUsers();
  const st={fs:baseFS(),users:U.users,groups:U.groups,user:ME,stack:[],cwd:"/home/"+ME,old:"/home/"+ME,env:{HOME:"/home/"+ME,USER:ME,SHELL:"/bin/bash",PATH:"/usr/local/bin:/usr/bin:/bin:/usr/sbin:/sbin",LANG:"es_DO.UTF-8",PWD:"/home/"+ME,HOSTNAME:HOST},vars:{},alias:{ll:"ls -alF",la:"ls -A"},svc:baseSvc(),ps:baseProcs(),pkgs:["bash","coreutils","grep","tar","gzip","bzip2","xz-utils","zip","unzip","nano","vim","openssh-client","openssh-server","nginx","cron","iproute2","bind9-host","systemd"],hist:[],log:[],buf:[],hi:-1,last:0,pend:null,ed:null,ver:null,sudoOk:false};
  syncEtc(st);
  if(setup)applySetup(st,setup);
  return st;
}
function applySetup(st,s){
  const asRoot=f=>{const u=st.user;st.user="root";try{f()}finally{st.user=u}};
  asRoot(()=>{
    (s.users||[]).forEach(u=>{if(!st.users.find(x=>x.n===u)){const id=nextId(st);st.groups.push({n:u,gid:id,mem:[]});st.users.push({n:u,uid:id,gid:id,gc:"",home:"/home/"+u,sh:"/bin/bash",pw:"set"});mkdirP(st,"/home/"+u,0o750,u,u)}});
    (s.groups||[]).forEach(g=>{if(!st.groups.find(x=>x.n===g))st.groups.push({n:g,gid:nextId(st,"g"),mem:[]})});
    (s.dirs||[]).forEach(d=>{const [p,m,o]=Array.isArray(d)?d:[d];const own=(o||ME+":"+ME).split(":");mkdirP(st,p,m?parseInt(m,8):0o755,own[0],own[1]||own[0])});
    Object.entries(s.files||{}).forEach(([p,v])=>{const [x,m,o]=Array.isArray(v)?v:[v];const own=(o||ME+":"+ME).split(":");const pr=parentOf(p);mkdirP(st,pr,0o755,own[0],own[1]||own[0]);const R=resolve(st,pr);R.node.c[baseOf(p)]=fn(x,m?parseInt(m,8):0o644,own[0],own[1]||own[0])});
    (s.links||[]).forEach(([p,to])=>{const R=resolve(st,parentOf(p));R.node.c[baseOf(p)]=ln(to,ME,ME)});
    (s.rm||[]).forEach(p=>{const R=resolve(st,p,false);if(R.node)delete R.parent.c[R.name]});
    if(s.svc)Object.entries(s.svc).forEach(([k,v])=>Object.assign(st.svc[k],v));
  });
  syncEtc(st);if(s.cwd){st.cwd=s.cwd;st.env.PWD=s.cwd}
}
function nextId(st){let id=1002;while(st.users.some(u=>u.uid===id)||st.groups.some(g=>g.gid===id))id++;return id}

/* ---------- rutas ---------- */
const parentOf=p=>{const a=p.replace(/\/+$/,"").split("/");a.pop();return a.join("/")||"/"};
const baseOf=p=>p.replace(/\/+$/,"").split("/").pop();
function absParts(st,p){let s=p;if(s==="~"||s.startsWith("~/"))s=st.env.HOME+s.slice(1);const a=(s.startsWith("/")?s:st.cwd+"/"+s).split("/");const o=[];for(const x of a){if(!x||x===".")continue;if(x==="..")o.pop();else o.push(x)}return o}
const absPath=(st,p)=>"/"+absParts(st,p).join("/");
function resolve(st,p,follow=true,depth=0){
  const parts=absParts(st,p);let node=st.fs,parent=null,name="",path=[];
  for(let i=0;i<parts.length;i++){
    if(!node||node.t!=="d")return {err:node?"ENOTDIR":"ENOENT"};
    if(st.user!=="root"&&!acc(st,node,1))return {err:"EACCES"};
    parent=node;name=parts[i];node=node.c[name];path.push(name);
    if(node&&node.t==="l"&&(follow||i<parts.length-1)){if(depth>8)return {err:"ELOOP"};const tg=node.to.startsWith("/")?node.to:"/"+path.slice(0,-1).join("/")+"/"+node.to;const r=resolve(st,tg+(i<parts.length-1?"/"+parts.slice(i+1).join("/"):""),follow,depth+1);return r}
  }
  return {node,parent,name,path:"/"+path.join("/")};
}
function uidOf(st,n){const u=st.users.find(x=>x.n===n);return u?u.uid:null}
function inGroup(st,user,g){const u=st.users.find(x=>x.n===user);const G=st.groups.find(x=>x.n===g);if(!u||!G)return false;return u.gid===G.gid||G.mem.includes(user)}
function acc(st,node,bit){if(st.user==="root")return bit!==1||node.t==="d"||(node.m&0o111)!==0;let m=node.m;if(node.u===st.user)return ((m>>6)&bit)!==0;if(inGroup(st,st.user,node.g))return ((m>>3)&bit)!==0;return (m&bit)!==0}
function mkdirP(st,p,m,u,g){let cur=st.fs;for(const x of absParts(st,p)){if(!cur.c[x])cur.c[x]=dn(m||0o755,u,g);cur=cur.c[x];if(cur.t==="l"){cur=resolve(st,absPath(st,p)).node||cur}}return cur}
const ERR={ENOENT:"No such file or directory",ENOTDIR:"Not a directory",EACCES:"Permission denied",ELOOP:"Too many levels of symbolic links",EISDIR:"Is a directory",EEXIST:"File exists",ENOTEMPTY:"Directory not empty",EPERM:"Operation not permitted"};
function getFile(st,p,cmd){const r=resolve(st,p);if(r.err)return {e:`${cmd}: ${p}: ${ERR[r.err]}`};if(!r.node)return {e:`${cmd}: ${p}: ${ERR.ENOENT}`};if(r.node.t==="d")return {e:`${cmd}: ${p}: ${ERR.EISDIR}`};if(!acc(st,r.node,4))return {e:`${cmd}: ${p}: ${ERR.EACCES}`};return {node:r.node,x:r.node.dv?"":r.node.x}}
function writeFile(st,p,x,append,cmd){
  const r=resolve(st,p);if(r.err)return `${cmd||"bash"}: ${p}: ${ERR[r.err]}`;
  if(r.node){if(r.node.t==="d")return `${cmd||"bash"}: ${p}: ${ERR.EISDIR}`;if(r.node.dv)return "";if(!acc(st,r.node,2))return `${cmd||"bash"}: ${p}: ${ERR.EACCES}`;r.node.x=append?r.node.x+x:x;r.node.ts=stampNow();return ""}
  const pr=resolve(st,parentOf(absPath(st,p)));if(pr.err||!pr.node)return `${cmd||"bash"}: ${p}: ${ERR.ENOENT}`;if(pr.node.t!=="d")return `${cmd||"bash"}: ${p}: ${ERR.ENOTDIR}`;
  if(!acc(st,pr.node,2))return `${cmd||"bash"}: ${p}: ${ERR.EACCES}`;
  const ug=prim(st);pr.node.c[baseOf(absPath(st,p))]=fn(x,0o664&~0o002,st.user,ug,stampNow());return ""}
const prim=st=>{const u=st.users.find(x=>x.n===st.user);const g=u&&st.groups.find(x=>x.gid===u.gid);return g?g.n:st.user};
const isBin=x=>typeof x==="string"&&x.charCodeAt(0)===0;
const kindOf=x=>!isBin(x)?"txt":x.slice(1,4);
function sizeOf(n){if(n.t==="d")return 4096;if(n.t==="l")return n.to.length;if(n.dv)return 0;const x=n.x;if(!isBin(x))return new TextEncoder().encode(x).length;const k=kindOf(x);if(k==="BIN")return n.size||(83886+((x.length*7919)%400000));const inner=x.slice(4).length;return Math.max(120,Math.round(inner*(k==="TAR"?1.1:k==="ZIP"?0.55:k==="GZ\u0000"?0.42:0.38)))}

/* ---------- formato ---------- */
function modeStr(n){const t=n.t==="d"?"d":n.t==="l"?"l":n.dv?(n.dv==="b"?"b":"c"):"-";const m=n.m;let s="";const R="rwxrwxrwx";for(let i=0;i<9;i++)s+=(m&(1<<(8-i)))?R[i]:"-";
  const sp=s.split("");if(m&0o4000)sp[2]=sp[2]==="x"?"s":"S";if(m&0o2000)sp[5]=sp[5]==="x"?"s":"S";if(m&0o1000)sp[8]=sp[8]==="x"?"t":"T";return t+sp.join("")}
const octStr=m=>((m&0o7000)?(m&0o7777).toString(8).padStart(4,"0"):(m&0o777).toString(8).padStart(3,"0"));
function human(b){if(b<1024)return String(b);const u=["K","M","G","T"];let i=-1;do{b/=1024;i++}while(b>=1024&&i<3);return (b<10?b.toFixed(1):Math.round(b))+u[i]}
function nlink(n){if(n.t!=="d")return 1;return 2+Object.values(n.c).filter(x=>x.t==="d").length}

/* ---------- tokenizador y expansión ---------- */
function splitTop(s,seps){ /* divide respetando comillas y $( ) */
  const out=[];let cur="",q=null,dp=0;
  for(let i=0;i<s.length;i++){const ch=s[i];
    if(q){cur+=ch;if(ch==="\\"&&q==='"'&&i+1<s.length){cur+=s[++i];continue}if(ch===q)q=null;continue}
    if(ch==="\\"){cur+=ch+(s[i+1]||"");i++;continue}
    if(ch==="'"||ch==='"'||ch==="`"){q=ch;cur+=ch;continue}
    if(ch==="$"&&s[i+1]==="("){dp++;cur+="$(";i++;continue}
    if(ch==="("&&dp){dp++;cur+=ch;continue}
    if(ch===")"&&dp){dp--;cur+=ch;continue}
    if(!dp){let hit=null;for(const sp of seps)if(s.startsWith(sp,i)){hit=sp;break}
      if(hit){out.push(cur,hit);cur="";i+=hit.length-1;continue}}
    cur+=ch}
  out.push(cur);return {parts:out,open:!!q||dp>0};
}
function getVar(st,n){if(n==="?")return String(st.last);if(n==="#")return String((st.args||[]).length);if(n==="@"||n==="*")return (st.args||[]).join(" ");if(n==="$")return "1311";if(n==="0")return st.scriptName||"bash";if(/^[1-9]$/.test(n))return (st.args||[])[+n-1]||"";if(n in st.vars)return st.vars[n];if(n in st.env)return st.env[n];return ""}
function arith(st,ex){const e=ex.replace(/\$?([A-Za-z_]\w*)/g,(m,v)=>{const x=getVar(st,v);return /^-?\d+$/.test(x)?x:"0"});if(!/^[\d\s+\-*/%()<>=!]*$/.test(e))return "0";try{const v=Function('"use strict";return ('+e.replace(/\//g,"/")+")")();return String(Math.trunc(v))}catch(x){return "0"}}
/* Devuelve lista de palabras {s, g(glob permitido)} */
function words(st,str){
  const W=[];let cur=null,i=0;const s=str;const push=()=>{if(cur!==null)W.push(cur);cur=null};const add=(t,glob)=>{if(cur===null)cur={s:"",g:true,raw:""};cur.s+=t;if(!glob)cur.lit=(cur.lit||"")+t.replace(/./g,"\u0001")};
  const lit=t=>{if(cur===null)cur={s:"",g:true};cur.s+=t;cur.q=(cur.q||[]);for(const c of t)cur.q.push(1)};
  const plain=t=>{if(cur===null)cur={s:"",g:true};cur.s+=t;cur.q=(cur.q||[]);for(const c of t)cur.q.push(0)};
  const dollar=()=>{ /* en s[i]==='$' */
    if(s[i+1]==="("&&s[i+2]==="("){let d=0,j=i+1;for(;j<s.length;j++){if(s[j]==="(")d++;else if(s[j]===")"){d--;if(!d)break}}const ex=s.slice(i+3,j-1);i=j+1;return arith(st,ex)}
    if(s[i+1]==="("){let d=0,j=i+1;for(;j<s.length;j++){if(s[j]==="(")d++;else if(s[j]===")"){d--;if(!d)break}}const sub=s.slice(i+2,j);i=j+1;return runCapture(st,sub).replace(/\n+$/,"")}
    if(s[i+1]==="{"){const j=s.indexOf("}",i);const n=s.slice(i+2,j);i=j+1;return getVar(st,n)}
    const m=/^[A-Za-z_]\w*|^[0-9?#@*$]/.exec(s.slice(i+1));if(!m){i++;return "$"}i+=1+m[0].length;return getVar(st,m[0])};
  while(i<s.length){const ch=s[i];
    if(ch===" "||ch==="\t"){push();i++;continue}
    if(ch==="'"){const j=s.indexOf("'",i+1);const t=j<0?s.slice(i+1):s.slice(i+1,j);lit(t);i=j<0?s.length:j+1;continue}
    if(ch==='"'){i++;let t="";while(i<s.length&&s[i]!=='"'){if(s[i]==="\\"&&'"\\$`'.includes(s[i+1])){t+=s[i+1];i+=2;continue}if(s[i]==="$"){t+=dollar();continue}t+=s[i];i++}i++;lit(t);continue}
    if(ch==="\\"){lit(s[i+1]||"");i+=2;continue}
    if(ch==="`"){const j=s.indexOf("`",i+1);const sub=s.slice(i+1,j<0?s.length:j);i=j<0?s.length:j+1;plain(runCapture(st,sub).replace(/\n+$/,""));continue}
    if(ch==="$"){const v=dollar();if(cur===null&&v===""){/* variable vacía sin comillas */const nx=s[i];if(nx===undefined||nx===" "){continue}}
      const ps=v.split(/\s+/);ps.forEach((p,k)=>{if(k>0){push()}if(p!==""||k===0)plain(p)});continue}
    if(ch==="~"&&cur===null&&(s[i+1]===undefined||s[i+1]==="/"||s[i+1]===" ")){plain(st.env.HOME);i++;continue}
    plain(ch);i++}
  push();return W;
}
function globRe(p){let r="^";for(let i=0;i<p.length;i++){const c=p[i];if(c==="*")r+="[^/]*";else if(c==="?")r+="[^/]";else if(c==="["){const j=p.indexOf("]",i+1);if(j<0){r+="\\[";continue}let cls=p.slice(i+1,j);if(cls[0]==="!")cls="^"+cls.slice(1);r+="["+cls.replace(/\\/g,"\\\\")+"]";i=j}else r+=c.replace(/[.+^${}()|\\]/g,"\\$&")}return new RegExp(r+"$")}
function expandGlob(st,w){
  const unq=[...w.s].map((c,k)=>(w.q&&w.q[k])?c.replace(/[*?[\]]/g,"\\$&"):c).join("");
  if(!/(^|[^\\])[*?[]/.test(unq))return [w.s];
  const abs=w.s.startsWith("/");const segs=unq.split("/");let cands=[abs?"/":""];
  for(let k=0;k<segs.length;k++){const sg=segs[k];if(sg===""&&k===0)continue;if(sg===""){continue}
    const next=[];for(const base of cands){const glob=/(^|[^\\])[*?[]/.test(sg);const name=sg.replace(/\\(.)/g,"$1");
      if(!glob){next.push(base+(base&&!base.endsWith("/")?"/":"")+name);continue}
      const r=resolve(st,base||".");if(!r.node||r.node.t!=="d"||!acc(st,r.node,4))continue;const re=globRe(sg);
      Object.keys(r.node.c).sort((a,b)=>a.localeCompare(b,"es")).forEach(n=>{if(n[0]==="."&&sg[0]!==".")return;if(re.test(n))next.push(base+(base&&!base.endsWith("/")?"/":"")+n)})}
    cands=next}
  cands=cands.filter(c=>{const r=resolve(st,c,false);return r.node});
  return cands.length?cands:[w.s];
}

/* ---------- ejecución de líneas ---------- */
function runCapture(st,line){const o=[];const save=st.capture;st.capture=o;runList(st,line,null);st.capture=save;return o.join("")}
/* Ejecuta una línea con ; && || y tuberías. Devuelve salida en st.out (terminal) */
function runList(st,line,stdin){
  const {parts}=splitTop(line.replace(/\s&\s*$/,""),["&&","||",";"]);let op=";";
  for(let k=0;k<parts.length;k+=2){const seg=parts[k].trim();const nextOp=parts[k+1];
    if(seg){if(op==="&&"&&st.last!==0){}else if(op==="||"&&st.last===0){}else runPipe(st,seg,stdin)}
    if(st.exitReq)return;
    op=nextOp||";"}
}
function emit(st,t){if(!t)return;if(st.capture)st.capture.push(t);else st.outText+=t}
function emitErr(st,t){if(!t)return;st.outText+=(t.endsWith("\n")?t:t+"\n")}
function runPipe(st,seg,stdin){
  const {parts}=splitTop(seg,["|"]);const cmds=parts.filter((x,k)=>k%2===0);let data=stdin;
  for(let k=0;k<cmds.length;k++){const last=k===cmds.length-1;const r=runSimple(st,cmds[k],data,!last);data=r;}
}
function parseRedir(st,ws){ /* separa redirecciones */
  const args=[],red=[];for(let k=0;k<ws.length;k++){const w=ws[k];const s=w.s;const quoted=w.q&&w.q.some(Boolean);
    const m=!quoted&&/^(\d?|&)(>>|>|<)(&1)?(.*)$/.exec(s);
    if(m&&(m[2]!=="<"||m[1]==="")){let tg=m[4];if(m[3]){red.push({fd:m[1]||"1",op:">&1"});continue}if(!tg){const n=ws[++k];tg=n?n.s:""}red.push({fd:m[1]||(m[2]==="<"?"0":"1"),op:m[2],tg});continue}
    args.push(w)}
  return {args,red}}
function runSimple(st,raw,stdin,piped){
  let line=raw.trim();if(!line)return "";
  /* heredoc ya resuelto en st.here */
  let here=null;const hm=/<<-?\s*['"]?(\w+)['"]?/.exec(line);if(hm&&st.here){here=st.here;st.here=null;line=line.replace(hm[0],"")}
  /* alias */
  const fw=line.split(/\s+/)[0];if(st.alias[fw]&&!st.noAlias)line=st.alias[fw]+line.slice(fw.length);
  /* asignaciones */
  const am=/^([A-Za-z_]\w*)=(.*)$/.exec(line);if(am&&!/\s/.test(am[1])){const ws=words(st,am[2]);const v=ws.map(w=>w.s).join(" ");if(splitTop(am[2],[" "]).parts.length<=1||/^["']/.test(am[2])){st.vars[am[1]]=v;if(am[1] in st.env)st.env[am[1]]=v;st.last=0;return ""}}
  let ws=words(st,line);const {args,red}=parseRedir(st,ws);
  let argv=[];args.forEach(w=>{if(w.q&&w.q.some(Boolean)&&!w.q.some(x=>!x)){argv.push(w.s);return}argv.push(...expandGlob(st,w))});
  if(here!==null)stdin=here;
  for(const r of red)if(r.op==="<"){const f=getFile(st,r.tg,"bash");if(f.e){emitErr(st,f.e.replace(/^bash: /,"bash: "));st.last=1;return ""}stdin=f.x}
  let res;if(!argv.length){res={o:"",c:0}}else res=execCmd(st,argv,stdin);
  let o=res.o||"",e=res.e||"";
  const toOut=[];for(const r of red){if(r.op===">&1"){o+=e;e="";continue}
    if(r.op===">"||r.op===">>"){const txt=r.fd==="2"?e:r.fd==="&"?o+e:o;const w=writeFile(st,r.tg,txt,r.op===">>","bash");if(w){emitErr(st,w);st.last=1}
      if(r.fd==="2")e="";else if(r.fd==="&"){o="";e=""}else o=""}}
  if(e)emitErr(st,e);
  st.last=res.c||0;
  if(piped)return o;
  emit(st,o);return "";
}
function execCmd(st,argv,stdin){
  const name=argv[0];
  if(name.includes("/")||name.startsWith(".")){return runScriptFile(st,name,argv.slice(1))}
  const f=CMD[name];
  if(!f){const sug={dnf:"Este laboratorio usa Ubuntu (familia Debian). Usa apt.",yum:"Este laboratorio usa Ubuntu (familia Debian). Usa apt.",zypper:"Este laboratorio usa Ubuntu (familia Debian). Usa apt.",rpm:"Este laboratorio usa Ubuntu (familia Debian). Usa dpkg o apt.",ifconfig:"ifconfig es obsoleto. Usa ip addr show.",netstat:"netstat es obsoleto. Usa ss.",service:"Usa systemctl.",cls:"En Linux se usa clear."};
    return {e:`${name}: command not found`+(sug[name]?`\n(simulador) ${sug[name]}`:""),c:127}}
  try{return f(st,argv.slice(1),stdin,name)||{c:0}}catch(x){return {e:`${name}: error del simulador`,c:1}}
}

/* ---------- scripts: if / for / while ---------- */
function stmtList(text){
  const L=[];const {parts}=splitTop(text,["\n",";"]);
  parts.forEach((p,k)=>{if(k%2)return;let s=p.trim();if(!s||s.startsWith("#"))return;
    const m=/^(then|do|else)\s+(.+)$/.exec(s);if(m){L.push(m[1]);s=m[2]}
    L.push(s)});return L}
function parseBlock(L,i,ends){const out=[];
  while(i<L.length){const s=L[i];const kw=s.split(/\s+/)[0];
    if(ends.includes(kw)&&(s===kw||kw==="elif"))return [out,i];
    if(kw==="if"){const node={k:"if",br:[],els:null};let cond=s.slice(3);i++;
      while(true){if(L[i]!=="then")throw "inc";const [b,j]=parseBlock(L,i+1,["elif","else","fi"]);node.br.push([cond,b]);i=j;if(i>=L.length)throw "inc";const t=L[i].split(/\s+/)[0];
        if(t==="elif"){cond=L[i].slice(5);i++;continue}
        if(t==="else"){const [b2,j2]=parseBlock(L,i+1,["fi"]);node.els=b2;i=j2;if(i>=L.length)throw "inc"}
        i++;break}
      out.push(node);continue}
    if(kw==="for"){const m=/^for\s+([A-Za-z_]\w*)(?:\s+in\s+(.*))?$/.exec(s);if(!m)throw "syn";i++;if(L[i]!=="do")throw "inc";const [b,j]=parseBlock(L,i+1,["done"]);if(j>=L.length)throw "inc";out.push({k:"for",v:m[1],list:m[2],b});i=j+1;continue}
    if(kw==="while"||kw==="until"){const cond=s.slice(kw.length+1);i++;if(L[i]!=="do")throw "inc";const [b,j]=parseBlock(L,i+1,["done"]);if(j>=L.length)throw "inc";out.push({k:kw,cond,b});i=j+1;continue}
    if(["then","do","fi","done","else","elif"].includes(kw))throw "syn:"+kw;
    out.push({k:"cmd",s});i++}
  if(ends.length)throw "inc";return [out,i]}
function execBlock(st,B,depth){for(const n of B){if(st.exitReq||st.steps++>4000)return;
  if(n.k==="cmd"){runList(st,n.s,null);continue}
  if(n.k==="if"){let done=false;for(const [c,b] of n.br){runList(st,c,null);if(st.last===0){execBlock(st,b);done=true;break}}if(!done&&n.els)execBlock(st,n.els);continue}
  if(n.k==="for"){const items=n.list==null?(st.args||[]):words(st,n.list).flatMap(w=>(w.q&&w.q.some(Boolean)&&!w.q.some(x=>!x))?[w.s]:expandGlob(st,w));for(const it of items){st.vars[n.v]=it;execBlock(st,n.b);if(st.exitReq)return}continue}
  if(n.k==="while"||n.k==="until"){let g=0;while(g++<500){runList(st,n.cond,null);if((st.last===0)!==(n.k==="while"))break;execBlock(st,n.b);if(st.exitReq)return}continue}}}
function runScriptText(st,text,args,name){
  const save={args:st.args,sn:st.scriptName,vars:st.vars};st.args=args;st.scriptName=name;st.vars=Object.assign({},st.vars);st.steps=0;
  let B;try{B=parseBlock(stmtList(text),0,[])[0]}catch(x){st.args=save.args;st.scriptName=save.sn;st.vars=save.vars;return {e:`${name}: line ${text.split("\n").length}: syntax error: unexpected end of file`,c:2}}
  execBlock(st,B);const code=st.exitReq?st.exitCode:st.last;st.exitReq=false;st.args=save.args;st.scriptName=save.sn;st.vars=save.vars;return {c:code}}
function runScriptFile(st,p,args){
  const r=resolve(st,p);if(r.err||!r.node)return {e:`bash: ${p}: ${ERR[r.err||"ENOENT"]}`,c:127};
  if(r.node.t==="d")return {e:`bash: ${p}: Is a directory`,c:126};
  if(!acc(st,r.node,1)||!(r.node.m&0o111))return {e:`bash: ${p}: Permission denied`,c:126};
  if(isBin(r.node.x)){const b=baseOf(p);if(CMD[b])return execCmd(st,[b].concat(args));return {c:0}}
  if(!acc(st,r.node,4))return {e:`bash: ${p}: Permission denied`,c:126};
  const x=r.node.x;const sb=/^#!\s*(\S+)/.exec(x);if(sb&&!/(ba|)sh$/.test(sb[1]))return {e:`(simulador) Solo se ejecutan scripts de Bash. Intérprete: ${sb[1]}`,c:126};
  return runScriptText(st,x,args,p)}

/* ---------- utilidades de opciones ---------- */
function opts(args,withArg,longMap){const f={},a=[];let end=false;
  for(let k=0;k<args.length;k++){const s=args[k];
    if(end||s==="-"||!s.startsWith("-")||/^-\d+$/.test(s)&&!withArg.includes("#")){a.push(s);continue}
    if(s==="--"){end=true;continue}
    if(s.startsWith("--")){const [n,v]=s.slice(2).split("=");const m=(longMap||{})[n];if(m===undefined){f["--"+n]=v===undefined?true:v;continue}if(withArg.includes(m+":")){f[m]=v!==undefined?v:args[++k]}else f[m]=true;continue}
    for(let j=1;j<s.length;j++){const c=s[j];if(withArg.includes(c+":")){f[c]=s.slice(j+1)||args[++k];break}f[c]=(f[c]||0)+1}}
  return {f,a}}
const bad=(cmd,o)=>({e:`${cmd}: invalid option -- '${o}'\nTry '${cmd} --help' for more information.`,c:2});
function needRoot(st,cmd,msg){if(st.user==="root")return null;return {e:msg||`${cmd}: Permission denied.`,c:1}}

/* ---------- comandos ---------- */
const CMD={};
CMD.pwd=st=>({o:st.cwd+"\n"});
CMD.cd=(st,a)=>{let p=a[0];if(p===undefined||p==="~")p=st.env.HOME;if(p==="-"){p=st.old}
  const r=resolve(st,p);if(r.err)return {e:`bash: cd: ${a[0]}: ${ERR[r.err]}`,c:1};if(!r.node)return {e:`bash: cd: ${a[0]}: No such file or directory`,c:1};if(r.node.t!=="d")return {e:`bash: cd: ${a[0]}: Not a directory`,c:1};if(!acc(st,r.node,1))return {e:`bash: cd: ${a[0]}: Permission denied`,c:1};
  st.old=st.cwd;st.cwd=r.path==="/"?"/":r.path;st.env.PWD=st.cwd;st.env.OLDPWD=st.old;return {o:a[0]==="-"?st.cwd+"\n":"",c:0}};
CMD.ls=(st,args)=>{const {f,a}=opts(args,"",{all:"a","almost-all":"A",recursive:"R","human-readable":"h",directory:"d",reverse:"r"});
  for(const k in f)if(!"laAdRh1Frtis".includes(k)&&!k.startsWith("--"))return bad("ls",k);
  const tg=a.length?a:["."];let out=[],err=[],code=0;
  const szOf=n=>f.h?human(sizeOf(n)):String(n.dv?(n.dv==="b"?"8, 0":"1, 3"):sizeOf(n));
  const longBlock=ents=>{const W=[0,0,0,0];ents.forEach(([x,n])=>{W[0]=Math.max(W[0],String(nlink(n)).length);W[1]=Math.max(W[1],n.u.length);W[2]=Math.max(W[2],n.g.length);W[3]=Math.max(W[3],szOf(n).length)});
    return ents.map(([x,n])=>[modeStr(n),pad(nlink(n),W[0]),pad(n.u,W[1],1),pad(n.g,W[2],1),pad(szOf(n),W[3]),n.ts||D0,x+(n.t==="l"?" -> "+n.to:"")].join(" ")).join("\n")};
  const list=(n,path)=>{let names=Object.keys(n.c);if(!f.a&&!f.A)names=names.filter(x=>x[0]!==".");names.sort((x,y)=>x.replace(/^\./,"").localeCompare(y.replace(/^\./,""),"es",{sensitivity:"base"}));if(f.t)names.reverse();if(f.r)names.reverse();
    let ents=names.map(x=>[x,n.c[x]]);if(f.a)ents=[[".",n],["..",n]].concat(ents);
    if(f.l){const tot=ents.reduce((s,[x,e])=>s+Math.ceil(sizeOf(e)/4096)*4,0);return "total "+tot+"\n"+longBlock(ents)}
    return ents.map(([x,e])=>x+(f.F?(e.t==="d"?"/":e.t==="l"?"@":(e.m&0o111&&e.t==="f"&&!e.dv)?"*":""):"")).join(f[1]?"\n":"  ")};
  const files=[],dirs=[];
  for(const p of tg){const fol=!(f.l||f.d)||p.endsWith("/");const rr=resolve(st,p,fol);
    if(rr.err||!rr.node){err.push(`ls: cannot access '${p}': ${ERR[rr.err||"ENOENT"]}`);code=2;continue}
    if(rr.node.t==="d"&&!f.d)dirs.push([p,rr.node,rr.path]);else files.push([p,rr.node])}
  if(files.length)out.push(f.l?longBlock(files):files.map(x=>x[0]).join(f[1]?"\n":"  "));
  const walk=(p,n,path,first)=>{if(!acc(st,n,4)){err.push(`ls: cannot open directory '${p}': Permission denied`);code=2;return}
    const head=(tg.length>1||f.R||files.length)?p+":\n":"";const body=list(n,path);out.push(head+body);
    if(f.R)Object.keys(n.c).filter(x=>(f.a||x[0]!==".")&&n.c[x].t==="d").sort().forEach(x=>walk((p.endsWith("/")?p:p+"/")+x,n.c[x],path+"/"+x))};
  dirs.forEach(([p,n,path])=>walk(p,n,path,true));
  return {o:out.filter(x=>x!=="").join("\n\n")+(out.some(x=>x!=="")?"\n":""),e:err.join("\n"),c:code}};
CMD.dir=CMD.ls;
CMD.echo=(st,a)=>{let n=false,e=false;while(a[0]&&/^-[neE]+$/.test(a[0])){if(a[0].includes("n"))n=true;if(a[0].includes("e"))e=true;a=a.slice(1)}let s=a.join(" ");if(e)s=s.replace(/\\n/g,"\n").replace(/\\t/g,"\t");return {o:s+(n?"":"\n")}};
CMD.printf=(st,a)=>{if(!a.length)return {e:"printf: usage: printf [-v var] format [arguments]",c:2};let fm=a[0].replace(/\\n/g,"\n").replace(/\\t/g,"\t");let k=1;let o=fm.replace(/%[sd]/g,()=>a[k++]||"");return {o}};
CMD.cat=(st,args,stdin)=>{const {f,a}=opts(args,"",{number:"n"});if(!a.length)return {o:stdin||""};let o="",e=[],c=0;
  for(const p of a){if(p==="-"){o+=stdin||"";continue}const r=getFile(st,p,"cat");if(r.e){e.push(r.e);c=1;continue}o+=isBin(r.x)?binTxt(r.x):r.x}
  if(f.n){let i=0;o=o.replace(/\n$/,"").split("\n").map(l=>pad(++i,6)+"\t"+l).join("\n")+"\n"}return {o,e:e.join("\n"),c}};
const binTxt=x=>"\u001f\ufffd\b\u0000\u0000\u0000\u0000\u0000\u0000\u0003\ufffd\ufffd\u0005\ufffd (datos binarios)\n";
CMD.less=(st,a,stdin)=>{const r=CMD.cat(st,a,stdin);if(r.o)r.o+="(simulador: less muestra el archivo completo; en un sistema real navegas con espacio, / para buscar y q para salir)\n";return r};CMD.more=CMD.less;
CMD.tac=(st,a,stdin)=>{const r=CMD.cat(st,a,stdin);r.o=r.o.replace(/\n$/,"").split("\n").reverse().join("\n")+"\n";return r};
function readIn(st,a,stdin,cmd){if(!a.length||a[0]==="-")return {x:stdin||""};let x="";for(const p of a){const r=getFile(st,p,cmd);if(r.e)return {e:r.e};x+=r.x}return {x}}
const lines=x=>x===""?[]:x.replace(/\n$/,"").split("\n");
function headTail(tail){return (st,args,stdin)=>{let n=10;const a=[];let c=false;for(let k=0;k<args.length;k++){const s=args[k];if(s==="-n"){n=args[++k];continue}if(/^-n/.test(s)){n=s.slice(2);continue}if(/^-\d+$/.test(s)){n=s.slice(1);continue}if(s==="-c"){c=+args[++k];continue}if(s==="-f")continue;a.push(s)}
  const from=tail&&String(n).startsWith("+");n=parseInt(String(n).replace("+",""),10);if(isNaN(n))return {e:`${tail?"tail":"head"}: invalid number of lines`,c:1};
  const outs=[];const many=a.length>1;const files=a.length?a:["-"];let err="";
  for(const p of files){const r=p==="-"?{x:stdin||""}:getFile(st,p,tail?"tail":"head");if(r.e){err+=r.e+"\n";continue}let L=lines(r.x);
    if(c!==false){outs.push((many?`==> ${p} <==\n`:"")+(tail?r.x.slice(-c):r.x.slice(0,c)));continue}
    L=tail?(from?L.slice(n-1):L.slice(Math.max(0,L.length-n))):L.slice(0,n);outs.push((many?`==> ${p} <==\n`:"")+L.join("\n")+(L.length?"\n":""))}
  return {o:outs.join("\n"),e:err.trim(),c:err?1:0}}}
CMD.head=headTail(false);CMD.tail=headTail(true);
CMD.wc=(st,args,stdin)=>{const {f,a}=opts(args,"",{lines:"l",words:"w",bytes:"c",chars:"m"});const show=f.l||f.w||f.c||f.m?f:{l:1,w:1,c:1};const files=a.length?a:[null];const rows=[];let tot=[0,0,0],err="";
  for(const p of files){const r=p===null?{x:stdin||""}:getFile(st,p,"wc");if(r.e){err+=r.e+"\n";continue}const x=r.x;const v=[(x.match(/\n/g)||[]).length,(x.trim().match(/\S+/g)||[]).length,new TextEncoder().encode(x).length];tot=tot.map((t,i)=>t+v[i]);
    rows.push([v,p])}
  if(files.length>1)rows.push([tot,"total"]);
  const fmt=([v,p])=>{const c=[];if(show.l)c.push(v[0]);if(show.w)c.push(v[1]);if(show.c||show.m)c.push(v[2]);const w=c.length===1&&p===null?0:String(Math.max(...rows.map(r=>Math.max(...r[0])))).length;return c.map(x=>w?pad(x,w):String(x)).join(" ")+(p!==null?" "+p:"")};
  return {o:rows.map(fmt).join("\n")+(rows.length?"\n":""),e:err.trim(),c:err?1:0}};
CMD.sort=(st,args,stdin)=>{const {f,a}=opts(args,"k:t:o:",{reverse:"r",numeric:"n",unique:"u","ignore-case":"f"});const r=readIn(st,a,stdin,"sort");if(r.e)return {e:r.e,c:2};let L=lines(r.x);
  const key=l=>{if(!f.k)return l;const k=parseInt(f.k,10)-1;const parts=f.t?l.split(f.t):l.trim().split(/\s+/);return (f.t?parts.slice(k):parts.slice(k)).join(f.t||" ")};
  L.sort((x,y)=>{let A=key(x),B=key(y);if(f.n){const d=(parseFloat(A)||0)-(parseFloat(B)||0);if(d)return d}if(f.f){A=A.toLowerCase();B=B.toLowerCase()}return A<B?-1:A>B?1:0});if(f.r)L.reverse();if(f.u)L=L.filter((x,i)=>i===0||x!==L[i-1]);
  const o=L.join("\n")+(L.length?"\n":"");if(f.o){writeFile(st,f.o,o,false,"sort");return {o:""}}return {o}};
CMD.uniq=(st,args,stdin)=>{const {f,a}=opts(args,"",{count:"c",repeated:"d",unique:"u"});const r=readIn(st,a.slice(0,1),stdin,"uniq");if(r.e)return {e:r.e,c:1};const L=lines(r.x);const g=[];L.forEach(l=>{if(g.length&&g[g.length-1][0]===l)g[g.length-1][1]++;else g.push([l,1])});
  let G=g;if(f.d)G=g.filter(x=>x[1]>1);if(f.u)G=g.filter(x=>x[1]===1);return {o:G.map(([l,n])=>f.c?pad(n,7)+" "+l:l).join("\n")+(G.length?"\n":"")}};
CMD.cut=(st,args,stdin)=>{const {f,a}=opts(args,"d:f:c:",{delimiter:"d",fields:"f",characters:"c"});if(!f.f&&!f.c)return {e:"cut: you must specify a list of bytes, characters, or fields\nTry 'cut --help' for more information.",c:1};
  const r=readIn(st,a,stdin,"cut");if(r.e)return {e:r.e,c:1};const sel=(spec,n)=>{const out=[];spec.split(",").forEach(p=>{const m=/^(\d*)-(\d*)$/.exec(p);if(m){const s=m[1]?+m[1]:1,e=m[2]?+m[2]:n;for(let i=s;i<=e&&i<=n;i++)out.push(i)}else if(+p<=n)out.push(+p)});return [...new Set(out)].sort((x,y)=>x-y)};
  const d=f.d===undefined?"\t":f.d;const L=lines(r.x).map(l=>{if(f.c){const ch=[...l];return sel(f.c,ch.length).map(i=>ch[i-1]).join("")}if(!l.includes(d))return l;const p=l.split(d);return sel(f.f,p.length).map(i=>p[i-1]).join(d)});return {o:L.join("\n")+(L.length?"\n":"")}};
CMD.tr=(st,args,stdin)=>{const d=args[0]==="-d";const a=d?args.slice(1):args;const exp=s=>{if(s==="[:lower:]")s="a-z";if(s==="[:upper:]")s="A-Z";return s.replace(/(.)-(.)/g,(m,x,y)=>{let o="";for(let c=x.charCodeAt(0);c<=y.charCodeAt(0);c++)o+=String.fromCharCode(c);return o}).replace(/\\n/g,"\n")};const A=exp(a[0]||""),B=exp(a[1]||"");
  return {o:[...(stdin||"")].map(c=>{const i=A.indexOf(c);if(i<0)return c;return d?"":B[Math.min(i,B.length-1)]||""}).join("")}};
function bre2js(p,ext){if(ext)return p;let o="";for(let i=0;i<p.length;i++){const c=p[i];if(c==="\\"&&i+1<p.length){const n=p[++i];if("?+{}|()".includes(n))o+=n;else o+="\\"+n;continue}if("?+{}|()".includes(c))o+="\\"+c;else o+=c}return o}
CMD.grep=(st,args,stdin,nm)=>{const {f,a}=opts(args,"e:",{"ignore-case":"i","invert-match":"v",count:"c","line-number":"n","files-with-matches":"l",recursive:"r","extended-regexp":"E","word-regexp":"w","only-matching":"o"});
  for(const k in f)if(!"ivcnlrREwoqse".includes(k)&&!k.startsWith("--"))return bad("grep",k);
  const ext=f.E||nm==="egrep";let pat=f.e!==undefined?f.e:a.shift();if(pat===undefined)return {e:"Usage: grep [OPTION]... PATTERNS [FILE]...\nTry 'grep --help' for more information.",c:2};
  let re;try{let src=bre2js(pat,ext);if(f.w)src="\\b(?:"+src+")\\b";re=new RegExp(src,f.i?"gi":"g")}catch(x){return {e:"grep: Invalid regular expression",c:2}}
  let srcs=[];let err=[];
  if(!a.length){if(f.r||f.R)a.push(".");else srcs.push([null,stdin||""])}
  const addFile=(p,show)=>{const r=resolve(st,p);if(r.err||!r.node){err.push(`grep: ${p}: ${ERR[r.err||"ENOENT"]}`);return}
    if(r.node.t==="d"){if(f.r||f.R){if(!acc(st,r.node,4)){err.push(`grep: ${p}: Permission denied`);return}Object.keys(r.node.c).sort().forEach(n=>addFile(p.replace(/\/$/,"")+"/"+n,true))}else err.push(`grep: ${p}: Is a directory`);return}
    if(r.node.dv)return;if(!acc(st,r.node,4)){err.push(`grep: ${p}: Permission denied`);return}if(isBin(r.node.x))return;srcs.push([p,r.node.x])};
  a.forEach(p=>addFile(p));const multi=srcs.length>1||f.r||f.R;let out=[],hit=false;
  for(const [p,x] of srcs){let cnt=0;const L=lines(x);L.forEach((l,i)=>{re.lastIndex=0;const m=re.test(l);if(m!==!!f.v){cnt++;hit=true;if(f.c||f.l||f.q)return;
      if(f.o&&!f.v){(l.match(re)||[]).forEach(mm=>out.push((multi?p+":":"")+(f.n?(i+1)+":":"")+mm));return}
      out.push((multi&&p?p+":":"")+(f.n?(i+1)+":":"")+l)}});
    if(f.c)out.push((multi&&p?p+":":"")+cnt);if(f.l&&cnt)out.push(p||"(standard input)")}
  if(f.q)return {c:hit?0:1,e:f.s?"":err.join("\n")};
  return {o:out.join("\n")+(out.length?"\n":""),e:f.s?"":err.join("\n"),c:err.length&&!hit?2:hit?0:1}};
CMD.egrep=(st,a,i)=>CMD.grep(st,a,i,"egrep");
CMD.tee=(st,args,stdin)=>{const ap=args.includes("-a");const fs=args.filter(x=>x!=="-a");let e="";fs.forEach(p=>{const w=writeFile(st,p,stdin||"",ap,"tee");if(w)e+=w+"\n"});return {o:stdin||"",e:e.trim()}};
CMD.touch=(st,a)=>{if(!a.length)return {e:"touch: missing file operand\nTry 'touch --help' for more information.",c:1};let e=[];a.filter(x=>!x.startsWith("-")).forEach(p=>{const r=resolve(st,p);if(r.node){r.node.ts=stampNow();return}const w=writeFile(st,p,"",false,"touch");if(w)e.push(w.replace(/^touch: (.*): (.*)$/,"touch: cannot touch '$1': $2"))});return {e:e.join("\n"),c:e.length?1:0}};
CMD.mkdir=(st,args)=>{const {f,a}=opts(args,"m:",{parents:"p",verbose:"v",mode:"m"});if(!a.length)return {e:"mkdir: missing operand\nTry 'mkdir --help' for more information.",c:1};let e=[],o=[];
  for(const p of a){const ex=resolve(st,p);if(ex.node){if(!f.p)e.push(`mkdir: cannot create directory '${p}': File exists`);continue}
    const parts=absParts(st,p);let cur=st.fs,path="";for(let i=0;i<parts.length;i++){const n=parts[i];path+="/"+n;let nx=cur.c[n];if(nx&&nx.t==="l")nx=resolve(st,path).node;
      if(!nx){if(i<parts.length-1&&!f.p){e.push(`mkdir: cannot create directory '${p}': No such file or directory`);cur=null;break}if(!acc(st,cur,2)){e.push(`mkdir: cannot create directory '${p}': Permission denied`);cur=null;break}nx=cur.c[n]=dn(f.m?parseInt(f.m,8):0o775&~0o002,st.user,prim(st),stampNow());if(f.v)o.push(`mkdir: created directory '${path}'`)}
      else if(nx.t!=="d"){e.push(`mkdir: cannot create directory '${p}': Not a directory`);cur=null;break}cur=nx}}
  return {o:o.join("\n")+(o.length?"\n":""),e:e.join("\n"),c:e.length?1:0}};
CMD.rmdir=(st,a)=>{let e=[];a.filter(x=>!x.startsWith("-")).forEach(p=>{const r=resolve(st,p,false);if(!r.node){e.push(`rmdir: failed to remove '${p}': No such file or directory`);return}if(r.node.t!=="d"){e.push(`rmdir: failed to remove '${p}': Not a directory`);return}if(Object.keys(r.node.c).length){e.push(`rmdir: failed to remove '${p}': Directory not empty`);return}if(!acc(st,r.parent,2)){e.push(`rmdir: failed to remove '${p}': Permission denied`);return}delete r.parent.c[r.name]});return {e:e.join("\n"),c:e.length?1:0}};
function stickyBlock(st,parent,node){return (parent.m&0o1000)&&st.user!=="root"&&node.u!==st.user&&parent.u!==st.user}
CMD.rm=(st,args)=>{const {f,a}=opts(args,"",{recursive:"r",force:"f",verbose:"v",interactive:"i"});if(f.R)f.r=1;if(!a.length)return f.f?{c:0}:{e:"rm: missing operand\nTry 'rm --help' for more information.",c:1};let e=[],o=[];
  for(const p of a){const r=resolve(st,p,false);if(r.err||!r.node){if(!f.f)e.push(`rm: cannot remove '${p}': ${ERR[r.err||"ENOENT"]}`);continue}
    if(absPath(st,p)==="/"){e.push("rm: it is dangerous to operate recursively on '/'\nrm: use --no-preserve-root to override this failsafe");continue}
    if(r.node.t==="d"&&!f.r){e.push(`rm: cannot remove '${p}': Is a directory`);continue}
    if(!acc(st,r.parent,2)||stickyBlock(st,r.parent,r.node)){e.push(`rm: cannot remove '${p}': ${stickyBlock(st,r.parent,r.node)?"Operation not permitted":"Permission denied"}`);continue}
    delete r.parent.c[r.name];if(f.v)o.push(`removed '${p}'`)}
  return {o:o.join("\n")+(o.length?"\n":""),e:e.join("\n"),c:e.length?1:0}};
const clone=n=>JSON.parse(JSON.stringify(n));
function cpmv(mv){return (st,args)=>{const cmd=mv?"mv":"cp";const {f,a}=opts(args,"t:",{recursive:"r",verbose:"v",preserve:"p","no-clobber":"n",force:"f",interactive:"i",archive:"a"});if(f.R||f.a)f.r=1;
  if(a.length<2)return {e:`${cmd}: missing ${a.length?"destination file operand after '"+a[0]+"'":"file operand"}\nTry '${cmd} --help' for more information.`,c:1};
  const dst=a.pop();const dr=resolve(st,dst);const toDir=dr.node&&dr.node.t==="d";if(a.length>1&&!toDir)return {e:`${cmd}: target '${dst}': Not a directory`,c:1};let e=[],o=[];
  for(const s of a){const sr=resolve(st,s,!mv);if(sr.err||!sr.node){e.push(`${cmd}: cannot stat '${s}': ${ERR[sr.err||"ENOENT"]}`);continue}
    if(sr.node.t==="d"&&!mv&&!f.r){e.push(`cp: -r not specified; omitting directory '${s}'`);continue}
    if(!acc(st,sr.node,4)&&!mv){e.push(`cp: cannot open '${s}' for reading: Permission denied`);continue}
    const target=toDir?absPath(st,dst)+"/"+baseOf(absPath(st,s)):absPath(st,dst);if(target===absPath(st,s)){e.push(`${cmd}: '${s}' and '${dst}' are the same file`);continue}
    if(mv&&sr.node.t==="d"&&(target+"/").startsWith(absPath(st,s)+"/")){e.push(`mv: cannot move '${s}' to a subdirectory of itself, '${dst}'`);continue}
    const tp=resolve(st,parentOf(target));if(!tp.node||tp.node.t!=="d"){e.push(`${cmd}: cannot create regular file '${dst}': No such file or directory`);continue}if(!acc(st,tp.node,2)||(mv&&!acc(st,sr.parent,2))){e.push(`${cmd}: cannot ${mv?"move":"create regular file"} '${mv?s:dst}': Permission denied`);continue}
    const ex=tp.node.c[baseOf(target)];if(ex&&f.n)continue;if(ex&&ex.t==="d"&&sr.node.t!=="d"){e.push(`${cmd}: cannot overwrite directory '${target}' with non-directory`);continue}
    let nn;if(mv){nn=sr.node;delete sr.parent.c[sr.name]}else{nn=clone(sr.node);if(!f.p&&!f.a){const own=(x)=>{x.u=st.user;x.g=prim(st);x.ts=stampNow();if(x.t==="d")Object.values(x.c).forEach(own)};own(nn)}}
    tp.node.c[baseOf(target)]=nn;if(f.v)o.push(`'${s}' -> '${target}'`)}
  return {o:o.join("\n")+(o.length?"\n":""),e:e.join("\n"),c:e.length?1:0}}}
CMD.cp=cpmv(false);CMD.mv=cpmv(true);
CMD.ln=(st,args)=>{const {f,a}=opts(args,"",{symbolic:"s",force:"f",verbose:"v"});if(!a.length)return {e:"ln: missing file operand",c:1};const src=a[0];let dst=a[1]||baseOf(src);const dr=resolve(st,dst);if(dr.node&&dr.node.t==="d")dst=absPath(st,dst)+"/"+baseOf(src);
  const pr=resolve(st,parentOf(absPath(st,dst)));if(!pr.node||pr.node.t!=="d")return {e:`ln: failed to create ${f.s?"symbolic ":""}link '${dst}': No such file or directory`,c:1};if(!acc(st,pr.node,2))return {e:`ln: failed to create ${f.s?"symbolic ":""}link '${dst}': Permission denied`,c:1};
  const nm=baseOf(absPath(st,dst));if(pr.node.c[nm]&&!f.f)return {e:`ln: failed to create ${f.s?"symbolic ":""}link '${dst}': File exists`,c:1};
  if(f.s){pr.node.c[nm]=ln(src,st.user,prim(st));pr.node.c[nm].ts=stampNow();return {c:0}}
  const sr=resolve(st,src);if(!sr.node)return {e:`ln: failed to access '${src}': No such file or directory`,c:1};if(sr.node.t==="d")return {e:`ln: ${src}: hard link not allowed for directory`,c:1};pr.node.c[nm]=sr.node;return {c:0}};
CMD.find=(st,args)=>{let paths=[],k=0;while(k<args.length&&!args[k].startsWith("-")&&args[k]!=="!"&&args[k]!=="(")paths.push(args[k++]);if(!paths.length)paths=["."];
  const tests=[];let maxd=Infinity,mind=0,neg=false;let execCmd=null;
  for(;k<args.length;k++){const s=args[k],v=args[k+1];
    if(s==="!"||s==="-not"){neg=true;continue}
    const T=fn=>{const n=neg;tests.push(n?((...x)=>!fn(...x)):fn);neg=false};
    if(s==="-name"||s==="-iname"){const re=new RegExp(globRe(v).source,s==="-iname"?"i":"");T((n,nm)=>re.test(nm));k++;continue}
    if(s==="-type"){T(n=>v==="d"?n.t==="d":v==="l"?n.t==="l":v==="f"?n.t==="f"&&!n.dv:v==="c"?n.dv==="c":v==="b"?n.dv==="b":false);k++;continue}
    if(s==="-user"){T(n=>n.u===v);k++;continue}if(s==="-group"){T(n=>n.g===v);k++;continue}
    if(s==="-perm"){const m=v.replace(/^[-\/]/,"");const want=parseInt(m,8);T(n=>v.startsWith("-")?((n.m&want)===want):v.startsWith("/")?((n.m&want)!==0):((n.m&0o7777)===want));k++;continue}
    if(s==="-size"){const m=/^([+-]?)(\d+)([ckMG]?)$/.exec(v);if(m){const mul={c:1,k:1024,M:1048576,G:1073741824,"":512}[m[3]];const lim=+m[2]*mul;T(n=>{if(n.t!=="f")return false;const z=sizeOf(n);return m[1]==="+"?z>lim:m[1]==="-"?z<lim:Math.ceil(z/mul)===+m[2]})}k++;continue}
    if(s==="-empty"){T(n=>n.t==="d"?!Object.keys(n.c).length:n.t==="f"&&!n.dv&&n.x==="");continue}
    if(s==="-maxdepth"){maxd=+v;k++;continue}if(s==="-mindepth"){mind=+v;k++;continue}
    if(s==="-mtime"||s==="-mmin"||s==="-newer"){k++;continue}
    if(s==="-print")continue;
    if(s==="-exec"){const j=args.indexOf(";",k);const j2=args.indexOf("+",k);const end=j>=0?j:j2;execCmd=args.slice(k+1,end<0?args.length:end);k=end<0?args.length:end;continue}
    if(s==="-delete"){execCmd=["rm","-rf","{}"];continue}
    return {e:`find: unknown predicate '${s}'`,c:1}}
  const out=[],err=[];
  const walk=(p,n,nm,d)=>{if(d>=mind&&d<=maxd&&tests.every(t=>t(n,nm)))out.push(p);if(n.t==="d"&&d<maxd){if(!acc(st,n,4)||!acc(st,n,1)){err.push(`find: '${p}': Permission denied`);return}Object.keys(n.c).sort((a,b)=>a.localeCompare(b,"es")).forEach(x=>walk((p==="/"?"":p.replace(/\/$/,""))+"/"+x,n.c[x],x,d+1))}};
  for(const p of paths){const r=resolve(st,p);if(r.err||!r.node){err.push(`find: '${p}': No such file or directory`);continue}walk(p,r.node,baseOf(absPath(st,p))||"/",0)}
  if(execCmd){let o="";for(const p of out.slice().reverse()){const argv=execCmd.map(x=>x.replace("{}",p));const r=execCmd_(st,argv);o=(r.o||"")+o;if(r.e)err.push(r.e)}return {o,e:err.join("\n"),c:err.length?1:0}}
  return {o:out.join("\n")+(out.length?"\n":""),e:err.join("\n"),c:err.length?1:0}};
const execCmd_=(st,argv)=>execCmd(st,argv,null);
CMD.locate=()=>({e:"locate: command not found\n(simulador) En este laboratorio usa find.",c:127});
CMD.file=(st,a)=>{const o=a.filter(x=>!x.startsWith("-")).map(p=>{const r=resolve(st,p,false);if(!r.node)return `${p}: cannot open \`${p}' (No such file or directory)`;const n=r.node;let t;
  if(n.t==="d")t="directory";else if(n.t==="l")t="symbolic link to "+n.to;else if(n.dv)t=n.dv==="c"?"character special":"block special";else if(!isBin(n.x))t=/^#!\s*\/(usr\/)?bin\/(ba)?sh/.test(n.x)?"Bourne-Again shell script, ASCII text executable":/^#!\s*\/usr\/bin\/(env )?python/.test(n.x)?"Python script, ASCII text executable":n.x===""?"empty":/[^\x00-\x7f]/.test(n.x)?"Unicode text, UTF-8 text":"ASCII text";
  else{const k=kindOf(n.x);t={"TAR":"POSIX tar archive (GNU)","GZ\u0000":"gzip compressed data, from Unix","BZ2":"bzip2 compressed data, block size = 900k","XZ\u0000":"XZ compressed data, checksum CRC64","ZIP":"Zip archive data, at least v2.0 to extract, compression method=deflate","BIN":/\.(jpg)$/.test(p)?"JPEG image data, JFIF standard 1.01":/\.png$/.test(p)?"PNG image data, 1920 x 1080, 8-bit/color RGBA":/\.iso$/.test(p)?"ISO 9660 CD-ROM filesystem data 'Ubuntu 24.04.1 LTS amd64' (bootable)":"ELF 64-bit LSB pie executable, x86-64, dynamically linked"}[k]||"data"}
  return `${p}: ${t}`});return {o:o.join("\n")+"\n"}};
CMD.stat=(st,a)=>{const p=a[0];const r=resolve(st,p,false);if(!r.node)return {e:`stat: cannot statx '${p}': No such file or directory`,c:1};const n=r.node;return {o:`  File: ${p}${n.t==="l"?" -> "+n.to:""}\n  Size: ${sizeOf(n)}\t\tBlocks: ${Math.ceil(sizeOf(n)/512)}\tIO Block: 4096   ${n.t==="d"?"directory":n.t==="l"?"symbolic link":"regular file"}\nAccess: (${octStr(n.m).padStart(4,"0")}/${modeStr(n)})  Uid: (${pad(uidOf(st,n.u),5)}/${pad(n.u,8)})   Gid: (${pad((st.groups.find(g=>g.n===n.g)||{gid:0}).gid,5)}/${pad(n.g,8)})\nModify: 2026-12-15 09:12:00.000000000 -0400\n`}};
/* ---------- archivos y compresión ---------- */
function packTree(st,p,rel,out){const r=resolve(st,p,false);if(!r.node)return `tar: ${p}: Cannot stat: No such file or directory`;const n=r.node;
  if(n.t!=="l"&&!acc(st,n,4))return `tar: ${p}: Cannot open: Permission denied`;
  out.push({p:rel+(n.t==="d"?"/":""),t:n.t,m:n.m,u:n.u,g:n.g,x:n.t==="f"?n.x:undefined,to:n.to});if(n.t==="d")for(const k of Object.keys(n.c).sort()){const e=packTree(st,p.replace(/\/$/,"")+"/"+k,rel.replace(/\/$/,"")+"/"+k,out);if(e)return e}return ""}
function unpack(st,entries,dest,keepOwner){let e="";for(const en of entries){const path=(dest.replace(/\/$/,"")||".")+"/"+en.p.replace(/\/$/,"");const pr=resolve(st,parentOf(absPath(st,path)));if(!pr.node){mkdirP(st,parentOf(absPath(st,path)),0o775,st.user,prim(st))}
    const P=resolve(st,parentOf(absPath(st,path))).node;if(!acc(st,P,2)){e=`tar: ${en.p}: Cannot open: Permission denied`;continue}const nm=baseOf(absPath(st,path));
    const own=keepOwner&&st.user==="root"?[en.u,en.g]:[st.user,prim(st)];
    if(en.t==="d"){if(!P.c[nm]||P.c[nm].t!=="d")P.c[nm]=dn(en.m,own[0],own[1],stampNow())}else if(en.t==="l")P.c[nm]=ln(en.to,own[0],own[1]);else P.c[nm]=fn(en.x,en.m,own[0],own[1],stampNow())}return e}
const ZEXT={z:["GZ\u0000",".gz","gzip"],j:["BZ2",".bz2","bzip2"],J:["XZ\u0000",".xz","xz"]};
function decomp(x){let k=kindOf(x);while(isBin(x)&&["GZ\u0000","BZ2","XZ\u0000"].includes(k)){x=x.slice(4);k=kindOf(x)}return x}
CMD.tar=(st,args)=>{let a=args.slice();if(a[0]&&!a[0].startsWith("-")&&/^[cxtvzjJfpC]+$/.test(a[0]))a[0]="-"+a[0];
  const {f,a:pos}=opts(a,"f:C:",{create:"c",extract:"x",list:"t",verbose:"v",gzip:"z",bzip2:"j",xz:"J",file:"f",directory:"C","get":"x"});
  if(f["--help"])return {o:"Usage: tar [OPTION...] [FILE]...\n  -c  crear un archivo     -x  extraer       -t  listar\n  -z  gzip   -j  bzip2   -J  xz      -v  detallado\n  -f ARCHIVO  nombre del archivo    -C DIR  cambiar a DIR\nEjemplos:\n  tar -czvf respaldo.tar.gz carpeta/\n  tar -xzvf respaldo.tar.gz -C /tmp\n  tar -tf respaldo.tar\n"};
  const modes=["c","x","t"].filter(m=>f[m]);if(modes.length!==1)return {e:"tar: You must specify one of the '-Acdtrux', '--delete' or '--test-label' options\nTry 'tar --help' or 'tar --usage' for more information.",c:2};
  const z=f.z?"z":f.j?"j":f.J?"J":null;
  if(f.c){if(!f.f)return {e:"tar: Refusing to write archive contents to terminal (missing -f option?)\ntar: Error is not recoverable: exiting now",c:2};if(!pos.length)return {e:"tar: Cowardly refusing to create an empty archive\nTry 'tar --help' or 'tar --usage' for more information.",c:2};
    const base=f.C?absPath(st,f.C):st.cwd;const save=st.cwd;st.cwd=base;const ent=[];let err="";for(const p of pos){err=packTree(st,p,p.replace(/^\/+/,"")||".",ent)||err}st.cwd=save;
    let x="\u0000TAR"+JSON.stringify(ent);if(z)x="\u0000"+ZEXT[z][0].slice(0,3)+x;const w=writeFile(st,f.f,x,false,"tar");if(w)return {e:w,c:2};
    return {o:f.v?ent.map(e=>e.p).join("\n")+"\n":"",e:(pos.some(p=>p.startsWith("/"))?"tar: Removing leading `/' from member names\n":"")+err,c:err?2:0}}
  if(!f.f)return {e:"tar: Refusing to read archive contents from terminal (missing -f option?)",c:2};
  const r=getFile(st,f.f,"tar");if(r.e)return {e:r.e.replace(/^tar: (.*): No such/,"tar: $1: Cannot open: No such")+"\ntar: Error is not recoverable: exiting now",c:2};
  const raw=decomp(r.x);if(kindOf(raw)!=="TAR")return {e:"tar: This does not look like a tar archive\ntar: Exiting with failure status due to previous errors",c:2};
  let ent=JSON.parse(raw.slice(4));if(pos.length)ent=ent.filter(e=>pos.some(p=>e.p===p||e.p.startsWith(p.replace(/\/$/,"")+"/")||e.p===p+"/"));
  if(f.t){return {o:ent.map(e=>f.v?`${modeStr({t:e.t,m:e.m})} ${e.u}/${e.g} ${pad(e.t==="f"?sizeOf({t:"f",x:e.x}):0,6)} 2026-12-15 09:12 ${e.p}${e.t==="l"?" -> "+e.to:""}`:e.p).join("\n")+"\n"}}
  const err=unpack(st,ent,f.C?absPath(st,f.C):st.cwd,true);return {o:f.v?ent.map(e=>e.p).join("\n")+"\n":"",e:err,c:err?2:0}};
function compressor(kind,ext,name,unname){return (st,args,stdin,nm)=>{const {f,a}=opts(args,"",{decompress:"d",keep:"k",stdout:"c",list:"l",verbose:"v",force:"f"});const dec=f.d||nm===unname;let e=[];
  if(!a.length)return {e:`${name}: compressed data not written to a terminal. Use -f to force compression.\nFor help, type: ${name} -h`,c:1};
  for(const p of a){const r=resolve(st,p);if(!r.node){e.push(`${name}: ${p}: No such file or directory`);continue}if(r.node.t==="d"){e.push(`${name}: ${p} is a directory -- ignored`);continue}
    if(!acc(st,r.node,4)){e.push(`${name}: ${p}: Permission denied`);continue}
    if(dec){if(!p.endsWith(ext)){e.push(`${name}: ${p}: unknown suffix -- ignored`);continue}const x=r.node.x;if(kindOf(x)!==kind){e.push(`${name}: ${p}: not in ${name} format`);continue}const out=p.slice(0,-ext.length);
      if(f.c){return {o:x.slice(4)}}const w=writeFile(st,out,x.slice(4),false,name);if(w){e.push(w);continue}const o=resolve(st,out).node;o.m=r.node.m;if(!f.k)delete r.parent.c[r.name]}
    else{if(p.endsWith(ext)){e.push(`${name}: ${p} already has ${ext} suffix -- unchanged`);continue}const w=writeFile(st,p+ext,"\u0000"+kind.slice(0,3)+r.node.x,false,name);if(w){e.push(w);continue}const o=resolve(st,p+ext).node;o.m=r.node.m;if(!f.k)delete r.parent.c[r.name];if(f.v)e.push(`${p}:\t 62.4% -- replaced with ${p}${ext}`)}}
  return {e:e.join("\n"),c:e.some(x=>!x.includes("--"))?1:0}}}
CMD.gzip=compressor("GZ\u0000",".gz","gzip","gunzip");CMD.gunzip=CMD.gzip;
CMD.bzip2=compressor("BZ2",".bz2","bzip2","bunzip2");CMD.bunzip2=CMD.bzip2;
CMD.xz=compressor("XZ\u0000",".xz","xz","unxz");CMD.unxz=CMD.xz;
CMD.zcat=(st,a)=>{const r=getFile(st,a[0]||"","zcat");if(r.e)return {e:r.e,c:1};return {o:decomp(r.x)}};
CMD.zip=(st,args)=>{const {f,a}=opts(args,"",{recurse:"r"});if(a.length<2)return {e:"zip error: Nothing to do!",c:12};let out=a.shift();if(!out.endsWith(".zip"))out+=".zip";const ent=[];let o=[];
  for(const p of a){const r=resolve(st,p);if(!r.node){o.push(`\tzip warning: name not matched: ${p}`);continue}if(r.node.t==="d"&&!f.r){ent.push({p:p.replace(/\/$/,"")+"/",t:"d",m:r.node.m,u:r.node.u,g:r.node.g});o.push(`  adding: ${p}/ (stored 0%)`);continue}packTree(st,p,p,ent);}
  ent.forEach(e=>o.push(`  adding: ${e.p} (${e.t==="d"?"stored 0%":"deflated 41%"})`));const w=writeFile(st,out,"\u0000ZIP"+JSON.stringify(ent),false,"zip");if(w)return {e:w,c:15};return {o:o.join("\n")+"\n"}};
CMD.unzip=(st,args)=>{const {f,a}=opts(args,"d:",{});const r=getFile(st,a[0]||"","unzip");if(r.e)return {e:`unzip:  cannot find or open ${a[0]}, ${a[0]}.zip or ${a[0]}.ZIP.`,c:9};if(kindOf(r.x)!=="ZIP")return {e:`  End-of-central-directory signature not found.  Either this file is not\n  a zipfile, or it constitutes one disk of a multi-part archive.`,c:9};
  const ent=JSON.parse(r.x.slice(4));if(f.l)return {o:"  Length      Date    Time    Name\n---------  ---------- -----   ----\n"+ent.map(e=>pad(e.t==="f"?e.x.length:0,9)+"  2026-12-15 09:12   "+e.p).join("\n")+"\n---------                     -------\n"+pad(ent.reduce((s,e)=>s+(e.x?e.x.length:0),0),9)+"                     "+ent.length+" files\n"};
  const dest=f.d?absPath(st,f.d):st.cwd;if(f.d)mkdirP(st,dest,0o775,st.user,prim(st));const err=unpack(st,ent,dest,false);return {o:`Archive:  ${a[0]}\n`+ent.map(e=>(e.t==="d"?"   creating: ":"  inflating: ")+(f.d?f.d.replace(/\/$/,"")+"/":"")+e.p).join("\n")+"\n",e:err}};
/* ---------- permisos y propietarios ---------- */
function applyMode(m,spec,isDir){if(/^[0-7]{1,4}$/.test(spec))return (m&~0o7777)|parseInt(spec,8);let out=m;
  for(const cl of spec.split(",")){const mm=/^([ugoa]*)([-+=])([rwxXst]*)$/.exec(cl);if(!mm)return null;const who=mm[1]||"a";let bits=0;
    for(const p of mm[3]){if(p==="s"){if(who.includes("u")||who.includes("a"))bits|=0o4000;if(who.includes("g")||who.includes("a"))bits|=0o2000;continue}if(p==="t"){bits|=0o1000;continue}
      const b=p==="r"?4:p==="w"?2:(p==="x"||(p==="X"&&(isDir||(m&0o111))))?1:0;if(who.includes("u")||who.includes("a"))bits|=b<<6;if(who.includes("g")||who.includes("a"))bits|=b<<3;if(who.includes("o")||who.includes("a"))bits|=b}
    const mask=(who.includes("u")||who.includes("a")?0o4700:0)|(who.includes("g")||who.includes("a")?0o2070:0)|(who.includes("o")||who.includes("a")?0o1007:0);
    if(mm[2]==="+")out|=bits;else if(mm[2]==="-")out&=~bits;else out=(out&~mask)|bits}
  return out}
CMD.chmod=(st,args)=>{const R=args.includes("-R")||args.includes("--recursive");const v=args.includes("-v");const a=args.filter(x=>!["-R","--recursive","-v"].includes(x));if(a.length<2)return {e:"chmod: missing operand\nTry 'chmod --help' for more information.",c:1};const spec=a[0];let e=[],o=[];
  for(const p of a.slice(1)){const r=resolve(st,p);if(r.err||!r.node){e.push(`chmod: cannot access '${p}': ${ERR[r.err||"ENOENT"]}`);continue}
    const doit=(n,path)=>{if(st.user!=="root"&&n.u!==st.user){e.push(`chmod: changing permissions of '${path}': Operation not permitted`);return}const nm=applyMode(n.m,spec,n.t==="d");if(nm===null){e.push(`chmod: invalid mode: '${spec}'`);return}if(v)o.push(`mode of '${path}' changed from ${octStr(n.m).padStart(4,"0")} (${modeStr(n).slice(1)}) to ${octStr(nm).padStart(4,"0")} (${modeStr({t:n.t,m:nm}).slice(1)})`);n.m=nm;if(R&&n.t==="d")Object.keys(n.c).forEach(k=>{if(n.c[k].t!=="l")doit(n.c[k],path+"/"+k)})};doit(r.node,p)}
  return {o:o.join("\n")+(o.length?"\n":""),e:[...new Set(e)].join("\n"),c:e.length?1:0}};
function chownGen(grpOnly){return (st,args)=>{const cmd=grpOnly?"chgrp":"chown";const R=args.includes("-R");const a=args.filter(x=>!x.startsWith("-"));if(a.length<2)return {e:`${cmd}: missing operand\nTry '${cmd} --help' for more information.`,c:1};
  let u=null,g=null;if(grpOnly)g=a[0];else{const m=a[0].split(/[:.]/);u=m[0]||null;g=a[0].includes(":")||a[0].includes(".")?(m[1]||(u&&prim({users:st.users,groups:st.groups,user:u}))):null}
  if(u&&!st.users.find(x=>x.n===u))return {e:`chown: invalid user: '${a[0]}'`,c:1};if(g&&!st.groups.find(x=>x.n===g))return {e:`${cmd}: invalid group: '${a[0]}'`,c:1};let e=[];
  for(const p of a.slice(1)){const r=resolve(st,p);if(r.err||!r.node){e.push(`${cmd}: cannot access '${p}': ${ERR[r.err||"ENOENT"]}`);continue}
    const doit=(n,path)=>{if(st.user!=="root"&&(u&&u!==n.u||n.u!==st.user||(g&&!inGroup(st,st.user,g)))){e.push(`${cmd}: changing ${u?"ownership":"group"} of '${path}': Operation not permitted`);return}if(u)n.u=u;if(g)n.g=g;if(R&&n.t==="d")Object.keys(n.c).forEach(k=>doit(n.c[k],path+"/"+k))};doit(r.node,p)}
  return {e:e.join("\n"),c:e.length?1:0}}}
CMD.chown=chownGen(false);CMD.chgrp=chownGen(true);
CMD.umask=(st,a)=>({o:a.length?"":"0002\n"});
/* ---------- usuarios y grupos ---------- */
const LOCKMSG=c=>`${c}: Permission denied.\n${c}: cannot lock /etc/passwd; try again later.`;
CMD.useradd=(st,args)=>{const no=needRoot(st,"useradd",LOCKMSG("useradd"));if(no)return no;const {f,a}=opts(args,"d:s:c:G:g:u:e:",{"create-home":"m",home:"d",shell:"s",comment:"c",groups:"G",gid:"g",uid:"u",system:"r"});const n=a[0];
  if(!n)return {e:"Usage: useradd [options] LOGIN\n\nOptions:\n  -c, --comment COMMENT   campo GECOS\n  -d, --home-dir HOME_DIR directorio personal\n  -g, --gid GROUP         grupo primario\n  -G, --groups GROUPS     grupos suplementarios\n  -m, --create-home       crear el directorio personal\n  -s, --shell SHELL       shell de inicio\n  -u, --uid UID           UID del usuario",c:2};
  if(!/^[a-z_][a-z0-9_-]*\$?$/.test(n))return {e:`useradd: invalid user name '${n}': use --badname to ignore`,c:3};
  if(st.users.find(x=>x.n===n))return {e:`useradd: user '${n}' already exists`,c:9};
  if(f.G){for(const g of f.G.split(","))if(!st.groups.find(x=>x.n===g))return {e:`useradd: group '${g}' does not exist`,c:6}}
  let gid;if(f.g){const G=st.groups.find(x=>x.n===f.g||String(x.gid)===f.g);if(!G)return {e:`useradd: group '${f.g}' does not exist`,c:6};gid=G.gid}
  const uid=f.u?+f.u:nextId(st);if(!gid){if(st.groups.find(x=>x.n===n))return {e:`useradd: group ${n} exists - if you want to add this user to that group, use -g.`,c:9};gid=st.groups.some(g=>g.gid===uid)?nextId(st):uid;st.groups.push({n,gid,mem:[]})}
  const home=f.d||"/home/"+n;st.users.push({n,uid,gid,gc:f.c||"",home,sh:f.s||"/bin/sh",pw:"none"});
  if(f.G)f.G.split(",").forEach(g=>st.groups.find(x=>x.n===g).mem.push(n));
  if(f.m){if(!resolve(st,home).node){const d=mkdirP(st,home,0o750,n,st.groups.find(x=>x.gid===gid).n);const sk=resolve(st,"/etc/skel").node;Object.entries(sk.c).forEach(([k,v])=>{const c=clone(v);c.u=n;c.g=st.groups.find(x=>x.gid===gid).n;d.c[k]=c})}}
  syncEtc(st);return {c:0}};
CMD.adduser=(st,a)=>{const no=needRoot(st,"adduser","fatal: Only root may add a user or group to the system.");if(no)return no;const n=a.filter(x=>!x.startsWith("-"));
  if(n.length===2){return CMD.usermod(st,["-aG",n[1],n[0]]).e?{e:`fatal: The group \`${n[1]}' does not exist.`,c:1}:{o:`info: Adding user \`${n[0]}' to group \`${n[1]}' ...\n`}}
  const r=CMD.useradd(st,["-m","-s","/bin/bash",n[0]]);if(r.e)return {e:r.e.replace("useradd: ","fatal: "),c:1};const u=st.users.find(x=>x.n===n[0]);u.pw="set";syncEtc(st);
  return {o:`info: Adding user \`${u.n}' ...\ninfo: Adding new group \`${u.n}' (${u.gid}) ...\ninfo: Adding new user \`${u.n}' (${u.uid}) with group \`${u.n} (${u.gid})' ...\ninfo: Creating home directory \`${u.home}' ...\ninfo: Copying files from \`/etc/skel' ...\nNew password: (simulado)\nRetype new password: (simulado)\npasswd: password updated successfully\nChanging the user information for ${u.n}\n(simulado: campos GECOS en blanco)\n`}};
CMD.groupadd=(st,args)=>{const no=needRoot(st,"groupadd","groupadd: Permission denied.\ngroupadd: cannot lock /etc/group; try again later.");if(no)return no;const {f,a}=opts(args,"g:",{gid:"g",system:"r"});const n=a[0];if(!n)return {e:"Usage: groupadd [options] GROUP",c:2};if(st.groups.find(x=>x.n===n))return {e:`groupadd: group '${n}' already exists`,c:9};
  const gid=f.g?+f.g:nextId(st);if(st.groups.some(g=>g.gid===gid))return {e:`groupadd: GID '${gid}' already exists`,c:4};st.groups.push({n,gid,mem:[]});syncEtc(st);return {c:0}};
CMD.groupdel=(st,a)=>{const no=needRoot(st,"groupdel","groupdel: Permission denied.");if(no)return no;const i=st.groups.findIndex(x=>x.n===a[0]);if(i<0)return {e:`groupdel: group '${a[0]}' does not exist`,c:6};if(st.users.some(u=>u.gid===st.groups[i].gid))return {e:`groupdel: cannot remove the primary group of user '${st.users.find(u=>u.gid===st.groups[i].gid).n}'`,c:8};st.groups.splice(i,1);syncEtc(st);return {c:0}};
CMD.usermod=(st,args)=>{const no=needRoot(st,"usermod",LOCKMSG("usermod"));if(no)return no;const {f,a}=opts(args,"G:g:s:c:d:l:",{append:"a",groups:"G",shell:"s",lock:"L",unlock:"U",comment:"c"});const n=a[0];const u=st.users.find(x=>x.n===n);if(!n)return {e:"Usage: usermod [options] LOGIN",c:2};if(!u)return {e:`usermod: user '${n}' does not exist`,c:6};
  if(f.G){for(const g of f.G.split(","))if(!st.groups.find(x=>x.n===g))return {e:`usermod: group '${g}' does not exist`,c:6};if(!f.a)st.groups.forEach(g=>{g.mem=g.mem.filter(m=>m!==n)});f.G.split(",").forEach(g=>{const G=st.groups.find(x=>x.n===g);if(!G.mem.includes(n))G.mem.push(n)})}
  if(f.a&&!f.G)return {e:"usermod: -a flag is only allowed with the -G flag",c:2};
  if(f.g){const G=st.groups.find(x=>x.n===f.g);if(!G)return {e:`usermod: group '${f.g}' does not exist`,c:6};u.gid=G.gid}
  if(f.s)u.sh=f.s;if(f.c)u.gc=f.c;if(f.L)u.pw="lock";if(f.U&&u.pw==="lock")u.pw="set";syncEtc(st);return {c:0}};
CMD.userdel=(st,args)=>{const no=needRoot(st,"userdel",LOCKMSG("userdel"));if(no)return no;const r=args.includes("-r");const n=args.filter(x=>!x.startsWith("-"))[0];const i=st.users.findIndex(x=>x.n===n);if(i<0)return {e:`userdel: user '${n}' does not exist`,c:6};const u=st.users[i];st.users.splice(i,1);st.groups.forEach(g=>g.mem=g.mem.filter(m=>m!==n));const gi=st.groups.findIndex(g=>g.n===n&&g.gid===u.gid);if(gi>=0&&!st.users.some(x=>x.gid===u.gid))st.groups.splice(gi,1);if(r){const h=resolve(st,u.home,false);if(h.node)delete h.parent.c[h.name]}syncEtc(st);return {c:0}};
CMD.passwd=(st,args)=>{const {f,a}=opts(args,"",{lock:"l",unlock:"u",status:"S",delete:"d"});const n=a[0]||st.user;const u=st.users.find(x=>x.n===n);if(!u)return {e:`passwd: user '${n}' does not exist`,c:1};if(n!==st.user&&st.user!=="root")return {e:"passwd: You may not view or modify password information for "+n+".",c:1};
  if(f.S)return {o:`${n} ${u.pw==="set"?"P":u.pw==="lock"?"L":"NP"} 2026-12-15 0 99999 7 -1\n`};if(f.l){if(st.user!=="root")return {e:"passwd: Permission denied.",c:1};u.pw="lock";syncEtc(st);return {o:"passwd: password changed.\n"}}if(f.u){u.pw="set";syncEtc(st);return {o:"passwd: password changed.\n"}}
  u.pw="set";syncEtc(st);return {o:(st.user!=="root"?`Changing password for ${n}.\nCurrent password: (simulado)\n`:"")+"New password: (simulado)\nRetype new password: (simulado)\npasswd: password updated successfully\n"}};
CMD.chage=(st,a)=>{if(a[0]==="-l"){const n=a[1]||st.user;return {o:`Last password change\t\t\t\t\t: Dec 15, 2026\nPassword expires\t\t\t\t\t: never\nMinimum number of days between password change\t\t: 0\nMaximum number of days between password change\t\t: 99999\n`}}return needRoot(st,"chage","chage: Permission denied.")||{c:0}};
CMD.id=(st,a)=>{const n=a.filter(x=>!x.startsWith("-"))[0]||st.user;const u=st.users.find(x=>x.n===n);if(!u)return {e:`id: '${n}': no such user`,c:1};const pg=st.groups.find(g=>g.gid===u.gid);const gs=[pg].concat(st.groups.filter(g=>g.mem.includes(n)&&g!==pg)).filter(Boolean);
  if(a.includes("-u"))return {o:u.uid+"\n"};if(a.includes("-g"))return {o:u.gid+"\n"};if(a.includes("-G"))return {o:gs.map(g=>g.gid).join(" ")+"\n"};if(a.includes("-un"))return {o:n+"\n"};if(a.includes("-Gn"))return {o:gs.map(g=>g.n).join(" ")+"\n"};
  return {o:`uid=${u.uid}(${u.n}) gid=${u.gid}(${pg?pg.n:u.gid}) groups=${gs.map(g=>g.gid+"("+g.n+")").join(",")}\n`}};
CMD.groups=(st,a)=>{const ns=a.length?a:[st.user];const o=[];for(const n of ns){const u=st.users.find(x=>x.n===n);if(!u)return {e:`groups: '${n}': no such user`,c:1};const pg=st.groups.find(g=>g.gid===u.gid);const gs=[pg].concat(st.groups.filter(g=>g.mem.includes(n)&&g!==pg)).filter(Boolean).map(g=>g.n).join(" ");o.push(a.length?`${n} : ${gs}`:gs)}return {o:o.join("\n")+"\n"}};
CMD.whoami=st=>({o:st.user+"\n"});
CMD.who=()=>({o:`estudiante pts/0        2026-12-16 08:05 (192.168.1.32)\nana      pts/1        2026-12-16 08:21 (192.168.1.31)\n`});
CMD.w=()=>({o:` 09:30:11 up 2 days,  3:29,  2 users,  load average: 0.38, 0.22, 0.15\nUSER     TTY      FROM             LOGIN@   IDLE   JCPU   PCPU WHAT\nestudian pts/0    192.168.1.32     08:05    0.00s  0.04s  0.00s w\nana      pts/1    192.168.1.31     08:21    9:10   0.02s  0.02s vim proyecto.txt\n`});
CMD.last=()=>({o:`ana      pts/1        192.168.1.31     Wed Dec 16 08:21   still logged in\nestudian pts/0        192.168.1.32     Wed Dec 16 08:05   still logged in\nana      pts/1        192.168.1.31     Wed Dec 16 08:01 - 08:12  (00:11)\nreboot   system boot  6.8.0-45-generic Mon Dec 14 06:01   still running\n\nwtmp begins Mon Dec  1 07:44:10 2026\n`});
CMD.lastlog=()=>({o:"Username         Port     From             Latest\nroot                                       **Never logged in**\nestudiante       pts/0    192.168.1.32     Wed Dec 16 08:05:02 -0400 2026\nana              pts/1    192.168.1.31     Wed Dec 16 08:21:14 -0400 2026\n"});
CMD.sudo=(st,a,stdin)=>{if(!a.length)return {e:"usage: sudo -h | -K | -k | -V\nusage: sudo [-u user] command",c:1};
  if(st.user!=="root"&&!inGroup(st,st.user,"sudo")){return {e:`${st.user} is not in the sudoers file.`,c:1}}
  let user="root";if(a[0]==="-u"){user=a[1];a=a.slice(2)}
  if(a[0]==="-i"||a[0]==="-s"||(a[0]==="su"&&(!a[1]||a[1]==="-"))){st.stack.push({u:st.user,cwd:st.cwd,env:Object.assign({},st.env)});st.user="root";st.env.HOME="/root";st.env.USER="root";if(a[0]!=="-s"){st.cwd="/root";st.env.PWD="/root"}return {o:st.sudoOk?"":`[sudo] password for ${st.stack[st.stack.length-1].u}: (simulado)\n`,c:0,s:1}}
  const pre=st.sudoOk||st.user==="root"?"":`[sudo] password for ${st.user}: (simulado)\n`;st.sudoOk=true;const prev=st.user;st.user=user;let r;try{r=execCmd(st,a,stdin)}finally{if(st.user===user)st.user=prev}r=r||{};r.o=pre+(r.o||"");return r};
CMD.su=(st,a)=>{const login=a.includes("-")||a.includes("-l");const n=a.filter(x=>!x.startsWith("-"))[0]||"root";const u=st.users.find(x=>x.n===n);if(!u)return {e:`su: user ${n} does not exist or the user entry does not contain all the required fields`,c:1};
  if(st.user!=="root"&&n==="root")return {e:"Password: (simulado)\nsu: Authentication failure\n(simulador) En Ubuntu la cuenta root está bloqueada. Usa sudo -i o sudo su -.",c:1};
  st.stack.push({u:st.user,cwd:st.cwd,env:Object.assign({},st.env)});st.user=n;st.env.USER=n;if(login){st.env.HOME=u.home;st.cwd=resolve(st,u.home).node?u.home:"/";st.env.PWD=st.cwd}return {o:st.user==="root"||st.stack[st.stack.length-1].u==="root"?"":"Password: (simulado)\n"}};
CMD.exit=(st,a)=>{if(st.scriptName){st.exitReq=true;st.exitCode=+(a[0]||st.last)||0;return {c:st.exitCode}}if(st.stack.length){const p=st.stack.pop();st.user=p.u;st.cwd=p.cwd;st.env=p.env;return {o:"logout\n"}}return {o:"logout\n(simulador) La sesión del laboratorio sigue abierta.\n"}};
CMD.logout=CMD.exit;
/* ---------- shell, variables y ayuda ---------- */
CMD.export=(st,a)=>{if(!a.length||a[0]==="-p")return {o:Object.entries(st.env).map(([k,v])=>`declare -x ${k}="${v}"`).join("\n")+"\n"};a.forEach(s=>{const m=/^([A-Za-z_]\w*)(?:=(.*))?$/.exec(s);if(!m)return;if(m[2]!==undefined)st.vars[m[1]]=m[2];st.env[m[1]]=m[2]!==undefined?m[2]:(st.vars[m[1]]||"")});return {c:0}};
CMD.unset=(st,a)=>{a.forEach(n=>{delete st.vars[n];delete st.env[n]});return {c:0}};
CMD.env=CMD.printenv=(st,a)=>a.length&&!a[0].includes("=")?(st.env[a[0]]!==undefined?{o:st.env[a[0]]+"\n"}:{c:1}):{o:Object.entries(st.env).map(([k,v])=>k+"="+v).join("\n")+"\n"};
CMD.set=st=>({o:Object.entries(Object.assign({},st.env,st.vars)).map(([k,v])=>k+"="+v).join("\n")+"\n"});
CMD.alias=(st,a)=>{if(!a.length)return {o:Object.entries(st.alias).map(([k,v])=>`alias ${k}='${v}'`).join("\n")+"\n"};a.forEach(s=>{const m=/^([\w.-]+)=(.*)$/.exec(s);if(m)st.alias[m[1]]=m[2]});return {c:0}};
CMD.unalias=(st,a)=>{a.forEach(n=>delete st.alias[n]);return {c:0}};
const BUILTIN="cd echo exit export history type alias unalias pwd set unset source read test printf help kill umask".split(" ");
function whichOf(st,n){for(const d of (st.env.PATH||"").split(":")){const r=resolve(st,d+"/"+n);if(r.node&&r.node.t==="f"&&(r.node.m&0o111))return d+"/"+n}return null}
CMD.type=(st,a)=>{const o=[],e=[];a.filter(x=>!x.startsWith("-")).forEach(n=>{if(st.alias[n])o.push(`${n} is aliased to \`${st.alias[n]}'`);else if(BUILTIN.includes(n))o.push(`${n} is a shell builtin`);else if(["if","then","else","fi","for","do","done","while","case","esac"].includes(n))o.push(`${n} is a shell keyword`);else{const w=whichOf(st,n);if(w)o.push(`${n} is ${w}`);else e.push(`bash: type: ${n}: not found`)}});return {o:o.join("\n")+(o.length?"\n":""),e:e.join("\n"),c:e.length?1:0}};
CMD.which=(st,a)=>{const o=[];let c=0;a.filter(x=>!x.startsWith("-")).forEach(n=>{const w=whichOf(st,n);if(w)o.push(w);else c=1});return {o:o.join("\n")+(o.length?"\n":""),c}};
CMD.whereis=(st,a)=>({o:a.map(n=>{const w=whichOf(st,n);return `${n}:${w?" "+w+" /usr/share/man/man1/"+n+".1.gz":""}`}).join("\n")+"\n"});
CMD.history=(st,a)=>{if(a[0]==="-c"){st.hist=[];return {c:0}}let H=st.hist;if(/^\d+$/.test(a[0]||""))H=H.slice(-+a[0]);const off=st.hist.length-H.length;return {o:H.map((h,i)=>pad(i+1+off,5)+"  "+h).join("\n")+(H.length?"\n":"")}};
CMD.source=(st,a)=>{const r=getFile(st,a[0]||"","bash");if(r.e)return {e:r.e,c:1};const x=r.x;let B;try{B=parseBlock(stmtList(x),0,[])[0]}catch(e){return {e:"bash: syntax error",c:2}}st.steps=0;execBlock(st,B);return {c:st.last}};
CMD["."]=CMD.source;
CMD.bash=CMD.sh=(st,a,stdin,nm)=>{if(a[0]==="-c")return (runList(st,a[1]||"",null),{c:st.last});const p=a.filter(x=>!x.startsWith("-"))[0];if(a.includes("--version"))return {o:"GNU bash, version 5.2.21(1)-release (x86_64-pc-linux-gnu)\n"};if(!p)return {o:"(simulador) Ya estás en una shell Bash.\n"};const r=getFile(st,p,nm);if(r.e)return {e:r.e,c:127};return runScriptText(st,r.x,a.slice(a.indexOf(p)+1),p)};
function testExpr(st,a){if(a[a.length-1]==="]")a=a.slice(0,-1);
  if(a[0]==="!")return !testExpr(st,a.slice(1));
  const ai=a.indexOf("-a");if(ai>0)return testExpr(st,a.slice(0,ai))&&testExpr(st,a.slice(ai+1));const oi=a.indexOf("-o");if(oi>0)return testExpr(st,a.slice(0,oi))||testExpr(st,a.slice(oi+1));
  if(a.length===0)return false;if(a.length===1)return a[0]!=="";
  if(a.length===2){const [op,x]=a;const r=resolve(st,x);const n=r.node;switch(op){case "-e":return !!n;case "-f":return !!n&&n.t==="f";case "-d":return !!n&&n.t==="d";case "-L":case "-h":{const q=resolve(st,x,false);return !!q.node&&q.node.t==="l"}case "-s":return !!n&&sizeOf(n)>0;case "-r":return !!n&&acc(st,n,4);case "-w":return !!n&&acc(st,n,2);case "-x":return !!n&&acc(st,n,1)&&(n.t==="d"||(n.m&0o111)!==0);case "-z":return x==="";case "-n":return x!==""}return false}
  const [x,op,y]=a;const N=v=>parseInt(v,10)||0;switch(op){case "=":case "==":return x===y;case "!=":return x!==y;case "-eq":return N(x)===N(y);case "-ne":return N(x)!==N(y);case "-lt":return N(x)<N(y);case "-gt":return N(x)>N(y);case "-le":return N(x)<=N(y);case "-ge":return N(x)>=N(y)}return false}
CMD.test=(st,a)=>({c:testExpr(st,a)?0:1});
CMD["["]=(st,a)=>{if(a[a.length-1]!=="]")return {e:"bash: [: missing `]'",c:2};return {c:testExpr(st,a)?0:1}};
CMD["[["]=(st,a)=>{if(a[a.length-1]==="]]")a=a.slice(0,-1);return {c:testExpr(st,a)?0:1}};
CMD.true=()=>({c:0});CMD.false=()=>({c:1});CMD[":"]=()=>({c:0});
CMD.read=(st,a,stdin)=>{const names=a.filter(x=>!x.startsWith("-"));const p=a.indexOf("-p");const vals=(stdin||"").split("\n")[0].split(/\s+/);names.filter((n,i)=>!(p>=0&&i===0&&a[p+1]===n)).forEach((n,i)=>st.vars[n]=vals[i]||"");return {o:p>=0?a[p+1]:""}};
CMD.seq=(st,a)=>{const n=a.map(Number);let [s,inc,e]=n.length===1?[1,1,n[0]]:n.length===2?[n[0],1,n[1]]:n;const o=[];for(let i=s;inc>0?i<=e:i>=e;i+=inc){o.push(i);if(o.length>1000)break}return {o:o.join("\n")+"\n"}};
CMD.expr=(st,a)=>({o:arith(st,a.join(" ").replace(/\\\*/g,"*"))+"\n"});
CMD.sleep=()=>({c:0});CMD.clear=st=>{st.clear=true;return {c:0}};CMD.reset=CMD.clear;
CMD.date=(st,a)=>{const d=new Date();if(a[0]&&a[0].startsWith("+"))return {o:a[0].slice(1).replace(/%Y/g,d.getFullYear()).replace(/%m/g,String(d.getMonth()+1).padStart(2,"0")).replace(/%d/g,String(d.getDate()).padStart(2,"0")).replace(/%H/g,String(d.getHours()).padStart(2,"0")).replace(/%M/g,String(d.getMinutes()).padStart(2,"0")).replace(/%F/g,d.toISOString().slice(0,10))+"\n"};return {o:d.toString().replace(/ GMT.*$/," AST")+"\n"}};
CMD.cal=()=>({o:"   December 2026\nSu Mo Tu We Th Fr Sa\n       1  2  3  4  5\n 6  7  8  9 10 11 12\n13 14 15 16 17 18 19\n20 21 22 23 24 25 26\n27 28 29 30 31\n"});
CMD.uname=(st,a)=>{const f=a.join("");if(!a.length||f==="-s")return {o:"Linux\n"};if(f.includes("a"))return {o:`Linux ${HOST} 6.8.0-45-generic #45-Ubuntu SMP PREEMPT_DYNAMIC Fri Aug 30 12:02:04 UTC 2024 x86_64 x86_64 x86_64 GNU/Linux\n`};const o=[];if(f.includes("s"))o.push("Linux");if(f.includes("n"))o.push(HOST);if(f.includes("r"))o.push("6.8.0-45-generic");if(f.includes("m"))o.push("x86_64");if(f.includes("o"))o.push("GNU/Linux");return {o:o.join(" ")+"\n"}};
CMD.hostname=(st,a)=>{if(a[0]==="-I")return {o:"192.168.1.50 fd00:cafe::50 \n"};if(a[0]==="-f")return {o:HOST+".casmitpro.local\n"};return {o:HOST+"\n"}};
CMD.hostnamectl=()=>({o:` Static hostname: ${HOST}\n Operating System: Ubuntu 24.04.1 LTS\n          Kernel: Linux 6.8.0-45-generic\n    Architecture: x86-64\n`});
CMD.uptime=()=>({o:" 09:30:11 up 2 days,  3:29,  2 users,  load average: 0.38, 0.22, 0.15\n"});
CMD.lsb_release=()=>({o:"Distributor ID:\tUbuntu\nDescription:\tUbuntu 24.04.1 LTS\nRelease:\t24.04\nCodename:\tnoble\n"});
/* ---------- procesos, servicios y registros ---------- */
CMD.ps=(st,a)=>{const f=a.join(" ");const P=st.ps;if(/aux|-ef|-e\b|ax/.test(f)){if(f.includes("-ef"))return {o:"UID          PID    PPID  C STIME TTY          TIME CMD\n"+P.map(p=>`${pad(p.u.slice(0,8),8,1)} ${pad(p.pid,7)} ${pad(p.pid===1?0:1,7)}  0 08:00 ${p.u===ME&&p.pid>1300?"pts/0   ":"?       "} 00:00:0${p.cpu>10?9:0} ${p.cmd}`).join("\n")+"\n"};
    return {o:"USER         PID %CPU %MEM    VSZ   RSS TTY      STAT START   TIME COMMAND\n"+P.map(p=>`${pad(p.u.slice(0,8),8,1)} ${pad(p.pid,7)} ${pad(p.cpu.toFixed(1),4)} ${pad(p.mem.toFixed(1),4)} ${pad(20000+p.pid*7,6)} ${pad(4000+p.pid,5)} ${p.u===ME&&p.pid>1300?"pts/0   ":"?       "} ${p.cpu>10?"R ":"Ss"}   08:00   0:0${p.cpu>10?9:0} ${p.cmd}`).join("\n")+"\n"}}
  return {o:"    PID TTY          TIME CMD\n   1311 pts/0    00:00:00 bash\n"+P.filter(p=>p.u===st.user&&p.pid>1400).map(p=>`${pad(p.pid,7)} pts/0    00:00:09 ${p.cmd.split(" ")[0]}`).join("\n")+(P.some(p=>p.u===st.user&&p.pid>1400)?"\n":"")+`   ${pad(1500+st.hist.length,4)} pts/0    00:00:00 ps\n`}};
CMD.top=st=>({o:`top - 09:30:11 up 2 days,  3:29,  2 users,  load average: 0.38, 0.22, 0.15\nTasks: ${st.ps.length+96} total,   1 running, ${st.ps.length+95} sleeping,   0 stopped,   0 zombie\n%Cpu(s): 19.3 us,  1.2 sy,  0.0 ni, 79.1 id,  0.2 wa,  0.0 hi,  0.2 si,  0.0 st\nMiB Mem :   3918.3 total,   1761.0 free,   1035.4 used,   1121.9 buff/cache\nMiB Swap:   2048.0 total,   2048.0 free,      0.0 used.   2881.0 avail Mem\n\n    PID USER      PR  NI    VIRT    RES    SHR S  %CPU  %MEM     TIME+ COMMAND\n`+st.ps.slice().sort((x,y)=>y.cpu-x.cpu).slice(0,8).map(p=>`${pad(p.pid,7)} ${pad(p.u.slice(0,8),8,1)}  20   0 ${pad(20000+p.pid*7,7)} ${pad(4000+p.pid,6)} ${pad(3000,6)} ${p.cpu>10?"R":"S"} ${pad(p.cpu.toFixed(1),5)} ${pad(p.mem.toFixed(1),5)}   0:0${p.cpu>10?9:0}.12 ${p.cmd.split(" ")[0].replace(/^.*\//,"")}`).join("\n")+"\n(simulador: top muestra una sola captura; en un sistema real se actualiza y sales con q)\n"});
CMD.htop=CMD.top;
CMD.free=(st,a)=>{const h=a.includes("-h");return {o:h?"               total        used        free      shared  buff/cache   available\nMem:           3.8Gi       1.0Gi       1.7Gi        24Mi       1.1Gi       2.8Gi\nSwap:          2.0Gi          0B       2.0Gi\n":a.includes("-m")?"               total        used        free      shared  buff/cache   available\nMem:            3918        1035        1761          24        1121        2881\nSwap:           2047           0        2047\n":"               total        used        free      shared  buff/cache   available\nMem:         4012364     1060248     1803220       24680     1148896     2950112\nSwap:        2097148           0     2097148\n"}};
CMD.kill=(st,a)=>{if(a[0]==="-l")return {o:" 1) SIGHUP\t 2) SIGINT\t 3) SIGQUIT\t 9) SIGKILL\t15) SIGTERM\t18) SIGCONT\t19) SIGSTOP\n"};const ids=a.filter(x=>/^\d+$/.test(x));if(!ids.length)return {e:"kill: usage: kill [-s sigspec | -n signum | -sigspec] pid | jobspec ... or kill -l [sigspec]",c:2};let e=[];
  ids.forEach(id=>{const i=st.ps.findIndex(p=>p.pid===+id);if(i<0){e.push(`bash: kill: (${id}) - No such process`);return}const p=st.ps[i];if(st.user!=="root"&&p.u!==st.user){e.push(`bash: kill: (${id}) - Operation not permitted`);return}if(p.pid<1300&&st.user==="root"&&p.pid===1){return}st.ps.splice(i,1)});return {e:e.join("\n"),c:e.length?1:0}};
CMD.killall=CMD.pkill=(st,a)=>{const n=a.filter(x=>!x.startsWith("-"))[0];const L=st.ps.filter(p=>p.cmd.includes(n)&&(st.user==="root"||p.u===st.user));if(!L.length)return {c:1};st.ps=st.ps.filter(p=>!L.includes(p));return {c:0}};
CMD.pgrep=(st,a)=>{const n=a.filter(x=>!x.startsWith("-"))[0]||"";const L=st.ps.filter(p=>p.cmd.split(" ")[0].replace(/^.*\//,"").includes(n));return L.length?{o:L.map(p=>a.includes("-l")?p.pid+" "+p.cmd.split(" ")[0]:p.pid).join("\n")+"\n"}:{c:1}};
CMD.nice=CMD.nohup=(st,a)=>execCmd(st,a.filter((x,i)=>!(x==="-n"||a[i-1]==="-n")),null);
function svcName(n){return (n||"").replace(/\.service$/,"").replace(/^sshd$/,"ssh")}
CMD.systemctl=(st,args)=>{const a=args.filter(x=>!x.startsWith("-"));const [act,n0]=a;const n=svcName(n0);const s=st.svc[n];
  if(!act||act==="list-units"){return {o:"  UNIT                       LOAD   ACTIVE SUB     DESCRIPTION\n"+Object.values(st.svc).filter(s=>s.a||args.includes("--all")).map(s=>`  ${pad(s.u,26,1)} loaded ${s.a?"active  running":"inactive dead   "} ${s.d}`).join("\n")+"\n"}}
  if(act==="list-unit-files")return {o:"UNIT FILE                  STATE\n"+Object.values(st.svc).map(s=>`${pad(s.u,26,1)} ${s.e?"enabled ":"disabled"}`).join("\n")+"\n"};
  if(!n0)return {e:`Too few arguments.`,c:1};
  if(!s)return {e:act==="status"?`Unit ${n0}${n0.includes(".")?"":".service"} could not be found.`:`Failed to ${act} ${n0}${n0.includes(".")?"":".service"}: Unit ${n}.service not found.`,c:act==="status"?4:5};
  const ro=["status","is-active","is-enabled"];if(!ro.includes(act)&&st.user!=="root")return {e:`Failed to ${act} ${n}.service: Access denied\nSee system logs and 'systemctl status ${n}.service' for details.\n(simulador) Necesitas privilegios: usa sudo.`,c:1};
  switch(act){case "status":return {o:`${s.a?"●":"○"} ${s.u} - ${s.d}\n     Loaded: loaded (/usr/lib/systemd/system/${s.u}; ${s.e?"enabled":"disabled"}; preset: enabled)\n     Active: ${s.a?"active (running) since Wed 2026-12-16 08:05:12 AST; 1h 25min ago":"inactive (dead)"}\n${s.a?`   Main PID: ${s.pid} (${n})\n      Tasks: 1 (limit: 4558)\n     Memory: ${s.mem}\n`:""}\nDec 16 08:05:12 ${HOST} systemd[1]: ${s.a?"Started":"Stopped"} ${s.u} - ${s.d}.\n`,c:s.a?0:3};
    case "start":if(!s.a){s.a=1;s.pid=2000+Math.floor(Math.random()*900);s.mem="4.1M";st.ps.push({pid:s.pid,u:"root",cmd:n==="nginx"?"nginx: master process /usr/sbin/nginx":"/usr/sbin/"+n,cpu:0,mem:0.2});(st.jr=st.jr||[]).push(`Dec 16 09:31:02 ${HOST} systemd[1]: Started ${s.u} - ${s.d}.`)}return {c:0};
    case "stop":if(s.a){s.a=0;st.ps=st.ps.filter(p=>p.pid!==s.pid);s.pid=0;(st.jr=st.jr||[]).push(`Dec 16 09:31:02 ${HOST} systemd[1]: Stopped ${s.u} - ${s.d}.`)}return {c:0};
    case "restart":case "reload":CMD.systemctl(st,["stop",n]);CMD.systemctl(st,["start",n]);return {c:0};
    case "enable":if(!s.e){s.e=1;if(args.includes("--now"))CMD.systemctl(st,["start",n]);return {e:`Created symlink /etc/systemd/system/multi-user.target.wants/${s.u} → /usr/lib/systemd/system/${s.u}.`,c:0}}if(args.includes("--now"))CMD.systemctl(st,["start",n]);return {c:0};
    case "disable":if(s.e){s.e=0;if(args.includes("--now"))CMD.systemctl(st,["stop",n]);return {e:`Removed "/etc/systemd/system/multi-user.target.wants/${s.u}".`,c:0}}return {c:0};
    case "is-active":return {o:(s.a?"active":"inactive")+"\n",c:s.a?0:3};case "is-enabled":return {o:(s.e?"enabled":"disabled")+"\n",c:s.e?0:1}}
  return {e:`Unknown command verb '${act}'.`,c:1}};
const JR=[`Dec 16 08:00:01 ${HOST} CRON[1201]: (root) CMD (run-parts --report /etc/cron.hourly)`,`Dec 16 08:03:40 ${HOST} sshd[1302]: Failed password for root from 203.0.113.9 port 51544 ssh2`,`Dec 16 08:05:02 ${HOST} sshd[1310]: Accepted publickey for estudiante from 192.168.1.32 port 50122 ssh2`,`Dec 16 08:05:12 ${HOST} systemd[1]: Started ssh.service - OpenBSD Secure Shell server.`,`Dec 16 08:07:19 ${HOST} kernel: EXT4-fs warning (device sda2): disco casi lleno`,`Dec 16 08:20:08 ${HOST} systemd[1]: nginx.service: Failed with result 'exit-code'.`,`Dec 16 08:20:08 ${HOST} systemd[1]: Failed to start nginx.service - A high performance web server and a reverse proxy server.`];
CMD.journalctl=(st,args)=>{const {f}=opts(args,"u:n:p:",{unit:"u",lines:"n",priority:"p"});let L=JR.concat(st.jr||[]);if(f.u){const n=svcName(f.u);L=L.filter(l=>l.includes(n))}if(f.p&&/err|3/.test(f.p))L=L.filter(l=>/Fail|warning|error/i.test(l));if(f.k)L=L.filter(l=>l.includes("kernel"));if(f.n)L=L.slice(-+f.n);if(f.b&&!L.length)L=JR;
  if(st.user!=="root"&&!inGroup(st,st.user,"adm"))return {o:"Hint: You are currently not seeing messages from other users and the system.\n      Users in groups 'adm', 'systemd-journal' can see all messages.\n"};
  return {o:(L.length?`Dec 14 06:01:00 ${HOST} kernel: Linux version 6.8.0-45-generic\n`.slice(0,0)+L.join("\n"):"-- No entries --")+"\n"}};
CMD.dmesg=st=>{if(st.user!=="root")return {e:"dmesg: read kernel buffer failed: Operation not permitted\n(simulador) Usa sudo dmesg.",c:1};return {o:"[    0.000000] Linux version 6.8.0-45-generic (buildd@lcy02-amd64-075)\n[    0.000000] Command line: BOOT_IMAGE=/boot/vmlinuz-6.8.0-45-generic root=/dev/sda2 ro quiet splash\n[    1.204331] ata1.00: ATA-10: VBOX HARDDISK, 1.0, max UDMA/133\n[    1.215870] sd 0:0:0:0: [sda] 52428800 512-byte logical blocks: (26.8 GB/25.0 GiB)\n[    2.871002] e1000 0000:00:03.0 enp0s3: renamed from eth0\n[    5.120443] e1000: enp0s3 NIC Link is Up 1000 Mbps Full Duplex, Flow Control: RX\n[ 6431.220010] usb 1-1: new high-speed USB device number 2 using ehci-pci\n[ 6431.401220] usb-storage 1-1:1.0: USB Mass Storage device detected\n[ 6432.513004] sd 2:0:0:0: [sdb] 15728640 512-byte logical blocks: (8.05 GB/7.50 GiB)\n"}};
CMD.logger=(st,a)=>{(st.jr=st.jr||[]).push(`Dec 16 09:31:02 ${HOST} ${st.user}: ${a.join(" ")}`);return {c:0}};
/* ---------- hardware ---------- */
CMD.lsblk=()=>({o:"NAME   MAJ:MIN RM  SIZE RO TYPE MOUNTPOINTS\nsda      8:0    0   25G  0 disk \n├─sda1   8:1    0    1G  0 part /boot/efi\n└─sda2   8:2    0   24G  0 part /\nsdb      8:16   1  7.5G  0 disk \n└─sdb1   8:17   1  7.5G  0 part \nsr0     11:0    1 1024M  0 rom  \n"});
CMD.lspci=()=>({o:"00:00.0 Host bridge: Intel Corporation 440FX - 82441FX PMC [Natoma] (rev 02)\n00:02.0 VGA compatible controller: VMware SVGA II Adapter\n00:03.0 Ethernet controller: Intel Corporation 82540EM Gigabit Ethernet Controller (rev 02)\n00:05.0 Multimedia audio controller: Intel Corporation 82801AA AC'97 Audio Controller (rev 01)\n00:0d.0 SATA controller: Intel Corporation 82801HM/HEM (ICH8M/ICH8M-E) SATA Controller [AHCI mode] (rev 02)\n"});
CMD.lsusb=()=>({o:"Bus 001 Device 002: ID 0781:5567 SanDisk Corp. Cruzer Blade\nBus 001 Device 001: ID 1d6b:0002 Linux Foundation 2.0 root hub\nBus 002 Device 001: ID 1d6b:0001 Linux Foundation 1.1 root hub\n"});
CMD.lsmod=()=>({o:"Module                  Size  Used by\nusb_storage            86016  1 uas\ne1000                 180224  0\nsnd_intel8x0           53248  2\next4                 1093632  1\n"});
CMD.modprobe=st=>needRoot(st,"modprobe","modprobe: ERROR: could not insert module: Operation not permitted")||{c:0};
CMD.lscpu=()=>({o:"Architecture:            x86_64\n  CPU op-mode(s):        32-bit, 64-bit\nCPU(s):                  2\n  Model name:            Intel(R) Core(TM) i5-10500 CPU @ 3.10GHz\nVirtualization features:\n  Hypervisor vendor:     KVM\n"});
CMD.df=(st,a)=>({o:a.join("").includes("h")?"Filesystem      Size  Used Avail Use% Mounted on\ntmpfs           392M  1.4M  391M   1% /run\n/dev/sda2        24G   21G  2.0G  92% /\ntmpfs           2.0G     0  2.0G   0% /dev/shm\n/dev/sda1       1.1G  6.1M  1.1G   1% /boot/efi\n":"Filesystem     1K-blocks     Used Available Use% Mounted on\n/dev/sda2       24590672 21430112   2088212  92% /\n/dev/sda1        1098632     6220   1092412   1% /boot/efi\n"});
CMD.du=(st,args)=>{const s=args.includes("-s")||args.includes("-sh")||args.includes("-hs");const h=args.join("").includes("h");const a=args.filter(x=>!x.startsWith("-"));const tg=a.length?a:["."];const o=[];
  const size=n=>n.t==="d"?4096+Object.values(n.c).reduce((t,c)=>t+size(c),0):Math.ceil(sizeOf(n)/4096)*4096;
  tg.forEach(p=>{const r=resolve(st,p);if(!r.node)return;const f=v=>h?human(v):String(Math.ceil(v/1024));if(s||r.node.t!=="d")o.push(f(size(r.node))+"\t"+p);else{const w=(n,pp)=>{Object.keys(n.c).forEach(k=>{if(n.c[k].t==="d")w(n.c[k],pp+"/"+k)});o.push(f(size(n))+"\t"+pp)};w(r.node,p.replace(/\/$/,""))}});return {o:o.join("\n")+"\n"}};
CMD.mount=()=>({o:"/dev/sda2 on / type ext4 (rw,relatime,errors=remount-ro)\n/dev/sda1 on /boot/efi type vfat (rw,relatime,fmask=0077,dmask=0077)\nproc on /proc type proc (rw,nosuid,nodev,noexec,relatime)\nsysfs on /sys type sysfs (rw,nosuid,nodev,noexec,relatime)\ntmpfs on /run type tmpfs (rw,nosuid,nodev,noexec,relatime,size=401192k,mode=755)\n"});
/* ---------- red ---------- */
CMD.ip=(st,a)=>{const v6=a.includes("-6");const b=a.filter(x=>x!=="-6"&&x!=="-4"&&x!=="-c"&&x!=="-br");const o=b[0]||"";
  if(/^(a|addr|address)$/.test(o))return {o:`1: lo: <LOOPBACK,UP,LOWER_UP> mtu 65536 qdisc noqueue state UNKNOWN group default qlen 1000\n    link/loopback 00:00:00:00:00:00 brd 00:00:00:00:00:00\n${v6?"":"    inet 127.0.0.1/8 scope host lo\n       valid_lft forever preferred_lft forever\n"}    inet6 ::1/128 scope host noprefixroute\n       valid_lft forever preferred_lft forever\n2: enp0s3: <BROADCAST,MULTICAST,UP,LOWER_UP> mtu 1500 qdisc fq_codel state UP group default qlen 1000\n    link/ether 08:00:27:4e:66:a1 brd ff:ff:ff:ff:ff:ff\n${v6?"":"    inet 192.168.1.50/24 metric 100 brd 192.168.1.255 scope global dynamic enp0s3\n       valid_lft 85944sec preferred_lft 85944sec\n"}    inet6 fd00:cafe::50/64 scope global dynamic mngtmpaddr noprefixroute\n       valid_lft 86350sec preferred_lft 14350sec\n    inet6 fe80::a00:27ff:fe4e:66a1/64 scope link\n       valid_lft forever preferred_lft forever\n`};
  if(/^(r|route)$/.test(o))return {o:v6?"fd00:cafe::/64 dev enp0s3 proto ra metric 100 expires 86350sec pref medium\nfe80::/64 dev enp0s3 proto kernel metric 256 pref medium\ndefault via fe80::1 dev enp0s3 proto ra metric 100 expires 1750sec pref medium\n":"default via 192.168.1.1 dev enp0s3 proto dhcp src 192.168.1.50 metric 100\n192.168.1.0/24 dev enp0s3 proto kernel scope link src 192.168.1.50 metric 100\n192.168.1.1 dev enp0s3 proto dhcp scope link src 192.168.1.50 metric 100\n"};
  if(/^(l|link)$/.test(o))return {o:"1: lo: <LOOPBACK,UP,LOWER_UP> mtu 65536 qdisc noqueue state UNKNOWN mode DEFAULT group default qlen 1000\n    link/loopback 00:00:00:00:00:00 brd 00:00:00:00:00:00\n2: enp0s3: <BROADCAST,MULTICAST,UP,LOWER_UP> mtu 1500 qdisc fq_codel state UP mode DEFAULT group default qlen 1000\n    link/ether 08:00:27:4e:66:a1 brd ff:ff:ff:ff:ff:ff\n"};
  if(/^(n|neigh)$/.test(o))return {o:"192.168.1.1 dev enp0s3 lladdr 50:c7:bf:12:9a:01 REACHABLE\n192.168.1.20 dev enp0s3 lladdr 08:00:27:aa:10:20 STALE\n"};
  return {e:'Usage: ip [ OPTIONS ] OBJECT { COMMAND | help }\nwhere  OBJECT := { address | link | route | neigh | ... }\n(simulador) Prueba: ip addr show, ip route show, ip -6 route show',c:1}};
CMD.ifconfig=undefined;
CMD.ss=(st,a)=>{const f=a.join("");return {o:"Netid State  Recv-Q Send-Q Local Address:Port  Peer Address:Port"+(f.includes("p")?"Process":"")+"\n"+[["udp","UNCONN","127.0.0.53%lo:53","0.0.0.0:*","systemd-resolve"],["tcp","LISTEN","0.0.0.0:22","0.0.0.0:*","sshd"],["tcp","LISTEN","127.0.0.53%lo:53","0.0.0.0:*","systemd-resolve"],["tcp","LISTEN","[::]:22","[::]:*","sshd"]].concat(st.svc.nginx.a?[["tcp","LISTEN","0.0.0.0:80","0.0.0.0:*","nginx"]]:[]).concat(f.includes("l")?[]:[["tcp","ESTAB","192.168.1.50:22","192.168.1.32:50122","sshd"]]).filter(r=>(!f.includes("t")&&!f.includes("u"))||(f.includes("t")&&r[0]==="tcp")||(f.includes("u")&&r[0]==="udp")).map(r=>`${pad(r[0],5,1)} ${pad(r[1],6,1)} 0      ${f.includes("l")?"4096":"0   "}   ${pad(r[2],18,1)} ${pad(r[3],18,1)}${f.includes("p")?(st.user==="root"?` users:(("${r[4]}",pid=812,fd=3))`:""):""}`).join("\n")+"\n"}};
CMD.ping=(st,a)=>{let c=4;const ci=a.indexOf("-c");if(ci>=0)c=+a[ci+1]||4;const h=a.filter((x,i)=>!x.startsWith("-")&&a[i-1]!=="-c")[0];if(!h)return {e:"ping: usage error: Destination address required",c:1};
  const H={localhost:"127.0.0.1",servidor:"192.168.1.20","servidor.casmitpro.local":"192.168.1.20","casmitpro.edu.do":"104.21.32.7","google.com":"142.250.80.46","www.google.com":"142.250.80.46","lpi.org":"104.26.6.177",[HOST]:"127.0.1.1"};
  const ip=/^\d+\.\d+\.\d+\.\d+$/.test(h)?h:H[h];if(!ip)return {e:`ping: ${h}: Temporary failure in name resolution`,c:2};if(ip==="10.99.99.99"||ip.startsWith("172.16."))return {o:`PING ${h} (${ip}) 56(84) bytes of data.\n\n--- ${h} ping statistics ---\n${c} packets transmitted, 0 received, 100% packet loss, time ${c*1000-1000}ms\n`,c:1};
  const L=[];for(let i=1;i<=c&&i<=10;i++)L.push(`64 bytes from ${ip}: icmp_seq=${i} ttl=${ip.startsWith("192")||ip.startsWith("127")?64:117} time=${(ip.startsWith("127")?0.04:ip.startsWith("192")?0.6:14.2)+i/10} ms`);
  return {o:`PING ${h} (${ip}) 56(84) bytes of data.\n${L.join("\n")}\n${ci<0?"^C\n":""}\n--- ${h} ping statistics ---\n${c} packets transmitted, ${c} received, 0% packet loss, time ${c*1000-1000}ms\n${ci<0?"(simulador: sin -c, ping sigue hasta Ctrl+C)\n":""}`}};
CMD.host=(st,a)=>{const h=a.filter(x=>!x.startsWith("-"))[0];if(!h)return {e:"Usage: host [-aCdilrTvVw] [-c class] [-N ndots] [-t type] [-W time] hostname [server]",c:1};
  const D={"google.com":["142.250.80.46","2607:f8b0:4006:80f::200e","10 smtp.google.com."],"lpi.org":["104.26.6.177","2606:4700:20::681a:6b1",""],"casmitpro.edu.do":["104.21.32.7","",""],"servidor.casmitpro.local":["192.168.1.20","",""],"servidor":["192.168.1.20","",""]};
  if(/^\d+\.\d+\.\d+\.\d+$/.test(h)){const rev=h.split(".").reverse().join(".");if(h==="192.168.1.20")return {o:`${rev}.in-addr.arpa domain name pointer servidor.casmitpro.local.\n`};if(h==="8.8.8.8")return {o:`${rev}.in-addr.arpa domain name pointer dns.google.\n`};return {e:`Host ${rev}.in-addr.arpa. not found: 3(NXDOMAIN)`,c:1}}
  const r=D[h.replace(/\.$/,"")];if(!r)return {e:`Host ${h} not found: 3(NXDOMAIN)`,c:1};return {o:`${h} has address ${r[0]}\n${r[1]?h+" has IPv6 address "+r[1]+"\n":""}${r[2]?h+" mail is handled by "+r[2]+"\n":""}`}};
CMD.nslookup=(st,a)=>{const r=CMD.host(st,a);if(r.e)return r;return {o:"Server:\t\t127.0.0.53\nAddress:\t127.0.0.53#53\n\nNon-authoritative answer:\n"+r.o.split("\n").filter(Boolean).map(l=>{const m=/has (IPv6 )?address (\S+)/.exec(l);return m?`Name:\t${a[0]}\nAddress: ${m[2]}`:""}).filter(Boolean).join("\n")+"\n"}};
CMD.dig=(st,a)=>({o:"(simulador) dig no está en el temario de Linux Essentials. Usa host.\n"});
CMD.resolvectl=(st,a)=>({o:"Global\n       Protocols: -LLMNR -mDNS -DNSOverTLS DNSSEC=no/unsupported\nresolv.conf mode: stub\n\nLink 2 (enp0s3)\n    Current Scopes: DNS\n         Protocols: +DefaultRoute -LLMNR -mDNS -DNSOverTLS DNSSEC=no/unsupported\nCurrent DNS Server: 192.168.1.1\n       DNS Servers: 192.168.1.1 fd00:cafe::1\n        DNS Domain: casmitpro.local\n"});
CMD.nmcli=()=>({o:"(simulador) Este servidor usa netplan/systemd-networkd. Consulta con ip addr show e ip route show.\n"});
CMD.curl=CMD.wget=(st,a)=>({o:"(simulador) Sin acceso a Internet en este laboratorio.\n",c:6});
/* ---------- acceso remoto ---------- */
CMD["ssh-keygen"]=(st,args)=>{const {f}=opts(args,"t:f:N:C:b:",{});const t=f.t||"ed25519";if(!["ed25519","rsa","ecdsa"].includes(t))return {e:`unknown key type ${t}`,c:1};const def=st.env.HOME+"/.ssh/id_"+t;const p=f.f||def;
  const d=parentOf(absPath(st,p));if(!resolve(st,d).node)mkdirP(st,d,0o700,st.user,prim(st));
  if(resolve(st,p).node)return {o:`Generating public/private ${t} key pair.\n${p} already exists.\nOverwrite (y/n)? n\n(simulador) La clave ya existe; no se sobrescribió.\n`,c:1};
  const w=writeFile(st,p,`-----BEGIN OPENSSH PRIVATE KEY-----\nb3BlbnNzaC1rZXktdjEAAAAA(simulado)${t}\n-----END OPENSSH PRIVATE KEY-----\n`,false,"ssh-keygen");if(w)return {e:`Saving key "${p}" failed: Permission denied`,c:1};resolve(st,p).node.m=0o600;
  writeFile(st,p+".pub",`ssh-${t==="rsa"?"rsa AAAAB3NzaC1yc2EAAAADAQABAAABgQ":t==="ecdsa"?"ecdsa AAAAE2VjZHNhLXNoYTI":"ed25519 AAAAC3NzaC1lZDI1NTE5AAAAI"}Hk4c2ltdWxhZG8 ${f.C||st.user+"@"+HOST}\n`,false,"ssh-keygen");resolve(st,p+".pub").node.m=0o644;
  return {o:`Generating public/private ${t} key pair.\n${f.f?"":"Enter file in which to save the key ("+def+"): \n"}${f.N!==undefined?"":"Enter passphrase (empty for no passphrase): (simulado)\nEnter same passphrase again: (simulado)\n"}Your identification has been saved in ${p}\nYour public key has been saved in ${p}.pub\nThe key fingerprint is:\nSHA256:Qm8yd2l0aFNpbXVsYWRvQ0FTTUlUUHJvTGludXg ${f.C||st.user+"@"+HOST}\nThe key's randomart image is:\n+--[${t.toUpperCase()} 256]--+\n|      .o+=*.     |\n|     . =+Bo.     |\n|      =.X+o      |\n|     o B.=       |\n|      +.S        |\n+----[SHA256]-----+\n`}};
CMD.ssh=(st,a)=>{const t=a.filter((x,i)=>!x.startsWith("-")&&!["-p","-i","-l"].includes(a[i-1]))[0];if(!t)return {e:"usage: ssh [-46AaCfGgKkMNnqsTtVvXxYy] [-i identity_file] [-p port] destination [command]",c:255};const host=t.split("@").pop();if(!["servidor","192.168.1.20","servidor.casmitpro.local","localhost"].includes(host))return {e:`ssh: Could not resolve hostname ${host}: Temporary failure in name resolution`,c:255};
  return {o:`(simulador) Conexión SSH a ${t} establecida y cerrada.\nEn un sistema real: la primera vez aceptas la huella del servidor (yes), luego entras con tu clave o contraseña y sales con exit.\n`}};
CMD.scp=(st,a)=>{const f=a.filter(x=>!x.startsWith("-"));if(f.length<2)return {e:"usage: scp [-346ABCOpqRrsTv] [-c cipher] source ... target",c:1};const src=f.find(x=>!x.includes(":"));if(src){const r=resolve(st,src);if(!r.node)return {e:`scp: stat local "${src}": No such file or directory`,c:1}}return {o:`${baseOf(src||f[0])}                                   100%  1024     1.2MB/s   00:00\n(simulador) Copia por SSH simulada.\n`}};
CMD["ssh-copy-id"]=(st,a)=>({o:"/usr/bin/ssh-copy-id: INFO: 1 key(s) remain to be installed\n(simulador) La clave pública se agregaría a ~/.ssh/authorized_keys del servidor remoto.\n\nNumber of key(s) added: 1\n"});
/* ---------- paquetes ---------- */
CMD.apt=CMD["apt-get"]=(st,a,stdin,nm)=>{const act=a.filter(x=>!x.startsWith("-"))[0];const pk=a.filter(x=>!x.startsWith("-")).slice(1);
  if(["install","remove","purge","update","upgrade","autoremove"].includes(act)&&st.user!=="root")return {e:`E: Could not open lock file /var/lib/dpkg/lock-frontend - open (13: Permission denied)\nE: Unable to acquire the dpkg frontend lock (/var/lib/dpkg/lock-frontend), are you root?`,c:100};
  const repo={htop:"interactive processes viewer",tree:"displays an indented directory tree",apache2:"Apache HTTP Server","mariadb-server":"MariaDB database server",git:"fast, scalable, distributed revision control system",gimp:"GNU Image Manipulation Program",libreoffice:"office productivity suite",vlc:"multimedia player and streamer",python3:"interactive high-level object-oriented language",samba:"SMB/CIFS file, print, and login server for Unix",curl:"command line tool for transferring data with URL syntax",nmap:"The Network Mapper",inkscape:"vector-based drawing program",firefox:"Safe and easy web browser from Mozilla",thunderbird:"Email, RSS and newsgroup client"};
  switch(act){case "update":return {o:"Hit:1 http://archive.ubuntu.com/ubuntu noble InRelease\nGet:2 http://security.ubuntu.com/ubuntu noble-security InRelease [126 kB]\nReading package lists... Done\nBuilding dependency tree... Done\n3 packages can be upgraded. Run 'apt list --upgradable' to see them.\n"};
    case "upgrade":return {o:"Reading package lists... Done\nCalculating upgrade... Done\nThe following packages will be upgraded:\n  openssl libssl3t64 tzdata\n3 upgraded, 0 newly installed, 0 to remove and 0 not upgraded.\n(simulador) Actualización simulada completada.\n"};
    case "search":{const q=pk[0]||"";const L=Object.entries(repo).filter(([k,v])=>k.includes(q)||v.includes(q));return {o:"Sorting... Done\nFull Text Search... Done\n"+L.map(([k,v])=>`${k}/noble 1.0 amd64\n  ${v}\n`).join("\n")}}
    case "show":{const k=pk[0];if(!repo[k]&&!st.pkgs.includes(k))return {e:"E: No packages found",c:100};return {o:`Package: ${k}\nVersion: 1.0-1ubuntu1\nPriority: optional\nSection: universe\nDescription: ${repo[k]||k}\n`}}
    case "install":{const o=[];for(const k of pk){if(!repo[k]&&!st.pkgs.includes(k))return {e:`Reading package lists... Done\nE: Unable to locate package ${k}`,c:100};if(st.pkgs.includes(k)){o.push(`${k} is already the newest version.`);continue}st.pkgs.push(k);const fs=resolve(st,"/usr/bin").node;fs.c[k==="python3"?"python3":k.replace("-server","").replace(/2$/,"")]=fn("\u0000BIN",0o755);o.push(`Setting up ${k} (1.0-1ubuntu1) ...`)}
      return {o:"Reading package lists... Done\nBuilding dependency tree... Done\n"+(o.length&&!o[0].includes("newest")?`The following NEW packages will be installed:\n  ${pk.join(" ")}\nDo you want to continue? [Y/n] Y (simulado)\n`:"")+o.join("\n")+"\n"}}
    case "remove":case "purge":{const o=[];for(const k of pk){if(!st.pkgs.includes(k)){o.push(`Package '${k}' is not installed, so not removed`);continue}st.pkgs=st.pkgs.filter(x=>x!==k);o.push(`Removing ${k} (1.0-1ubuntu1) ...`)}return {o:"Reading package lists... Done\n"+o.join("\n")+"\n"}}
    case "list":return {o:"Listing... Done\n"+st.pkgs.filter(k=>!pk[0]||k.includes(pk[0].replace(/\*/g,""))).sort().map(k=>`${k}/noble,now 1.0 amd64 [installed]`).join("\n")+"\n"}}
  return {o:`${nm} 2.7.14 (amd64)\nUsage: apt [options] command\n\nComandos más usados:\n  list - listar paquetes\n  search - buscar en las descripciones\n  show - mostrar detalles del paquete\n  install - instalar paquetes\n  remove - quitar paquetes\n  update - actualizar la lista de paquetes\n  upgrade - actualizar el sistema\n`}};
CMD.dpkg=(st,a)=>{if(a[0]==="-l"){return {o:"||/ Name           Version        Architecture Description\n+++-==============-==============-============-=================================\n"+st.pkgs.filter(k=>!a[1]||k.includes(a[1].replace(/\*/g,""))).sort().map(k=>`ii  ${pad(k,14,1)} 1.0-1ubuntu1   amd64        ${k}`).join("\n")+"\n"}}if(a[0]==="-L")return {o:`/usr/bin/${a[1]}\n/usr/share/doc/${a[1]}/copyright\n/usr/share/man/man1/${a[1]}.1.gz\n`};if(a[0]==="-S")return {o:`coreutils: ${whichOf(st,(a[1]||"").replace(/^.*\//,""))||a[1]}\n`};if(a[0]==="-i")return needRoot(st,"dpkg","dpkg: error: requested operation requires superuser privilege")||{o:"(simulador) Paquete instalado.\n"};return {e:"dpkg: error: need an action option\n\nType dpkg --help for help about installing and deinstalling packages [*];",c:2}};
/* ---------- documentación ---------- */
const MAN={ls:["ls - list directory contents","ls [OPTION]... [FILE]...","-a  no ocultar entradas que empiezan con .\n-l  formato largo (permisos, dueño, tamaño, fecha)\n-h  tamaños legibles (con -l)\n-d  mostrar el directorio, no su contenido\n-R  listar subdirectorios de forma recursiva"],
cd:["cd - change the shell working directory (builtin de bash)","cd [dir]","cd sin argumentos va al HOME. cd - vuelve al directorio anterior. cd .. sube un nivel."],
cp:["cp - copy files and directories","cp [OPTION]... SOURCE... DIRECTORY","-r  copiar directorios recursivamente\n-p  preservar modo, dueño y fechas\n-i  preguntar antes de sobrescribir\n-v  mostrar lo que se hace"],
mv:["mv - move (rename) files","mv [OPTION]... SOURCE... DIRECTORY","Mueve o renombra archivos. -i pregunta antes de sobrescribir. -n no sobrescribe."],
rm:["rm - remove files or directories","rm [OPTION]... [FILE]...","-r  borrar directorios y su contenido\n-f  no preguntar, ignorar archivos inexistentes\n-i  preguntar antes de cada borrado"],
mkdir:["mkdir - make directories","mkdir [OPTION]... DIRECTORY...","-p  crear directorios padres si hacen falta\n-m  fijar el modo (permisos)"],
find:["find - search for files in a directory hierarchy","find [path...] [expression]","-name PATRÓN   nombre (sensible a mayúsculas)\n-iname PATRÓN  nombre sin importar mayúsculas\n-type f|d|l    tipo de archivo\n-user USUARIO  dueño\n-size +N[kMG]  tamaño\n-exec CMD {} \\; ejecutar un comando por cada resultado"],
grep:["grep - print lines that match patterns","grep [OPTION...] PATTERNS [FILE...]","-i  ignorar mayúsculas\n-v  invertir (líneas que NO coinciden)\n-c  contar líneas\n-n  número de línea\n-r  recursivo\n-E  expresiones regulares extendidas\n-w  palabra completa"],
tar:["tar - an archiving utility","tar [OPTION...] [FILE]...","-c crear  -x extraer  -t listar\n-z gzip  -j bzip2  -J xz\n-v detallado  -f ARCHIVO  -C DIRECTORIO"],
chmod:["chmod - change file mode bits","chmod [OPTION]... MODE[,MODE]... FILE...","Modo octal: r=4 w=2 x=1 (ej. 750). Modo simbólico: [ugoa][+-=][rwxXst] (ej. g+w, o-r).\n-R  recursivo"],
chown:["chown - change file owner and group","chown [OPTION]... [OWNER][:[GROUP]] FILE...","-R  recursivo. Solo root puede cambiar el dueño."],
useradd:["useradd - create a new user or update default new user information","useradd [options] LOGIN","-m crear home  -s SHELL  -G grupos  -c comentario  -d HOME  -u UID"],
passwd:["passwd - change user password","passwd [options] [LOGIN]","-l bloquear  -u desbloquear  -S estado"],
ssh:["ssh - OpenSSH remote login client","ssh [-p port] [-i identity_file] [user@]hostname [command]","Conexión segura y cifrada. Las claves públicas autorizadas van en ~/.ssh/authorized_keys del servidor."],
"ssh-keygen":["ssh-keygen - OpenSSH authentication key utility","ssh-keygen [-t ed25519|rsa] [-f archivo] [-N frase] [-C comentario]","Genera un par de claves: privada (~/.ssh/id_ed25519) y pública (~/.ssh/id_ed25519.pub)."],
systemctl:["systemctl - Control the systemd system and service manager","systemctl [OPTIONS...] COMMAND [UNIT...]","start  stop  restart  status  enable  disable  is-active"],
journalctl:["journalctl - Print log entries from the systemd journal","journalctl [OPTIONS...]","-u UNIDAD  mensajes de un servicio\n-n N  últimas N líneas\n-p err  solo errores\n-f  seguir en vivo"],
man:["man - an interface to the system reference manuals","man [SECTION] PAGE","Secciones: 1 comandos de usuario, 5 formatos de archivo, 8 administración. man -k PALABRA busca en las descripciones (como apropos). Sales con q."],
head:["head - output the first part of files","head [OPTION]... [FILE]...","-n N  primeras N líneas (10 por defecto)"],
tail:["tail - output the last part of files","tail [OPTION]... [FILE]...","-n N  últimas N líneas (10 por defecto)\n-f  seguir el archivo mientras crece"],
wc:["wc - print newline, word, and byte counts","wc [OPTION]... [FILE]...","-l líneas  -w palabras  -c bytes"],
sort:["sort - sort lines of text files","sort [OPTION]... [FILE]...","-n numérico  -r inverso  -u únicos  -t SEP -k CAMPO"],
uniq:["uniq - report or omit repeated lines","uniq [OPTION]... [INPUT [OUTPUT]]","Solo une líneas repetidas CONSECUTIVAS: ordena antes con sort. -c cuenta  -d solo repetidas"],
cut:["cut - remove sections from each line of files","cut OPTION... [FILE]...","-d SEP  delimitador\n-f LISTA  campos (ej. 1,3 o 2-4)\n-c LISTA  caracteres"],
ln:["ln - make links between files","ln [OPTION]... TARGET LINK_NAME","-s  crear un enlace simbólico (sin -s crea un enlace duro)"],
ps:["ps - report a snapshot of the current processes","ps [options]","ps aux  todos los procesos (estilo BSD)\nps -ef  todos los procesos (estilo UNIX)"],
ip:["ip - show / manipulate routing, network devices, interfaces","ip [ OPTIONS ] OBJECT { COMMAND | help }","ip addr show  direcciones\nip route show  tabla de rutas IPv4\nip -6 route show  rutas IPv6\nip link show  interfaces"],
ss:["ss - another utility to investigate sockets","ss [options]","-t tcp  -u udp  -l en escucha  -n numérico  -p proceso"],
sudo:["sudo - execute a command as another user","sudo [-u user] command","Ejecuta un comando con privilegios de root (si estás en el grupo sudo). sudo -i abre una shell de root."],
echo:["echo - display a line of text","echo [SHORT-OPTION]... [STRING]...","-n sin salto de línea  -e interpretar \\n y \\t"],
gzip:["gzip, gunzip, zcat - compress or expand files","gzip [ -dkv ] [ name ... ]","Comprime y REEMPLAZA el archivo por nombre.gz. -d descomprime. -k conserva el original."],
history:["history - display or manipulate the history list (builtin)","history [n]","Muestra los comandos anteriores. !N repite el comando N. history -c limpia la lista."],
id:["id - print real and effective user and group IDs","id [OPTION]... [USER]","Muestra uid, gid y grupos del usuario."],
nano:["nano - Nano's ANOther editor","nano [OPTIONS] [[+LINE[,COLUMN]] FILE]...","Editor sencillo. Ctrl+O guarda, Ctrl+X sale."],
vi:["vim - Vi IMproved, a programmer's text editor","vi [options] [file ..]","i entra a modo inserción, Esc vuelve a modo normal, :wq guarda y sale, :q! sale sin guardar."],
touch:["touch - change file timestamps","touch [OPTION]... FILE...","Actualiza la fecha; si el archivo no existe, lo crea vacío."],
host:["host - DNS lookup utility","host [-t type] name [server]","Consulta DNS. host google.com muestra sus direcciones IPv4 e IPv6."],
free:["free - Display amount of free and used memory in the system","free [options]","-h legible  -m en MiB"]};
CMD.man=(st,a)=>{if(a[0]==="-k")return CMD.apropos(st,a.slice(1));const p=a.filter(x=>!/^\d$/.test(x))[0];if(!p)return {e:"What manual page do you want?\nFor example, try 'man man'.",c:1};const m=MAN[p==="vim"?"vi":p];if(!m)return {e:`No manual entry for ${p}`,c:16};
  return {o:`${p.toUpperCase()}(${["useradd","systemctl"].includes(p)?"8":"1"})                 User Commands                ${p.toUpperCase()}(1)\n\nNAME\n       ${m[0]}\n\nSYNOPSIS\n       ${m[1]}\n\nDESCRIPTION\n${m[2].split("\n").map(l=>"       "+l).join("\n")}\n\n(simulador: página resumida; en un sistema real navegas con flechas, / busca y q sale)\n`}};
CMD.apropos=(st,a)=>{const q=(a[0]||"").toLowerCase();const L=Object.entries(MAN).filter(([k,v])=>k.includes(q)||v[0].toLowerCase().includes(q));return L.length?{o:L.map(([k,v])=>`${pad(k+" (1)",18,1)} - ${v[0].split(" - ")[1]}`).join("\n")+"\n"}:{e:`${q}: nothing appropriate.`,c:16}};
CMD.whatis=(st,a)=>{const m=MAN[a[0]];return m?{o:`${pad(a[0]+" (1)",18,1)} - ${m[0].split(" - ")[1]}\n`}:{e:`${a[0]}: nothing appropriate.`,c:16}};
CMD.info=(st,a)=>CMD.man(st,a);
CMD.help=(st,a)=>({o:"GNU bash, version 5.2.21(1)-release (x86_64-pc-linux-gnu)\nComandos internos: cd echo exit export history type alias pwd set unset source test\nUsa 'help NOMBRE', 'man COMANDO' o 'COMANDO --help'.\n"});
/* ---------- editores ---------- */
CMD.nano=CMD.vi=CMD.vim=CMD.pico=(st,a,stdin,nm)=>{const p=a.filter(x=>!x.startsWith("-")&&!x.startsWith("+"))[0];if(!p)return {e:`(simulador) Indica un archivo: ${nm} archivo.txt`,c:1};const r=resolve(st,p);if(r.node&&r.node.t==="d")return {e:`"${p}" is a directory`,c:1};if(r.node&&!acc(st,r.node,4))return {e:`[ Error reading ${p}: Permission denied ]`,c:1};
  st.ed={p:absPath(st,p),name:p,x:r.node?r.node.x:"",ro:r.node?!acc(st,r.node,2):!(resolve(st,parentOf(absPath(st,p))).node&&acc(st,resolve(st,parentOf(absPath(st,p))).node,2)),kind:nm==="nano"||nm==="pico"?"nano":"vi"};return {c:0}};
/* ---------- misceláneos ---------- */
CMD.basename=(st,a)=>({o:baseOf(a[0]||"").replace(a[1]?new RegExp(a[1].replace(/[.]/g,"\\.")+"$"):/$^/,"")+"\n"});
CMD.dirname=(st,a)=>({o:parentOf(a[0]||".")+"\n"});
CMD.realpath=CMD.readlink=(st,a,stdin,nm)=>{const p=a.filter(x=>!x.startsWith("-"))[0];if(nm==="readlink"&&!a.includes("-f")){const r=resolve(st,p,false);return r.node&&r.node.t==="l"?{o:r.node.to+"\n"}:{c:1}}const r=resolve(st,p);return r.node?{o:r.path+"\n"}:{e:`realpath: ${p}: No such file or directory`,c:1}};
CMD.tree=(st,a)=>{if(!st.pkgs.includes("tree"))return {e:"Command 'tree' not found, but can be installed with:\nsudo apt install tree",c:127};const p=a.filter(x=>!x.startsWith("-"))[0]||".";const r=resolve(st,p);if(!r.node)return {e:p+" [error opening dir]",c:2};let nd=0,nf=0;const L=[p];
  const w=(n,pre)=>{const ks=Object.keys(n.c).filter(k=>a.includes("-a")||k[0]!==".").sort();ks.forEach((k,i)=>{const last=i===ks.length-1;L.push(pre+(last?"└── ":"├── ")+k);if(n.c[k].t==="d"){nd++;w(n.c[k],pre+(last?"    ":"│   "))}else nf++})};w(r.node,"");return {o:L.join("\n")+`\n\n${nd} directories, ${nf} files\n`}};
CMD.sed=(st,a,stdin)=>{const ex=a.find(x=>/^s(.).*\1.*\1[gi]*$/.test(x));if(!ex)return {e:"(simulador) sed solo soporta s/viejo/nuevo/g en este laboratorio.",c:1};const d=ex[1];const [,f,t,fl]=ex.split(d);const files=a.filter(x=>x!==ex&&!x.startsWith("-"));const r=readIn(st,files,stdin,"sed");if(r.e)return {e:r.e,c:1};let re;try{re=new RegExp(bre2js(f,a.includes("-E")),(fl||"").includes("g")?"g":"")}catch(x){return {e:"sed: -e expression #1: unterminated `s' command",c:1}}const o=lines(r.x).map(l=>l.replace(re,t.replace(/\\\//g,"/"))).join("\n")+"\n";
  if(a.includes("-i")&&files.length){writeFile(st,files[0],o,false,"sed");return {c:0}}return {o}};
CMD.awk=(st,a,stdin)=>{const prog=a.find(x=>x.includes("{"))||"";const F=a.indexOf("-F")>=0?a[a.indexOf("-F")+1]:(a.find(x=>x.startsWith("-F"))||"").slice(2)||null;const files=a.filter(x=>x!==prog&&!x.startsWith("-F")&&a[a.indexOf(x)-1]!=="-F");const r=readIn(st,files,stdin,"awk");if(r.e)return {e:r.e,c:2};const m=/\{\s*print\s+(.*?)\s*\}/.exec(prog);if(!m)return {e:"(simulador) awk solo soporta '{print $N}'.",c:2};
  return {o:lines(r.x).map(l=>{const p=F?l.split(F):l.trim().split(/\s+/);return m[1].split(/\s*,\s*/).map(x=>x==="$0"?l:x.startsWith("$")?(p[+x.slice(1)-1]||""):x.replace(/"/g,"")).join(" ")}).join("\n")+"\n"}};
CMD.diff=(st,a)=>{const f=a.filter(x=>!x.startsWith("-"));const A=getFile(st,f[0]||"","diff"),B=getFile(st,f[1]||"","diff");if(A.e)return {e:A.e,c:2};if(B.e)return {e:B.e,c:2};if(A.x===B.x)return {c:0};const la=lines(A.x),lb=lines(B.x);const o=[];la.forEach(l=>{if(!lb.includes(l))o.push("< "+l)});o.push("---");lb.forEach(l=>{if(!la.includes(l))o.push("> "+l)});return {o:"1c1\n"+o.join("\n")+"\n",c:1}};
CMD.python3=CMD.python=()=>({o:"(simulador) Python no está disponible en este laboratorio. El examen Linux Essentials evalúa scripts de Bash.\n",c:1});
CMD.shutdown=CMD.reboot=CMD.poweroff=(st,a,i,nm)=>needRoot(st,nm,`Failed to set wall message, ignoring: Interactive authentication required.\nCall to ${nm==="shutdown"?"PowerOff":"Reboot"} failed: Access denied`)||{o:"(simulador) El laboratorio no se apaga. En un sistema real: shutdown -h now, shutdown -r +5, reboot.\n"};
CMD.crontab=(st,a)=>({o:a[0]==="-l"?`no crontab for ${st.user}\n`:"(simulador) crontab -e abre el editor de tareas programadas.\n",c:a[0]==="-l"?1:0});
CMD.wtmpdb=(st,a)=>a[0]==="last"?CMD.last(st,a.slice(1)):{e:"Usage: wtmpdb [command] [options]\nCommands: last, boot, boottime, rotate, import",c:1};
CMD.yes=()=>({o:"y\ny\ny\n(simulador: yes se detiene aquí)\n"});

/* ---------- interfaz de línea (prompt, historial, continuación) ---------- */
function promptOf(st){const home=st.env.HOME;let p=st.cwd;if(p===home)p="~";else if(home!=="/"&&p.startsWith(home+"/"))p="~"+p.slice(home.length);return `${st.user}@${HOST}:${p}${st.user==="root"?"#":"$"} `}
function needsMore(text){const {open}=splitTop(text,["\n"]);if(open)return true;if(/\\$/.test(text))return true;try{parseBlock(stmtList(text),0,[])}catch(e){return e==="inc"}return false}
/* Procesa una línea escrita por la persona. Devuelve {out, prompt} */
function enter(st,raw,opt){
  opt=opt||{};st.outText="";st.clear=false;
  if(st.pend){ /* continuación o heredoc */
    if(st.pend.here){if(raw.trim()===st.pend.here){const cmd=st.pend.cmd;const body=st.pend.lines.join("\n")+(st.pend.lines.length?"\n":"");st.pend=null;st.here=body;runTop(st,cmd);return finish(st)}st.pend.lines.push(raw);return finish(st)}
    st.pend.text+="\n"+raw;if(needsMore(st.pend.text))return finish(st);const t=st.pend.text;st.pend=null;runTop(st,t);return finish(st)}
  const line=raw;if(!line.trim())return finish(st);
  let L=line;const bang=/^!(\d+|!)$/.exec(L.trim());if(bang){const h=bang[1]==="!"?st.hist[st.hist.length-1]:st.hist[+bang[1]-1];if(!h){st.outText=`bash: ${L.trim()}: event not found\n`;return finish(st)}L=h;st.outText=h+"\n"}
  st.hist.push(L);if(!opt.silent)st.log.push(L.trim());if(st.hist.length>300)st.hist.shift();
  const hm=/<<-?\s*['"]?(\w+)['"]?/.exec(L);if(hm){st.pend={here:hm[1],cmd:L,lines:[]};return finish(st)}
  if(needsMore(L)){st.pend={text:L.replace(/\\$/,"")};return finish(st)}
  runTop(st,L);return finish(st)}
function runTop(st,text){st.exitReq=false;const s=text.replace(/\\\n/g," ");
  if(/\n/.test(s)||/(^|[;&|]\s*|\b(then|do|else)\s+)(if|for|while|until)\s/.test(s)){let B;try{B=parseBlock(stmtList(s),0,[])[0]}catch(e){st.outText+=`bash: syntax error near unexpected token \`${String(e).replace(/^syn:/,"")}'\n`;st.last=2;return}st.steps=0;execBlock(st,B)}
  else runList(st,s,null);st.exitReq=false}
function finish(st){return {out:st.outText,prompt:st.pend?"> ":promptOf(st),clear:st.clear,editor:!!st.ed}}
function saveEditor(st,text){const e=st.ed;if(!e)return "";const save=st.cwd;const w=writeFile(st,e.p,text,false,e.kind);st.ed=null;return w}
/* Autocompletado con Tab */
function complete(st,line){const m=/(\S*)$/.exec(line);const w=m[1];const first=!line.slice(0,line.length-w.length).trim()||/(\||;|&&|sudo)\s*$/.test(line.slice(0,line.length-w.length));
  let cands=[];if(first&&!w.includes("/")){cands=[...new Set(Object.keys(CMD).concat(Object.keys(st.alias)))].filter(c=>CMD[c]!==undefined&&c.startsWith(w)).sort().map(c=>c+" ")}
  else{const dir=w.includes("/")?w.slice(0,w.lastIndexOf("/")+1):"";const pre=w.slice(dir.length);const r=resolve(st,dir||".");if(r.node&&r.node.t==="d"&&acc(st,r.node,4))cands=Object.keys(r.node.c).filter(n=>n.startsWith(pre)&&(pre.startsWith(".")||n[0]!==".")).sort().map(n=>{const nn=r.node.c[n];const isD=nn.t==="d"||(nn.t==="l"&&(resolve(st,dir+n).node||{}).t==="d");return dir+n+(isD?"/":" ")})}
  if(!cands.length)return {line};if(cands.length===1)return {line:line.slice(0,line.length-w.length)+cands[0]};
  let p=cands[0];for(const c of cands)while(!c.startsWith(p))p=p.slice(0,-1);return {line:line.slice(0,line.length-w.length)+p.replace(/ $/,""),list:cands.map(c=>baseOf(c.replace(/ $/,""))+(c.endsWith("/")?"/":"")).join("  ")}}

/* ---------- validación de laboratorios ---------- */
function nodeAt(st,p,follow){const u=st.user;st.user="root";const r=resolve(st,p,follow!==false);st.user=u;return r.node||null}
function checkRule(st,r){
  if(r.f!==undefined){const n=nodeAt(st,r.f,r.type!=="l");if(r.exists===false)return !n;if(!n)return false;
    if(r.type==="d"&&n.t!=="d")return false;if(r.type==="f"&&(n.t!=="f"||n.dv))return false;if(r.type==="l"&&n.t!=="l")return false;
    if(r.link&&n.to.replace(/\/$/,"")!==r.link&&absFrom(r.f,n.to)!==r.link)return false;
    if(r.mode&&octStr(n.m)!==r.mode.replace(/^0(?=\d{3}$)/,""))return false;if(r.anyx!==undefined&&(!!(n.m&0o111))!==r.anyx)return false;if(r.ux&&!(n.m&0o100))return false;
    if(r.owner&&n.u!==r.owner)return false;if(r.group&&n.g!==r.group)return false;
    if(r.has){const x=n.t==="f"?n.x:"";if(!new RegExp(r.has,"m").test(x))return false}
    if(r.not&&n.t==="f"&&new RegExp(r.not,"m").test(n.x))return false;
    if(r.lines!==undefined&&n.t==="f"&&lines(n.x).length!==r.lines)return false;
    if(r.eq!==undefined&&(n.x||"").replace(/\s+$/,"")!==r.eq)return false;
    if(r.kind&&kindOf(n.x)!==r.kind)return false;
    if(r.arc){const raw=decomp(n.x);if(kindOf(raw)!=="TAR"&&kindOf(raw)!=="ZIP")return false;const ent=JSON.parse(raw.slice(4));if(!r.arc.every(p=>ent.some(e=>e.p.replace(/^\.\//,"").replace(/\/$/,"")===p)))return false}
    if(r.empty&&n.t==="d"&&Object.keys(n.c).length)return false;
    if(r.count!==undefined&&n.t==="d"&&Object.keys(n.c).filter(k=>!r.countGlob||globRe(r.countGlob).test(k)).length!==r.count)return false;
    return true}
  if(r.user){const u=st.users.find(x=>x.n===r.user);if(r.exists===false)return !u;if(!u)return false;if(r.shell&&u.sh!==r.shell)return false;if(r.home&&!nodeAt(st,u.home))return false;if(r.groups&&!r.groups.every(g=>inGroup(st,u.n,g)))return false;if(r.gecos&&!new RegExp(r.gecos,"i").test(u.gc))return false;if(r.pw&&u.pw!==r.pw)return false;if(r.uid&&u.uid!==r.uid)return false;return true}
  if(r.group){const g=st.groups.find(x=>x.n===r.group);if(r.exists===false)return !g;if(!g)return false;if(r.gid&&g.gid!==r.gid)return false;return true}
  if(r.svc){const s=st.svc[r.svc];return !!s&&(r.active===undefined||!!s.a===r.active)&&(r.enabled===undefined||!!s.e===r.enabled)}
  if(r.proc!==undefined){return st.ps.some(p=>p.pid===r.proc)===!!r.alive}
  if(r.cmd){return st.log.some(l=>new RegExp(r.cmd).test(l))}
  if(r.cwd){return st.cwd===r.cwd}
  if(r.pkg){return st.pkgs.includes(r.pkg)===(r.installed!==false)}
  if(r.var){const v=st.env[r.var];if(v===undefined)return false;if(r.re)return new RegExp(r.re).test(v);return v===r.val}
  if(r.run){ /* ejecutar un script en una copia del estado y revisar la salida */
    const c=JSON.parse(JSON.stringify(st));c.capture=null;c.outText="";c.user=r.as||ME;c.cwd=r.in||c.cwd;c.log=[];c.hist=[];c.pend=null;const out=enter(c,r.run,{silent:true}).out;if(r.out&&!new RegExp(r.out,"m").test(out))return false;if(r.notOut&&new RegExp(r.notOut,"m").test(out))return false;if(r.code!==undefined&&c.last!==r.code)return false;return true}
  return false}
function absFrom(p,to){if(to.startsWith("/"))return to.replace(/\/$/,"");const st={cwd:parentOf(p),env:{HOME:"/"}};return absPath(st,to)}
function checkLabState(spec,st){try{return spec.rules.every(r=>checkRule(st,r))}catch(e){return false}}

if(typeof module!=="undefined")module.exports={newState,enter,complete,checkLabState,saveEditor,promptOf,CMD,resolve,absPath,modeStr,octStr,ME,HOST,sizeOf,kindOf,isBin};

return module.exports})();
