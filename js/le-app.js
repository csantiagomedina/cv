/* Simulador Linux Essentials · CASMITPro: motor de la página */
/* ===== Simulador Linux Essentials · motor de la página (CASMITPro) =====
   Usa: SH (terminal simulada), BK (banco), MT (validación de comandos). */
(function(){
"use strict";
const $=id=>document.getElementById(id);
const ESC=s=>String(s==null?"":s).replace(/[&<>"]/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"}[c]));
const L4="ABCD",KEY="casm-le1";
const {D,DS,TOPICS,KEYS,BANK}=BK;
const NUM=[3,5,5,4,3],LABN=[0,1,2,1,1],CMDN=[0,1,1,1,1];
const dOf=t=>parseInt(String(t).charAt(2),10)-1;
BANK.forEach(q=>{q.d=dOf(q.t);q.kind=q.k||"mcq"});
const shuffle=a=>{a=a.slice();for(let i=a.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[a[i],a[j]]=[a[j],a[i]]}return a};
const clone=o=>JSON.parse(JSON.stringify(o));
const isMulti=q=>Array.isArray(q.a);
function mixOpts(m){const p=shuffle([0,1,2,3]);const r=Object.assign({},m,{o:p.map(i=>m.o[i]),w:m.w?p.map(i=>m.w[i]):null});r.a=isMulti(m)?m.a.map(x=>p.indexOf(x)).sort():p.indexOf(m.a);return r}
function bankSet(){const out=[];for(let d=0;d<5;d++){const pool=BANK.filter(x=>x.d===d);
  const labs=shuffle(pool.filter(x=>x.kind==="lab")).slice(0,LABN[d]);
  const cmds=shuffle(pool.filter(x=>x.kind==="cmd")).slice(0,CMDN[d]);
  const m=shuffle(pool.filter(x=>x.kind==="mcq")).slice(0,NUM[d]-labs.length-cmds.length).map(x=>mixOpts(clone(x)));
  out.push(...m,...cmds.map(clone),...labs.map(clone))}return out}
function newShell(q){const st=SH.newState(q&&q.setup);if(q&&q.setup&&q.setup.run)q.setup.run.forEach(c=>SH.enter(st,c,{silent:true}));st.hist=[];st.log=[];return st}
const banner=q=>[`<span class="c">Ubuntu 24.04.1 LTS (GNU/Linux 6.8.0-49-generic x86_64) · equipo simulado de CASMITPro</span>`,`<span class="c">${q.kind==="mcq"?"Terminal libre: prueba comandos aquí. No cuenta para la nota.":q.kind==="cmd"?"Escribe el comando que se pide y pulsa Enter.":"Completa las tareas del laboratorio en esta terminal."}</span>`,""];

let S={set:[],ans:[],ok:[],tried:[],last:[],shown:[],lock:[],sh:[],buf:[],free:null,fbuf:[],cur:0,mode:"eval",finished:false,src:"",tab:"term"};
let armedF=false,armedR=false,hi=-1,draft="";
function loadSet(set,src){S.set=set;S.ans=set.map(q=>q.kind==="mcq"&&isMulti(q)?[]:null);S.ok=set.map(()=>false);S.tried=set.map(()=>false);S.last=set.map(()=>"");S.shown=set.map(()=>false);S.lock=set.map(()=>false);
  S.sh=set.map(q=>q.kind==="mcq"?null:newShell(q));S.buf=set.map(q=>banner(q));S.free=newShell();S.fbuf=banner({kind:"mcq"});S.cur=0;S.finished=false;S.src=src;S.tab="term";armedF=false;$("finish").textContent="Terminar evaluación";save()}
const stOf=i=>S.set[i].kind==="mcq"?S.free:S.sh[i];
const bufOf=i=>S.set[i].kind==="mcq"?S.fbuf:S.buf[i];
const taskOk=(q,st)=>q.tasks.map(t=>SH.checkLabState({rules:t.r},st));
const answered=i=>{const q=S.set[i];if(q.kind==="lab")return S.sh[i].log.length>0;if(q.kind==="cmd")return S.tried[i];return isMulti(q)?S.ans[i].length===q.a.length:S.ans[i]!==null};
const correct=i=>{const q=S.set[i];if(q.kind==="lab")return taskOk(q,S.sh[i]).every(Boolean);if(q.kind==="cmd")return S.ok[i];return isMulti(q)?S.ans[i].length===q.a.length&&q.a.every(x=>S.ans[i].includes(x)):S.ans[i]===q.a};
const reveal=i=>{const q=S.set[i];if(S.finished)return true;if(S.mode!=="prac")return false;if(S.shown[i])return true;if(q.kind==="mcq")return answered(i);if(q.kind==="cmd")return S.ok[i];return false};
function save(){try{localStorage.setItem(KEY,JSON.stringify({S,cand:$("cand").value}))}catch(e){}}
function restore(){try{const j=JSON.parse(localStorage.getItem(KEY)||"null");if(j&&j.S&&j.S.set&&j.S.set.length&&j.S.free){S=j.S;S.tab="term";$("cand").value=j.cand||"";return true}}catch(e){}return false}
const stamp=()=>new Date().toLocaleString("es-DO",{dateStyle:"medium",timeStyle:"short"});

/* ---------- panel de la pregunta ---------- */
function kindLabel(q){return q.kind==="lab"?"Laboratorio":q.kind==="cmd"?"Comando":isMulti(q)?"Selección múltiple":"Selección"}
function render(){
  const i=S.cur,q=S.set[i],rv=reveal(i);
  dch();
  $("qn").textContent=`Pregunta ${i+1} de ${S.set.length}`;
  $("qbadge").textContent=kindLabel(q)+" · "+q.t;$("qbadge").className="badge"+(q.kind==="lab"?" lab":q.kind==="cmd"?" cmd":"");
  $("qdev").textContent=TOPICS[q.t]||"";
  $("qt").textContent=q.q;
  let body="",fb="";
  if(q.kind==="mcq"){
    const a=S.ans[i],multi=isMulti(q),sel=k=>multi?a.includes(k):a===k,good=k=>multi?q.a.includes(k):q.a===k;
    if(q.ex)body+=`<div class="exh"><span>Salida de ejemplo</span><pre><b>estudiante@lpi-lab:~$</b> ${ESC(q.ex.c)}\n${ESC(q.ex.o)}</pre></div>`;
    body+=`<div class="opts">${q.o.map((t,k)=>{let c="";if(rv){if(good(k))c="ok";else if(sel(k))c="bad"}else if(sel(k))c="pick";return `<button class="opt ${c}" data-i="${k}" ${rv||S.lock[i]?"disabled":""}><span class="k">${multi?(sel(k)&&!rv?"✓":L4[k]):L4[k]}</span><span>${ESC(t)}</span></button>`}).join("")}</div>`;
    const right=multi?q.a.map(k=>L4[k]).join(" y "):L4[q.a];
    if(rv){const mine=multi?a.map(k=>L4[k]).join(" y "):(a===null?"":L4[a]);
      if(!answered(i))fb=`<div class="fb sol"><b>${S.finished?"Sin responder. ":""}Respuesta: ${right}</b><span class="why"><i>Por qué es correcta:</i> ${ESC(q.e)}</span></div>`;
      else if(correct(i))fb=`<div class="fb ok"><b>Correcto: ${right}</b><span class="why"><i>Por qué es correcta:</i> ${ESC(q.e)}</span></div>`;
      else{const wrong=(multi?a.filter(k=>!q.a.includes(k)):[a]).map(k=>`<span class="why"><i>Por qué ${L4[k]} está mal:</i> ${ESC((q.w&&q.w[k])||"No corresponde a lo que se pregunta.")}</span>`).join("");
        fb=`<div class="fb bad"><b>Incorrecto: elegiste ${mine}</b>${wrong}<span class="why"><i>La correcta es ${right}:</i> ${ESC(q.e)}</span></div>`}}
    else if(multi&&a.length&&a.length<q.a.length)fb=`<div class="fb note"><b>Elige ${q.a.length} opciones</b>Llevas ${a.length}.</div>`;
    else if(S.mode==="eval"&&answered(i))fb=`<div class="fb note"><b>Respuesta guardada: ${multi?a.map(k=>L4[k]).join(" y "):L4[a]}</b>Puedes cambiarla hasta terminar.</div>`;
  }else if(q.kind==="cmd"){
    body=`<div class="labbar"><span>Escribe tu respuesta en la terminal y pulsa Enter. ${S.tried[i]?`Último comando: <code>${ESC(S.last[i])}</code>`:"Aún no has escrito comandos."}</span>${!S.finished?`<button class="btn" id="goterm">Ir a la terminal</button>`:""}</div>`;
    if(rv){if(S.ok[i]&&!S.shown[i])fb=`<div class="fb ok"><b>Correcto</b>${ESC(q.e)}<span class="why"><i>Respuesta de referencia:</i> <code>${ESC(q.ans)}</code></span></div>`;
      else fb=`<div class="fb ${S.finished&&S.tried[i]?"bad":"sol"}"><b>${S.finished?(S.tried[i]?"Incorrecto":"Sin responder"):"Solución"}</b>${S.finished&&S.tried[i]?`Tu último comando fue <code>${ESC(S.last[i])}</code>. `:""}${ESC(q.e)}<pre>${ESC(q.ans)}</pre></div>`}
    else if(S.mode==="prac"&&S.tried[i])fb=`<div class="fb bad"><b>Ese comando no cumple lo pedido</b>Revisa la salida, corrige y vuelve a intentarlo, o usa Ver solución.</div>`;
    else if(S.mode==="eval"&&S.tried[i])fb=`<div class="fb note"><b>Comando registrado</b>Cuenta como correcto si alguno de los que escribas cumple lo pedido. Se califica al terminar.</div>`;
  }else{
    const st=S.sh[i],ok=taskOk(q,st),live=S.mode==="prac"||S.finished;
    body=`<ol class="task">${q.tasks.map((t,k)=>`<li class="${live?(ok[k]?"tk ok":"tk"):""}">${ESC(t.d)}</li>`).join("")}</ol><div class="labbar"><span>Equipo: <b style="color:var(--green)">estudiante@lpi-lab</b> · comandos: ${st.log.length}${live?` · tareas listas: ${ok.filter(Boolean).length}/${ok.length}`:""}</span>${!S.finished?`<button class="btn" id="goterm">Ir a la terminal</button>`:""}</div>`;
    const sol=`<pre>${ESC(q.sol.join("\n"))}</pre>${q.solText?`<span class="why"><i>Contenido del script:</i></span><pre>${ESC(q.solText)}</pre>`:""}`;
    if(S.finished){const all=ok.every(Boolean);fb=`<div class="fb ${all?"ok":"bad"}"><b>${all?"Laboratorio correcto":"Laboratorio incompleto: "+ok.filter(Boolean).length+" de "+ok.length+" tareas"}</b>${ESC(q.e)}<span class="why"><i>Tus comandos (${st.log.length}):</i></span><pre>${ESC(st.log.join("\n")||"(no ingresó comandos)")}</pre><span class="why"><i>Solución de referencia:</i></span>${sol}</div>`}
    else if(S.mode==="prac"&&S.shown[i])fb=`<div class="fb sol"><b>Solución de referencia</b>${ESC(q.e)}${sol}</div>`;
    else if(S.mode==="prac"&&ok.every(Boolean))fb=`<div class="fb ok"><b>Laboratorio completo</b>${ESC(q.e)}</div>`;
    else if(S.mode==="eval")fb=`<div class="fb note"><b>Se califica el estado final del equipo</b>Cuando termines, puedes revisar tu trabajo con ls, cat, id o systemctl status.</div>`;
  }
  $("body").innerHTML=body;$("fb").innerHTML=fb;
  $("prev").disabled=i===0;$("next").textContent=i===S.set.length-1?"Ir a la primera":"Siguiente →";
  $("dots").innerHTML=S.set.map((x,k)=>{let c=(k===i?"cur":"")+(x.kind==="lab"?" lab":x.kind==="cmd"?" cmd":"");if(answered(k)||S.finished)c+=reveal(k)&&(x.kind!=="lab"||S.finished||S.shown[k])?(correct(k)?" ok":" bad"):answered(k)?" got":"";return `<button class="dot ${c}" data-i="${k}" aria-label="Pregunta ${k+1}">${k+1}</button>`}).join("");
  prog();
  $("sol").hidden=S.mode!=="prac"||S.finished;$("finish").disabled=S.finished;
  $("mEval").setAttribute("aria-pressed",S.mode==="eval");$("mPrac").setAttribute("aria-pressed",S.mode==="prac");
  $("src").innerHTML=S.src;
  side();consola();res();
}
function prog(){const done=S.set.filter((x,k)=>answered(k)).length;$("arc").setAttribute("stroke-dashoffset",169.6*(1-done/S.set.length));$("pct").textContent=Math.round(done/S.set.length*100)+"%";$("score").textContent=`${done}/${S.set.length}`}
function dch(){const cd=S.set[S.cur].d;$("dchips").innerHTML=D.map((d,k)=>{const ids=S.set.map((x,i)=>i).filter(i=>S.set[i].d===k);const n=ids.filter(answered).length;return `<button class="dchip" role="tab" data-d="${k}" aria-selected="${cd===k}" title="Tema ${d[2]}: ${ESC(d[0])} · peso ${d[1]} de 40">${d[2]} ${ESC(DS[k])}<i>${n}/${ids.length}</i></button>`}).join("")}
function res(){
  if(!S.finished){$("resbox").innerHTML="";return}
  const ok=S.set.filter((x,i)=>correct(i)).length,p=Math.round(ok/S.set.length*100);
  const cnt=k=>{const ids=S.set.map((x,i)=>i).filter(i=>S.set[i].kind===k);return `${ids.filter(correct).length}/${ids.length}`};
  const who=$("cand").value.trim()||"Evaluado sin nombre";
  const rows=D.map((d,k)=>{const ids=S.set.map((x,i)=>i).filter(i=>S.set[i].d===k);if(!ids.length)return "";const g=ids.filter(correct).length,pc=Math.round(g/ids.length*100);return `<span>${d[2]} ${ESC(d[0])} <span class="n">· ${d[1]}/40</span></span><div class="bar"><i class="${pc<50?"lo":pc<75?"mid":""}" style="width:${pc}%"></i></div><span class="n">${g}/${ids.length}</span>`}).join("");
  $("resbox").innerHTML=`<div class="panel res"><div><div class="big">${p}%</div><div class="meta">${ok} de ${S.set.length} correctas · selección ${cnt("mcq")} · comandos ${cnt("cmd")} · labs ${cnt("lab")}</div><div class="who">${ESC(who)}</div><div class="meta">${ESC(stamp())}</div></div><div class="dom">${rows}</div></div>`;
}

/* ---------- panel lateral: equipo, objetivo y explorador ---------- */
function side(){
  const q=S.set[S.cur],st=stOf(S.cur);
  const keys=(KEYS[q.t]||"").split(" · ").map(k=>`<span>${ESC(k)}</span>`).join("");
  let fx="";try{const r=SH.resolve(st,st.cwd);const n=r.node;
    if(n&&n.t==="d"){const names=Object.keys(n.c).sort((a,b)=>{const A=n.c[a].t==="d",B=n.c[b].t==="d";return A===B?a.localeCompare(b,"es"):A?-1:1});
      fx=names.length?names.map(nm=>{const c=n.c[nm];const k=c.t==="d"?"d":c.t==="l"?"l":(c.m&0o111)?"x":c.dv?"v":"f";return `<li class="${k}"><code>${ESC(SH.modeStr(c))}</code><span class="nm">${ESC(nm)}${c.t==="d"?"/":""}${c.t==="l"?` → ${ESC(c.to)}`:""}</span><span class="ow">${ESC(c.u)}</span></li>`}).join(""):`<li class="e">(directorio vacío)</li>`}}catch(e){fx=`<li class="e">(sin acceso)</li>`}
  $("side").innerHTML=`<div class="host"><div><b>lpi-lab</b><span>Ubuntu 24.04 LTS · kernel 6.8</span></div><div><b>${ESC(st.user)}</b><span>usuario${st.user==="root"?" administrador":" con sudo"}</span></div><div><b>192.168.1.50/24</b><span>gw 192.168.1.1</span></div></div>
  <div class="obj"><small>Objetivo ${ESC(q.t)} · ${ESC(D[q.d][0])}</small><b>${ESC(TOPICS[q.t]||"")}</b><div class="kw">${keys}</div></div>
  <div class="fxh"><b>Explorador</b><code>${ESC(st.cwd)}</code><span>${q.kind==="mcq"?"terminal libre":"sigue tu terminal"}</span></div><ul class="fx">${fx}</ul>`;
}

/* ---------- terminal ---------- */
function consola(){
  const i=S.cur,q=S.set[i],st=stOf(i);
  $("ctabs").innerHTML=`<button class="ctab live" role="tab" data-tab="term" aria-selected="${S.tab==="term"}">${ESC(st.user)}@lpi-lab</button><button class="ctab" role="tab" data-tab="help" aria-selected="${S.tab==="help"}">Ayuda</button>`;
  const locked=S.finished&&q.kind!=="mcq";
  if(S.tab==="help"){$("term").innerHTML=helpText();$("inrow").hidden=true;$("khint").textContent="Comandos disponibles"}
  else{$("term").innerHTML=bufOf(i).join("\n");$("inrow").hidden=locked||!!st.ed;$("ipr").textContent=st.pend?"> ":SH.promptOf(st);$("khint").textContent=locked?"Terminal bloqueada":q.kind==="mcq"?"Terminal libre":q.kind==="cmd"?"Responde con un comando":"Laboratorio"}
  document.querySelectorAll("#keys button").forEach(b=>b.disabled=S.tab!=="term"||locked);
  editor();
  const tb=$("termbox");tb.scrollTop=tb.scrollHeight;
}
function helpText(){const c=Object.keys(SH.CMD).filter(k=>/^[a-z]/.test(k)).sort();
  return `<span class="c">Terminal Linux simulada de CASMITPro. Funciona en tu navegador; nada se ejecuta en un equipo real.</span>\n\n<span class="p">Atajos</span>\n  Enter ejecuta · Tab completa · ↑ ↓ historial · Ctrl+C cancela · Ctrl+L limpia\n  sudo pide la contraseña de forma simulada · nano y vi abren un editor\n  Redirecciones > >> 2> | y variables $VAR funcionan como en Bash\n\n<span class="p">Comandos disponibles (${c.length})</span>\n${c.reduce((r,k,n)=>r+(n%6?"":"\n  ")+k.padEnd(13),"").slice(1)}\n\n<span class="c">Comandos de otras distribuciones (dnf, yum, rpm) y herramientas antiguas (ifconfig, netstat) no están instalados, como en un Ubuntu real.</span>`}
function push(i,html){const b=bufOf(i);b.push(html);if(b.length>600)b.splice(0,b.length-600)}
function out(i,txt){if(!txt)return;txt.replace(/\n$/,"").split("\n").forEach(l=>push(i,ESC(l)))}
function exec(v){
  const i=S.cur,q=S.set[i],st=stOf(i);if(S.finished&&q.kind!=="mcq")return;
  const pr=st.pend?"> ":SH.promptOf(st);
  if(!v.trim()&&!st.pend){push(i,`<span class="p">${ESC(pr)}</span>`);return}
  const r=SH.enter(st,v);
  if(r.clear)bufOf(i).length=0;else{push(i,`<span class="p">${ESC(pr)}</span>${ESC(v)}`);out(i,r.out)}
  if(q.kind==="cmd"&&v.trim()&&!S.shown[i]&&!S.finished){S.tried[i]=true;S.last[i]=v.trim();if(MT.cmdMatches(q,v))S.ok[i]=true}
}
function cliKey(k){
  const i=S.cur,q=S.set[i],st=stOf(i),inp=$("cli");if(S.tab!=="term"||(S.finished&&q.kind!=="mcq"))return;
  if(k==="enter"){const v=inp.value;inp.value="";hi=-1;draft="";exec(v);after()}
  else if(k==="up"){const h=st.hist;if(!h.length)return;if(hi<0){draft=inp.value;hi=h.length}if(hi>0){hi--;inp.value=h[hi]}}
  else if(k==="down"){const h=st.hist;if(hi<0)return;if(hi<h.length-1){hi++;inp.value=h[hi]}else{hi=-1;inp.value=draft}}
  else if(k==="tab"){const r=SH.complete(st,inp.value);if(r.list&&r.line===inp.value){push(i,`<span class="p">${ESC(st.pend?"> ":SH.promptOf(st))}</span>${ESC(inp.value)}`);push(i,ESC(r.list));consola()}inp.value=r.line}
  else if(k==="cc"){push(i,`<span class="p">${ESC(st.pend?"> ":SH.promptOf(st))}</span>${ESC(inp.value)}^C`);st.pend=null;inp.value="";hi=-1;consola();save()}
  else if(k==="cls"){bufOf(i).length=0;consola();save()}
  if(k!=="enter")inp.focus()}
function after(){const q=S.set[S.cur];if(q.kind==="mcq"){side();consola();save();$("cli").focus();return}render();save();if(!stOf(S.cur).ed)$("cli").focus()}

/* ---------- editor nano / vi ---------- */
function editor(){const st=stOf(S.cur),ed=st.ed,box=$("ed");
  if(!ed||S.tab!=="term"){box.hidden=true;return}
  if(box.hidden||box.dataset.p!==ed.p+S.cur){box.dataset.p=ed.p+S.cur;$("edname").textContent=(ed.kind==="nano"?"GNU nano 7.2   ":"VIM   ")+ed.name+(ed.ro?"   [solo lectura]":"");$("edtx").value=ed.x;$("edmsg").textContent="";
    $("edkeys").innerHTML=ed.kind==="nano"?`<button data-e="save">^O Guardar</button><button data-e="exit">^X Salir</button>`:`<button data-e="wq">:wq guardar y salir</button><button data-e="w">:w guardar</button><button data-e="q">:q! salir sin guardar</button>`;
    $("edvi").hidden=ed.kind==="nano";$("edvi").value="";box.hidden=false;setTimeout(()=>$("edtx").focus(),0)}}
function edAct(a){const i=S.cur,st=stOf(i),ed=st.ed;if(!ed)return;const txt=$("edtx").value;
  const write=()=>{const t=txt&&!txt.endsWith("\n")?txt+"\n":txt;const e=ed.ro?`"${ed.name}" Permission denied`:"";if(e){$("edmsg").textContent=ed.kind==="nano"?"[ Error writing "+ed.name+": Permission denied ]":"E212: Can't open file for writing";return false}
    const keep={p:ed.p,name:ed.name,kind:ed.kind,ro:ed.ro};const w=SH.saveEditor(st,t);if(w){$("edmsg").textContent=w;st.ed=Object.assign(keep,{x:t});return false}st.ed=Object.assign(keep,{x:t});ed.x=t;$("edmsg").textContent=ed.kind==="nano"?`[ Wrote ${t.split("\n").length-1} lines ]`:`"${ed.name}" ${t.split("\n").length-1}L written`;return true};
  if(a==="save"||a==="w"){write();st.log.push("("+ed.kind+") guardó "+ed.p);save();return}
  if(a==="exit"){if(txt!==ed.x&&!ed.ro&&!$("edmsg").dataset.ask){$("edmsg").dataset.ask="1";$("edmsg").innerHTML=`¿Guardar los cambios? <button data-e="y">Sí</button> <button data-e="n">No</button>`;return}delete $("edmsg").dataset.ask;close();return}
  if(a==="y"){delete $("edmsg").dataset.ask;if(write()){st.log.push("("+ed.kind+") guardó "+ed.p);close()}return}
  if(a==="n"){delete $("edmsg").dataset.ask;close();return}
  if(a==="wq"){if(write()){st.log.push("("+ed.kind+") guardó "+ed.p);close()}return}
  if(a==="q"){close();return}
  function close(){st.ed=null;$("ed").hidden=true;$("ed").dataset.p="";after()}}

/* ---------- eventos ---------- */
function go(i){S.cur=i;hi=-1;render();save()}
$("cli").addEventListener("keydown",e=>{if(e.key==="Enter"){e.preventDefault();cliKey("enter")}else if(e.key==="ArrowUp"){e.preventDefault();cliKey("up")}else if(e.key==="ArrowDown"){e.preventDefault();cliKey("down")}else if(e.key==="Tab"){e.preventDefault();cliKey("tab")}else if(e.ctrlKey&&(e.key==="c"||e.key==="C")&&!window.getSelection().toString()){e.preventDefault();cliKey("cc")}else if(e.ctrlKey&&(e.key==="l"||e.key==="L")){e.preventDefault();cliKey("cls")}});
$("keys").addEventListener("click",e=>{const b=e.target.closest("button");if(b)cliKey(b.dataset.k)});
$("termbox").addEventListener("click",()=>{if(!window.getSelection().toString()&&!$("inrow").hidden)$("cli").focus()});
$("ctabs").addEventListener("click",e=>{const b=e.target.closest("[data-tab]");if(b){S.tab=b.dataset.tab;consola()}});
$("edkeys").addEventListener("click",e=>{const b=e.target.closest("[data-e]");if(b)edAct(b.dataset.e)});
$("edmsg").addEventListener("click",e=>{const b=e.target.closest("[data-e]");if(b)edAct(b.dataset.e)});
$("edtx").addEventListener("keydown",e=>{const st=stOf(S.cur);if(!st.ed)return;if(st.ed.kind==="nano"&&e.ctrlKey){const k=e.key.toLowerCase();if(k==="o"||k==="s"){e.preventDefault();edAct("save")}else if(k==="x"){e.preventDefault();edAct("exit")}}else if(st.ed.kind!=="nano"&&e.key==="Escape"){e.preventDefault();$("edvi").focus()}else if(e.key==="Tab"){e.preventDefault();const t=e.target,s=t.selectionStart;t.value=t.value.slice(0,s)+"  "+t.value.slice(t.selectionEnd);t.selectionStart=t.selectionEnd=s+2}});
$("edvi").addEventListener("keydown",e=>{if(e.key!=="Enter")return;e.preventDefault();const v=e.target.value.trim().replace(/^:/,"");e.target.value="";if(v==="wq"||v==="x")edAct("wq");else if(v==="w")edAct("w");else if(v==="q!"||v==="q")edAct("q");else $("edmsg").textContent="E492: comando no reconocido en este editor simplificado: "+v});
$("body").addEventListener("click",e=>{if(e.target.closest("#goterm")){S.tab="term";consola();$("cli").focus();$("termbox").scrollIntoView({block:"nearest",behavior:"smooth"});return}
  const b=e.target.closest(".opt");if(!b||b.disabled)return;const i=S.cur,q=S.set[i],k=+b.dataset.i;pick(i,q,k)});
function pick(i,q,k){if(reveal(i)||S.lock[i])return;if(isMulti(q)){const a=S.ans[i];const p=a.indexOf(k);if(p>=0)a.splice(p,1);else if(a.length<q.a.length)a.push(k);else{a.shift();a.push(k)}a.sort()}else S.ans[i]=k;render();save()}
$("dots").addEventListener("click",e=>{const b=e.target.closest(".dot");if(b)go(+b.dataset.i)});
$("dchips").addEventListener("click",e=>{const b=e.target.closest(".dchip");if(!b)return;const d=+b.dataset.d;const k=S.set.findIndex(x=>x.d===d);if(k>=0)go(k)});
$("prev").onclick=()=>{if(S.cur>0)go(S.cur-1)};
$("next").onclick=()=>go(S.cur<S.set.length-1?S.cur+1:0);
$("sol").onclick=()=>{S.shown[S.cur]=true;S.lock[S.cur]=true;render();save()};
$("mEval").onclick=()=>{S.mode="eval";render();save()};
$("mPrac").onclick=()=>{S.mode="prac";S.set.forEach((q,k)=>{if(q.kind==="mcq"&&answered(k))S.lock[k]=true});render();save()};
$("cand").addEventListener("input",save);
$("finish").onclick=()=>{const left=S.set.filter((x,k)=>!answered(k)).length;if(left&&!armedF){armedF=true;$("finish").textContent=`Faltan ${left}. Pulsa otra vez`;setTimeout(()=>{armedF=false;if(!S.finished)$("finish").textContent="Terminar evaluación"},4000);return}S.finished=true;armedF=false;$("finish").textContent="Evaluación terminada";render();save();window.scrollTo({top:0,behavior:"smooth"})};
$("reset").onclick=()=>{const any=S.set.some((x,k)=>answered(k));if(any&&!S.finished&&!armedR){armedR=true;$("reset").classList.add("armed");$("rl").textContent="¿Descartar respuestas? Pulsa otra vez";setTimeout(()=>{armedR=false;$("reset").classList.remove("armed");$("rl").textContent="Nuevo set aleatorio"},4000);return}armedR=false;$("reset").classList.remove("armed");$("rl").textContent="Nuevo set aleatorio";loadSet(bankSet(),`Set: <b>banco aleatorio</b> · ${stamp()}`);render()};
document.addEventListener("keydown",e=>{if(e.target.closest("input,textarea"))return;if(e.key==="ArrowRight")$("next").click();if(e.key==="ArrowLeft")$("prev").click();const q=S.set[S.cur];const k="abcd".indexOf(e.key.toLowerCase());if(q.kind==="mcq"&&k>=0&&!e.ctrlKey&&!e.metaKey)pick(S.cur,q,k)});
function fit(){const g=document.querySelector(".grid");if(innerWidth<1280){g.style.removeProperty("--gh");return}const t=g.getBoundingClientRect().top+scrollY;g.style.setProperty("--gh",Math.max(560,Math.round(innerHeight-t-12))+"px")}
addEventListener("resize",fit);
const ro=new ResizeObserver(fit);ro.observe(document.querySelector("header"));ro.observe($("resbox"));ro.observe(document.querySelector(".bar1"));

if(!restore())loadSet(bankSet(),`Set: <b>banco aleatorio</b> · ${stamp()}`);
render();
window.__LE={get S(){return S},go,exec:v=>{exec(v);after()},pick:k=>pick(S.cur,S.set[S.cur],k)};
})();
