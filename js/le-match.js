/* Simulador Linux Essentials · CASMITPro */
const MT=(function(){var module={exports:{}};
/* Valida un comando escrito contra las formas aceptadas de una pregunta de comando */
function toks(s){const out=[];let cur="",q=null,has=false;for(const ch of s){if(q){if(ch===q)q=null;else cur+=ch;continue}if(ch==="'"||ch==='"'){q=ch;has=true;continue}if(/\s/.test(ch)){if(cur||has)out.push(cur);cur="";has=false;continue}cur+=ch}if(cur||has)out.push(cur);return out}
function norm(s){return s.trim().replace(/\s+/g," ").replace(/\s*;\s*$/,"")}
function matchObj(m,line){let t=toks(line);if(t[0]==="sudo")t=t.slice(1);if(!t.length||t[0]!==m.c)return false;t=t.slice(1);
  const fl=new Set(),pos=[],ov={};const oKeys=m.o?Object.keys(m.o):[];
  for(let i=0;i<t.length;i++){const x=t[i];
    if(x.startsWith("--")){fl.add(x);continue}
    if(x.startsWith("-")&&x.length>1){const body=x.slice(1);
      for(let j=0;j<body.length;j++){const c=body[j];if(oKeys.includes(c)){const v=body.slice(j+1)||t[++i];ov[c]=v;break}fl.add(c)}continue}
    if(m.fl&&i===0&&pos.length===0&&/^[a-zA-Z]+$/.test(x)){for(const c of x)fl.add(c);continue}
    pos.push(x)}
  const alt=m.alt||"";for(const c of (m.f||"")){if(!fl.has(c)&&!(alt&&[...alt].some(a=>fl.has(a))))return false}
  for(const k of oKeys){if(ov[k]===undefined||!new RegExp(m.o[k]).test(ov[k]))return false}
  if(m.a){if(m.opt&&pos.length===0)return true;if(pos.length!==m.a.length)return false;return m.a.every((r,i)=>new RegExp(r).test(pos[i]))}
  if(!m.extra&&m.o&&pos.length)return false;
  return true}
function cmdMatches(item,line){const L=norm(line);return item.acc.some(a=>typeof a==="string"?new RegExp(a).test(L):matchObj(a,L))}
if(typeof module!=="undefined")module.exports={cmdMatches,toks};

return module.exports})();
