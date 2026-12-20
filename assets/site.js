/* Algo.guide — shared script. Every page loads this once, last in <body>.
   Data comes from window.MG (set per page) and the per-language data files. */
{
const $=(s,r=document)=>r.querySelector(s), $$=(s,r=document)=>[...r.querySelectorAll(s)];
const esc=t=>String(t).replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));
/* Unicode super/subscripts to <sup>/<sub>, same rules as the build's typeset.py */
const TS_SUP="⁰¹²³⁴⁵⁶⁷⁸⁹⁺⁻⁼⁽⁾ⁿⁱᵃᵇᶜᵈᵉᶠᵍʰʲᵏˡᵐᵒᵖʳˢᵗᵘᵛʷˣʸᶻ",TS_SUPV="0123456789+−=()niabcdefghjklmoprstuvwxyz",TS_SUB="₀₁₂₃₄₅₆₇₈₉₊₋₌₍₎ₐₑₒₓₕₖₗₘₙₚₛₜᵢⱼᵣᵤᵥ",TS_SUBV="0123456789+−=()aeoxhklmnpstijruv";
const ts=h=>String(h).replace(/R∞/g,"R<sub>∞</sub>").replace(/[ḠĒ]/g,c=>`<span class="ol">${c==="Ḡ"?"G":"E"}</span>`).replace(/(\S)\u0304/g,'<span class="ol">$1</span>')
  .replace(new RegExp(`[${TS_SUP}]+`,"g"),m=>"<sup>"+[...m].map(c=>TS_SUPV[TS_SUP.indexOf(c)]).join("")+"</sup>")
  .replace(new RegExp(`[${TS_SUB}]+`,"g"),m=>"<sub>"+[...m].map(c=>TS_SUBV[TS_SUB.indexOf(c)]).join("")+"</sub>");
const MG=window.MG||{}, T=MG.t||{}, root=document.documentElement;
const store={get(k){try{return localStorage.getItem(k)}catch(e){return null}},set(k,v){try{localStorage.setItem(k,v)}catch(e){}}};
const reduce=matchMedia("(prefers-reduced-motion: reduce)").matches;

/* ---------- theme ---------- */
{const t=store.get("ag-theme");if(t)root.dataset.theme=t;else if(matchMedia("(prefers-color-scheme: dark)").matches)root.dataset.theme="dark";
 const b=$("#theme");if(b)b.onclick=()=>{root.dataset.theme=root.dataset.theme==="dark"?"light":"dark";store.set("ag-theme",root.dataset.theme)};}

/* ---------- side menu ---------- */
const side=$("#side"),scrim=$("#scrim"),mb=$("#menuBtn");
const setMenu=o=>{if(!side)return;side.classList.toggle("open",o);scrim.classList.toggle("on",o);mb&&mb.setAttribute("aria-expanded",o)};
if(mb)mb.onclick=()=>setMenu(!side.classList.contains("open"));
if(scrim)scrim.onclick=()=>setMenu(false);

/* ---------- hide or show the sidebar on desktop ---------- */
{const R=document.documentElement,desk=matchMedia("(min-width:1080px)");
 const sync=()=>{if(!mb)return;if(desk.matches){const h=R.classList.contains("side-hidden");mb.setAttribute("aria-expanded",String(!h));mb.setAttribute("aria-label",h?"Show topics":"Hide topics");mb.title=h?"Show topics":"Hide topics"}else{mb.setAttribute("aria-label","Open topics");mb.removeAttribute("title");mb.setAttribute("aria-expanded",String(!!side&&side.classList.contains("open")))}};
 if(mb)mb.onclick=()=>{if(desk.matches){const h=!R.classList.contains("side-hidden");R.classList.toggle("side-hidden",h);try{localStorage.setItem("ag-side",h?"1":"0")}catch(e){}sync()}else setMenu(!side.classList.contains("open"))};
 try{desk.addEventListener("change",sync)}catch(e){desk.addListener&&desk.addListener(sync)}
 sync()}
{const cur=$(".part a[aria-current]");if(cur&&side&&innerWidth>=1080){const r=cur.getBoundingClientRect();if(r.top>innerHeight*.7)side.scrollTop=r.top-innerHeight/2}}

/* ---------- reading depth ---------- */
{const q=$("#lvQuick"),f=$("#lvFull");
 const set=on=>{document.body.classList.toggle("quick",on);if(q){q.setAttribute("aria-pressed",on);f.setAttribute("aria-pressed",!on)}store.set("ag-depth",on?"quick":"full")};
 if(q){q.onclick=()=>set(true);f.onclick=()=>set(false);set(store.get("ag-depth")==="quick")}}

/* ---------- tables: label cells for phone layout ---------- */
$$(".tbl-wrap").forEach(w=>{const t=$("table",w);if(!t)return;const hr=t.tHead&&t.tHead.rows[0];if(!hr)return;
  let cols=0;[...hr.cells].forEach(c=>cols+=c.colSpan);
  if(cols>4||w.classList.contains("noscroll-off"))return;
  w.classList.add("stack");
  [...t.tBodies].forEach(b=>[...b.rows].forEach(r=>{let i=0;[...r.cells].forEach(c=>{let k=0,lab="";for(const h of hr.cells){if(i>=k&&i<k+h.colSpan){lab=h.textContent.trim();break}k+=h.colSpan}
    c.dataset.l=lab;if(!c.querySelector(":scope>span.cv")){const s=document.createElement("span");s.className="cv";while(c.firstChild)s.appendChild(c.firstChild);c.appendChild(s)}i+=c.colSpan})}))});

/* ---------- glossary tooltips ---------- */
const GL=window.MG_GLOSS||{};
const pop=document.createElement("div");pop.className="tip-pop";pop.setAttribute("role","tooltip");document.body.appendChild(pop);
let popFor=null,shownAt=0,shownY=0,touchAt=0;
const showTip=el=>{const g=GL[el.dataset.g];if(!g)return;if(popFor!==el)shownAt=Date.now();popFor=el;shownY=scrollY;
  pop.innerHTML=`<b>${ts(esc(g.t))}</b>${ts(esc(g.d))}${g.ex?`<span class="tx"><i>Example</i>${ts(esc(g.ex))}</span>`:""}${g.f?`<span class="tf">${g.f}</span>`:""}${g.u?` <a href="${esc(MG.base+g.u)}">${esc(T.more||"More")} →</a>`:""}`;pop.classList.add("on");
  const r=el.getBoundingClientRect(),w=pop.offsetWidth,h=pop.offsetHeight;
  let x=Math.min(Math.max(10,r.left+r.width/2-w/2),innerWidth-w-10),y=r.top-h-10;if(y<80)y=r.bottom+10;if(y+h>innerHeight-8)y=Math.max(8,innerHeight-h-8);
  pop.style.left=x+"px";pop.style.top=y+"px"};
const hideTip=()=>{pop.classList.remove("on");popFor=null};
$$("dfn[data-g]").forEach(d=>{d.tabIndex=0;d.addEventListener("mouseenter",()=>showTip(d));d.addEventListener("focus",()=>showTip(d));
  d.addEventListener("pointerdown",e=>{if(e.pointerType!=="mouse")touchAt=Date.now()});
  d.addEventListener("mouseleave",()=>{if(Date.now()-touchAt<1500)return;setTimeout(()=>{if(!pop.matches(":hover"))hideTip()},120)});d.addEventListener("blur",()=>setTimeout(()=>{if(!pop.contains(document.activeElement))hideTip()},120));
  d.addEventListener("click",e=>{e.stopPropagation();(popFor===d&&Date.now()-shownAt>450)?hideTip():showTip(d)})});
pop.addEventListener("mouseleave",hideTip);
document.addEventListener("click",e=>{if(popFor&&!pop.contains(e.target))hideTip()});
addEventListener("scroll",()=>{if(popFor&&Math.abs(scrollY-shownY)>60)hideTip()},{passive:true});

/* ---------- search ---------- */
{const q=$("#q"),res=$("#res"),IDX=window.MG_INDEX||[];let sel=-1;
 if(q){if(innerWidth<600)q.placeholder="Search";
  const norm=s=>s.toLowerCase().normalize("NFKD").replace(/[̀-ͯ]/g,"");
  const run=()=>{const v=norm(q.value.trim());sel=-1;if(!v){res.classList.remove("on");return}
    const words=v.split(/\s+/);
    const hits=IDX.map(e=>{const t=norm(e.t),d=norm(e.d||"");let s=0;for(const w of words){if(t===w)s+=10;else if(t.startsWith(w))s+=6;else if(t.includes(w))s+=4;else if(d.includes(w))s+=1;else return null}
      return [s+(e.k==="topic"?1:0),e]}).filter(Boolean).sort((a,b)=>b[0]-a[0]).slice(0,9);
    res.innerHTML=hits.length?hits.map(([,e])=>`<a href="${esc(MG.base+e.u)}"><span class="kind">${esc(T["k_"+e.k]||e.k)}</span><b>${esc(e.t)}</b>${e.d?`<small>${esc(e.d.slice(0,120))}</small>`:""}</a>`).join("")
      :`<div class="none"><small>${esc((T.noHits||"No match for “%s”.").replace("%s",q.value))}</small></div>`;
    res.classList.add("on")};
  q.addEventListener("input",run);q.addEventListener("focus",run);
  q.addEventListener("keydown",e=>{const a=$$("a",res);if(!a.length)return;
    if(e.key==="ArrowDown"||e.key==="ArrowUp"){e.preventDefault();sel=(sel+(e.key==="ArrowDown"?1:-1)+a.length)%a.length;a.forEach((x,i)=>x.classList.toggle("sel",i===sel));a[sel].scrollIntoView({block:"nearest"})}
    if(e.key==="Enter"){e.preventDefault();(a[sel]||a[0]).click()}});
  document.addEventListener("click",e=>{if(!e.target.closest(".search"))res.classList.remove("on")});
  addEventListener("keydown",e=>{if(e.key==="/"&&document.activeElement.tagName!=="INPUT"&&document.activeElement.tagName!=="TEXTAREA"){e.preventDefault();q.focus()}});
 }}
addEventListener("keydown",e=>{if(e.key==="Escape"){setMenu(false);hideTip();const r=$("#res");r&&r.classList.remove("on")}});

/* ---------- practice: show / hide all ---------- */
$$("[data-open-all]").forEach(b=>b.onclick=()=>$$(b.dataset.openAll==="1"?".q details":".q details").forEach(d=>d.open=b.dataset.openAll==="1"));

/* ---------- quizzes ---------- */
const mixOpts=x=>{if(x.o.some(o=>/\b(above|below|both|neither|all of|none of)\b/i.test(o)))return x;const ix=x.o.map((_,j)=>j);for(let k=ix.length-1;k>0;k--){const r=Math.floor(Math.random()*(k+1));[ix[k],ix[r]]=[ix[r],ix[k]]}return{...x,o:ix.map(j=>x.o[j]),a:ix.indexOf(x.a)}};
const quiz=(el,items)=>{items=items.map(mixOpts);let got=0,done=0;const sc=el.parentElement.querySelector(".score")||el.closest("section")?.querySelector(".score");
  el.innerHTML=items.map((x,i)=>`<div class="qz" data-i="${i}"><p>${x.q}</p><div class="opts">${x.o.map((o,j)=>`<button type="button" data-j="${j}"><span class="l">${"ABCDE"[j]}</span><span>${o}</span></button>`).join("")}</div><div class="fb" aria-live="polite"></div></div>`).join("");
  el.addEventListener("click",e=>{const b=e.target.closest(".opts button");if(!b)return;const qd=b.closest(".qz"),x=items[+qd.dataset.i];if(qd.dataset.done)return;
    qd.dataset.done=1;done++;const ok=+b.dataset.j===x.a;if(ok)got++;
    $$(".opts button",qd).forEach(o=>{if(+o.dataset.j===x.a)o.classList.add("right")});if(!ok)b.classList.add("wrong");
    const fb=$(".fb",qd);fb.innerHTML=`<b class="${ok?"ok":"no"}">${ok?(T.right||"Correct."):(T.wrong||"Not quite.")}</b> ${x.w}${x.from?` <a href="${esc(x.from)}">${esc(x.fromT)}</a>`:""}`;fb.classList.add("on");
    if(sc)sc.textContent=`${got} / ${items.length}`})};
$$(".quiz[data-quiz]").forEach(el=>{try{quiz(el,JSON.parse(el.dataset.quiz))}catch(e){el.textContent="Quiz failed to load."}});

/* ---------- hero ghost: shrink until it touches no text ---------- */
{const g=$(".hero .ghost");if(g){const hero=g.parentElement;
 const fit=()=>{g.style.fontSize="";g.style.display="";if(getComputedStyle(g).display==="none")return;
  const texts=[...hero.querySelectorAll(".crumb>*,h1,.lede,.meta>*,.layers")].flatMap(e=>{const r=document.createRange();r.selectNodeContents(e);return[...r.getClientRects(),e.getBoundingClientRect()].filter(x=>x.width)});
  let fs=parseFloat(getComputedStyle(g).fontSize);
  const hit=()=>{const b=g.getBoundingClientRect();return texts.some(t=>t.left<b.right+12&&b.left-12<t.right&&t.top<b.bottom+6&&b.top-6<t.bottom)};
  let n=0;while(hit()&&fs>40&&n<40){fs*=.9;g.style.fontSize=fs+"px";n++}
  if(hit())g.style.display="none"};
 fit();addEventListener("resize",fit);document.fonts&&document.fonts.ready.then(fit)}}

/* ---------- reveal, progress, toc ---------- */
{const els=$$(".reveal");
 if("IntersectionObserver" in window&&!reduce){const io=new IntersectionObserver(es=>es.forEach(en=>{if(en.isIntersecting){en.target.classList.add("in");io.unobserve(en.target)}}),{threshold:.04,rootMargin:"0px 0px -5% 0px"});els.forEach(s=>io.observe(s))}
 else els.forEach(s=>s.classList.add("in"));
 if(location.hash)els.forEach(s=>s.classList.add("in"));
 const prog=$("#prog"),links=$$("#toc a");
 const onScroll=()=>{const h=document.documentElement;if(prog)prog.style.width=(h.scrollTop/((h.scrollHeight-h.clientHeight)||1)*100)+"%";
   let cur="";for(const a of links){const s=document.getElementById(a.getAttribute("href").slice(1));if(s&&s.offsetParent!==null&&s.getBoundingClientRect().top<170)cur=a.getAttribute("href")}
   links.forEach(a=>a.classList.toggle("on",a.getAttribute("href")===cur))};
 addEventListener("scroll",onScroll,{passive:true});onScroll();}

/* =====================================================================
   WIDGETS — each reads its own data-* and builds inside its element
   ===================================================================== */
const W={};
const stepper=(id,val,min=0,max=999,label="")=>`<div class="num-in"><label for="${id}">${label}</label><div class="stepper"><button type="button" data-st="-1" aria-label="minus">−</button><input id="${id}" type="number" inputmode="numeric" min="${min}" max="${max}" value="${val}"><button type="button" data-st="1" aria-label="plus">+</button></div></div>`;
const wireSteppers=(el,cb)=>{$$(".stepper",el).forEach(s=>{const i=$("input",s);$$("button",s).forEach(b=>b.onclick=()=>{const v=Math.min(+i.max,Math.max(+i.min,(+i.value||0)+ +b.dataset.st));i.value=v;cb()});i.addEventListener("input",cb)})};
const num=(el,id)=>{const v=+$("#"+id,el).value;return isFinite(v)?v:0};
const r3=v=>Math.round(v*1000)/1000;
function gcd(a,b){a=Math.abs(a);b=Math.abs(b);while(b){[a,b]=[b,a%b]}return a||1}
const frac=(n,d)=>{if(!d)return "undefined";const g=gcd(n,d);n/=g;d/=g;return d===1?String(n):`${n}/${d} ≈ ${r3(n/d)}`};

/* --- flashcards --- */
W["flashcards"]=el=>{
 const D=window.MG_CARDS||[];const cats=[...new Set(D.map(c=>c[0]))];
 let known=new Set(JSON.parse(store.get("ag-known")||"[]")),pool=[],i=0,only=false,cat="all";
 el.innerHTML=`<div class="fc-ctrl"><div class="toolbar" style="margin:0"><select class="sel" aria-label="Topic"><option value="all">All topics</option>${cats.map(c=>`<option>${esc(c)}</option>`).join("")}</select><button class="chip" type="button" data-a="only" aria-pressed="false">Only cards to review</button></div><span class="mono" data-o="cnt"></span></div>
  <div class="fc"><div class="fc-card" tabindex="0" role="button" aria-label="Flip card"><div class="fc-face"><span class="mono" data-o="cat"></span><div class="fq" data-o="q"></div><span class="mono">tap to flip</span></div><div class="fc-face back"><span class="mono" data-o="cat2"></span><div class="fa" data-o="a"></div><div class="fnote" data-o="n"></div></div></div></div>
  <div class="fc-ctrl"><div class="toolbar" style="margin:0"><button class="chip" type="button" data-a="prev">← Previous</button><button class="chip" type="button" data-a="next">Next →</button><button class="chip" type="button" data-a="shuf">Shuffle</button></div><div class="toolbar" style="margin:0"><button class="chip" type="button" data-a="again">Review again</button><button class="chip red" type="button" data-a="ok">I know it</button></div></div>
  <div class="meter" style="margin-top:14px"><i></i></div>`;
 const o=k=>$(`[data-o="${k}"]`,el),card=$(".fc-card",el);
 const build=()=>{pool=D.map((c,k)=>k).filter(k=>(cat==="all"||D[k][0]===cat)&&(!only||!known.has(k)));i=Math.min(i,Math.max(0,pool.length-1));show()};
 const show=()=>{card.classList.remove("flip");const k=pool[i];
  $(".meter i",el).style.width=(D.length?known.size/D.length*100:0)+"%";
  if(k===undefined){o("q").textContent="All done here.";o("cat").textContent="";o("a").textContent="";o("n").textContent="";o("cnt").textContent=`${known.size} of ${D.length} known`;return}
  const c=D[k];o("cat").textContent=c[0];o("cat2").textContent=c[0]+(known.has(k)?" · known":"");o("q").innerHTML=ts(esc(c[1]));o("a").innerHTML=ts(esc(c[2]));o("n").textContent=c[3]||"";
  o("cnt").textContent=`${i+1} / ${pool.length} · ${known.size} of ${D.length} known`};
 card.onclick=()=>card.classList.toggle("flip");card.onkeydown=e=>{if(e.key===" "||e.key==="Enter"){e.preventDefault();card.classList.toggle("flip")}};
 const save=()=>store.set("ag-known",JSON.stringify([...known]));
 $(".sel",el).onchange=e=>{cat=e.target.value;i=0;build()};
 $$("[data-a]",el).forEach(b=>b.onclick=()=>{const a=b.dataset.a,k=pool[i];
  if(a==="only"){only=!only;b.setAttribute("aria-pressed",only);i=0;build();return}
  if(a==="prev")i=(i-1+pool.length)%Math.max(1,pool.length);
  if(a==="next")i=(i+1)%Math.max(1,pool.length);
  if(a==="shuf"){for(let x=pool.length-1;x>0;x--){const y=Math.floor(Math.random()*(x+1));[pool[x],pool[y]]=[pool[y],pool[x]]}i=0}
  if(a==="ok"&&k!==undefined){known.add(k);save();if(only){build();return}i=(i+1)%pool.length}
  if(a==="again"&&k!==undefined){known.delete(k);save();i=(i+1)%pool.length}
  show()});
 addEventListener("keydown",e=>{if(!el.isConnected||/INPUT|TEXTAREA|SELECT/.test(document.activeElement.tagName))return;if(e.key==="ArrowRight"){$('[data-a="next"]',el).click()}if(e.key==="ArrowLeft"){$('[data-a="prev"]',el).click()}});
 build();
};

/* --- test me: random mixed quiz --- */
W["testme"]=el=>{
 const ALL=window.MG_QUIZ||[];const parts=[...new Set(ALL.map(q=>q.p))];
 el.innerHTML=`<div class="lab-head"><span class="mono">${ALL.length} questions in the bank</span><div class="toolbar" style="margin:0"><select class="sel" aria-label="Part"><option value="all">All parts</option>${parts.map(p=>`<option>${esc(p)}</option>`).join("")}</select><button class="chip red" type="button">New set of 10</button></div></div><div class="lab-pad"><div class="sh" style="margin:0"><span class="score"></span></div><div class="quiz"></div></div>`;
 const go=()=>{const p=$(".sel",el).value;const pool=ALL.filter(q=>p==="all"||q.p===p).slice();for(let x=pool.length-1;x>0;x--){const y=Math.floor(Math.random()*(x+1));[pool[x],pool[y]]=[pool[y],pool[x]]}
  const set=pool.slice(0,10).map(q=>({...q,from:MG.base+q.u,fromT:"→ "+q.tt}));const qe=$(".quiz",el);const fresh=qe.cloneNode(false);qe.replaceWith(fresh);$(".score",el).textContent="";quiz(fresh,set)};
 $(".chip",el).onclick=go;$(".sel",el).onchange=go;go();
};

/* apply ts() to text that labs and widgets write after load */
{const RX=new RegExp(`[${TS_SUP}${TS_SUB}ḠĒ\u0304]`),SKIPT=/^(SCRIPT|STYLE|TEXTAREA|OPTION|SELECT|INPUT|TITLE)$/;
 const fix=root=>{if(!root||!root.isConnected)return;const w=document.createTreeWalker(root,NodeFilter.SHOW_TEXT,{acceptNode:n=>{if(!RX.test(n.nodeValue))return 2;for(let p=n.parentNode;p&&p!==document;p=p.parentNode){if(p.namespaceURI&&p.namespaceURI!=="http://www.w3.org/1999/xhtml")return 2;if(SKIPT.test(p.nodeName))return 2}return 1}});
  const list=[];while(w.nextNode())list.push(w.currentNode);
  list.forEach(n=>{const t=document.createElement("template");t.innerHTML=ts(esc(n.nodeValue));n.replaceWith(t.content)})};
 const run=()=>{fix(document.body);new MutationObserver(ms=>{for(const m of ms){if(m.type==="characterData")fix(m.target.parentNode||document.body);else m.addedNodes.forEach(n=>{if(n.nodeType===3)fix(n.parentNode);else if(n.nodeType===1)fix(n)})}}).observe(document.body,{childList:true,subtree:true,characterData:true})};
 document.readyState==="loading"?document.addEventListener("DOMContentLoaded",run):run()}

/* ---------- shared: graph drawing + step player ---------- */
/* G = {w,h,nodes:{id:{x,y,cls}},edges:[{u,v,lb,cls,lbcls}]}
   Opposite edges (u→v and v→u both drawn) are offset so both stay visible. */
const drawGraph=(G,aria)=>{
 const R=17,has=new Set(G.edges.map(e=>e.u+">"+e.v));
 let es="",ls="";
 for(const e of G.edges){const p=G.nodes[e.u],q=G.nodes[e.v];
  const dx=q.x-p.x,dy=q.y-p.y,L=Math.hypot(dx,dy),ux=dx/L,uy=dy/L,nx=-uy,ny=ux;
  const off=has.has(e.v+">"+e.u)?7:0;
  const x1=p.x+ux*R+nx*off,y1=p.y+uy*R+ny*off,x2=q.x-ux*(R+3)+nx*off,y2=q.y-uy*(R+3)+ny*off;
  es+=`<g class="ed ${e.cls||""}"><line x1="${x1.toFixed(1)}" y1="${y1.toFixed(1)}" x2="${x2.toFixed(1)}" y2="${y2.toFixed(1)}"/></g>`;
  if(e.lb!==undefined&&e.lb!==""){const side=off?1:(e.side||1),lx=(p.x+q.x)/2+nx*(off+13)*side,ly=(p.y+q.y)/2+ny*(off+13)*side;
   ls+=`<text class="lb ${e.lbcls||""}" x="${lx.toFixed(1)}" y="${ly.toFixed(1)}">${e.lb}</text>`}}
 let ns="";for(const [id,n] of Object.entries(G.nodes))ns+=`<g class="nd ${n.cls||""}"><circle cx="${n.x}" cy="${n.y}" r="${R}"/><text x="${n.x}" y="${n.y}">${n.lb||id}</text></g>`;
 return `<svg class="gsvg" viewBox="0 0 ${G.w} ${G.h}" role="img" aria-label="${esc(aria||"graph")}">${G.extra||""}${es}${ls}${ns}</svg>`};

/* player: frames = array of anything; show(i) renders frame i */
const player=(el,n,show,{speed=1100}={})=>{
 const bar=document.createElement("div");bar.className="player";
 bar.innerHTML=`<button class="chip" type="button" data-p="reset" aria-label="Reset">⟲</button><button class="chip" type="button" data-p="back">← Back</button><button class="chip red" type="button" data-p="play">▶ Play</button><button class="chip" type="button" data-p="step">Step →</button><input type="range" min="0" max="${n-1}" value="0" aria-label="Frame"><span class="mono"></span>`;
 el.appendChild(bar);
 let i=0,tm=null;const rg=$("input",bar),pl=$('[data-p="play"]',bar),lab=$(".mono",bar);
 const go=k=>{i=Math.max(0,Math.min(n-1,k));rg.value=i;lab.textContent=`${i+1} / ${n}`;show(i);if(i>=n-1)stop()};
 const stop=()=>{clearInterval(tm);tm=null;pl.textContent="▶ Play"};
 pl.onclick=()=>{if(tm){stop();return}if(i>=n-1)go(0);pl.textContent="❚❚ Pause";tm=setInterval(()=>go(i+1),reduce?1800:speed)};
 $('[data-p="step"]',bar).onclick=()=>{stop();go(i+1)};
 $('[data-p="back"]',bar).onclick=()=>{stop();go(i-1)};
 $('[data-p="reset"]',bar).onclick=()=>{stop();go(0)};
 rg.oninput=()=>{stop();go(+rg.value)};
 go(0);return{go}};

/* ---------- Part 1 tools ---------- */
const human=us=>{const s=us/1e6;if(s<1e-3)return (us).toFixed(us<10?1:0)+" µs";if(s<1)return (s*1e3).toFixed(s*1e3<10?1:0)+" ms";if(s<120)return s.toFixed(s<10?1:0)+" s";if(s<7200)return (s/60).toFixed(0)+" min";if(s<172800)return (s/3600).toFixed(1)+" h";if(s<3.15e7*2)return (s/86400).toFixed(1)+" days";const y=s/3.15e7;return y<1e6?Math.round(y).toLocaleString("en")+" years":"≈ 10^"+Math.round(Math.log10(y))+" years"};
const big=v=>v<1e6?Math.round(v).toLocaleString("en"):v.toExponential(2).replace("e+"," × 10^");

/* growth of functions: slider over n = 2^e */
W["growth"]=el=>{
 /* work with log10 of each count so 2ⁿ never overflows */
 const L2=Math.log10(2),F=[["log n",e=>Math.log10(e)],["n",e=>e*L2],["n log n",e=>e*L2+Math.log10(e)],["n²",e=>2*e*L2],["n³",e=>3*e*L2],["2ⁿ",e=>2**e*L2]];
 const ops=l=>l<6?Math.round(10**l).toLocaleString("en"):`${(10**(l%1)).toFixed(2)} × 10<sup>${Math.floor(l)}</sup>`;
 const tm=l=>l<15?human(10**l):`≈ 10<sup>${Math.round(l-6-7.5)}</sup> years`;
 el.innerHTML=`<div class="lab-head"><span class="mono">Growth rates · 1 µs per operation</span><span class="mono" data-o="n"></span></div>
  <div class="lab-pad"><label class="gr-sl"><span class="mono">n = 2<sup>e</sup></span><input type="range" min="1" max="30" value="20" aria-label="Exponent e"></label>
  <div class="gr-rows"></div><p class="mono" style="margin:10px 0 0">Bars use a log scale up to 10<sup>30</sup> operations.</p>
  <div class="tip" style="margin-bottom:0"><p data-o="cmp"></p></div></div>`;
 const rg=$("input",el),rows=$(".gr-rows",el);
 const draw=()=>{const e=+rg.value,n=2**e;$('[data-o="n"]',el).innerHTML=`n = 2<sup>${e}</sup> = ${n.toLocaleString("en")}`;
  rows.innerHTML=F.map(([l,f])=>{const v=f(e),w=Math.max(1.5,Math.min(100,v/30*100));return `<div class="gr-row"><b>${l}</b><div class="gr-bar${v>30?" over":""}"><i style="width:${w}%"></i></div><span class="mono">${ops(v)} ops</span><span class="mono t">${tm(v)}</span></div>`}).join("");
  $('[data-o="cmp"]',el).innerHTML=`Sorting n = ${n.toLocaleString("en")} items: <b>bottom-up merge sort</b> (about n log n comparisons) takes <b>${human(n*e)}</b>, while <b>selection sort</b> (n(n − 1)/2 comparisons) takes <b>${human(n*(n-1)/2)}</b>.`};
 rg.oninput=draw;draw()};

/* Master theorem with log factors: T(n) = a T(n/b) + Θ(n^k log^p n) */
W["master"]=el=>{
 el.innerHTML=`<div class="lab-head"><span class="mono">Master theorem calculator</span><span class="mono">T(n) = a·T(n/b) + Θ(n<sup>k</sup> log<sup>p</sup> n)</span></div>
  <div class="lab-pad"><div class="toolbar" style="margin-top:0">${[["Merge sort",2,2,1,0],["Binary search",1,2,0,0],["4T(n/2) + n",4,2,1,0],["2T(n/2) + n²",2,2,2,0],["2T(n/2) + n/log n",2,2,1,-1],["3T(n/2) + n",3,2,1,0]].map(x=>`<button class="chip" type="button" data-x='${JSON.stringify(x.slice(1))}'>${x[0]}</button>`).join("")}</div>
  <div class="ms-in">${stepper("ma",2,1,64,"a")}${stepper("mb",2,2,16,"b")}${stepper("mk",1,0,6,"k")}${stepper("mp",0,-3,4,"p")}</div>
  <div class="ms-out"></div></div>`;
 const fmt=(base,e)=>e===0?"1":e===1?base:`${base}<sup>${e}</sup>`;
 const lg=p=>p===0?"":p===1?" log n":` log<sup>${p}</sup> n`;
 const calc=()=>{const a=num(el,"ma"),b=num(el,"mb"),k=num(el,"mk"),p=num(el,"mp"),c=Math.log(a)/Math.log(b);
  const cs=Math.abs(c-Math.round(c))<1e-9?String(Math.round(c)):`log<sub>${b}</sub>${a} ≈ ${c.toFixed(3)}`;
  const cn=Math.abs(c-Math.round(c))<1e-9?fmt("n",Math.round(c)):`n<sup>${c.toFixed(3)}</sup>`;
  let cas,res,why;
  if(c>k+1e-9){cas="Case 1";res=`Θ(${cn})`;why=`log<sub>b</sub> a = ${cs} > k = ${k}: the recursion dominates.`}
  else if(Math.abs(c-k)<1e-9){cas="Case 2";why=`log<sub>b</sub> a = ${cs} = k: the parts are balanced, so look at p = ${p}.`;
   res=p>-1?`Θ(${fmt("n",k)}${lg(p+1)})`:p===-1?`Θ(${fmt("n",k)} log log n)`:`Θ(${fmt("n",k)})`;cas+=p>-1?" (p > −1)":p===-1?" (p = −1)":" (p < −1)"}
  else{cas="Case 3";why=`log<sub>b</sub> a = ${cs} < k = ${k}: the top-level work dominates.`;res=p>=0?`Θ(${fmt("n",k)}${lg(p)})`:`Θ(${fmt("n",k)})`;cas+=p>=0?" (p ≥ 0)":" (p < 0)"}
  const f=`${k===0&&p===0?"1":fmt("n",k)}${p===0?"":p>0?lg(p):` / log${p===-1?"":`<sup>${-p}</sup>`} n`}`;
  $(".ms-out",el).innerHTML=`<div class="ms-eq">T(n) = ${a===1?"":a}T(n/${b}) + ${f}</div><div class="ms-res"><span class="mono">${cas}</span><b>T(n) = ${res.replace(/<sup>1<\/sup>/g,"")}</b></div><p>${why}</p>`};
 wireSteppers(el,calc);
 $$("[data-x]",el).forEach(bt=>bt.onclick=()=>{const [a,b,k,p]=JSON.parse(bt.dataset.x);$("#ma",el).value=a;$("#mb",el).value=b;$("#mk",el).value=k;$("#mp",el).value=p;calc()});
 calc()};

/* ---------- home: the array that keeps sorting itself (insertion sort) ---------- */
{const box=$(".instrument[data-sort]");if(box){
 const bars=$$(".bars rect",box),ptr=$(".ptr",box),X0=+box.dataset.x0,CW=+box.dataset.cw;
 let ord=bars.map((b,i)=>i);const val=bars.map(b=>+b.dataset.v);
 const place=()=>ord.forEach((b,pos)=>bars[b].style.transform=`translateX(${X0+pos*CW}px)`);
 const mark=(pos,c)=>{bars.forEach(b=>b.classList.remove("cmp"));if(pos>=0)bars[ord[pos]].classList.add(c);ptr.style.transform=`translateX(${X0+Math.max(0,pos)*CW}px)`};
 place();
 if(!reduce){
  const steps=[];const run=()=>{steps.length=0;const a=ord.slice();
   for(let i=1;i<a.length;i++){let j=i;steps.push(["cmp",j]);while(j>0&&val[a[j-1]]>val[a[j]]){[a[j-1],a[j]]=[a[j],a[j-1]];steps.push(["swap",j]);j--;steps.push(["cmp",j])}}
   steps.push(["done"])};
  const shuffle=()=>{for(let x=ord.length-1;x>0;x--){const y=Math.floor(Math.random()*(x+1));[ord[x],ord[y]]=[ord[y],ord[x]]}bars.forEach(b=>b.classList.remove("done"));place();run()};
  let k=0,wait=0;run();
  setInterval(()=>{if(document.hidden)return;if(wait>0){wait--;return}const s=steps[k++];
   if(!s){k=0;shuffle();return}
   if(s[0]==="cmp")mark(s[1],"cmp");
   if(s[0]==="swap"){const j=s[1];[ord[j-1],ord[j]]=[ord[j],ord[j-1]];place();mark(j-1,"cmp")}
   if(s[0]==="done"){mark(-1);bars.forEach(b=>b.classList.add("done"));wait=6}},420);
 }else{ord.sort((a,b)=>val[a]-val[b]);place();mark(-1)}
}}

/* ---------- network flow helpers ---------- */
/* net = {w,h,s,t,nodes:{id:{x,y}},edges:[[u,v,c,f]]} */
const FLOW={
 nodes(net,extra={}){const o={};for(const [k,p] of Object.entries(net.nodes))o[k]={x:p.x,y:p.y,cls:(k===net.s?"src":k===net.t?"snk":"")+" "+(extra[k]||"")};return o},
 value(net,f){let v=0;net.edges.forEach((e,i)=>{if(e[0]===net.s)v+=f[i];if(e[1]===net.s)v-=f[i]});return v},
 /* residual edges: forward room (c−f) and undo (f on the reverse) */
 residual(net,f){const m=new Map();
  net.edges.forEach((e,i)=>{const [u,v,c]=e;
   if(c-f[i]>0){const k=u+">"+v,o=m.get(k)||{u,v,r:0,undo:false};o.r+=c-f[i];m.set(k,o)}
   if(f[i]>0){const k=v+">"+u,o=m.get(k)||{u:v,v:u,r:0,undo:true};o.r+=f[i];m.set(k,o)}});
  return [...m.values()]},
 bfs(net,res){const adj={};res.forEach(e=>(adj[e.u]=adj[e.u]||[]).push(e));
  const prev={[net.s]:null},Q=[net.s];
  while(Q.length){const x=Q.shift();for(const e of adj[x]||[])if(!(e.v in prev)){prev[e.v]=e;Q.push(e.v)}}
  const seen=new Set(Object.keys(prev));
  if(!(net.t in prev))return{path:null,seen};
  const path=[];let x=net.t;while(prev[x]){path.unshift(prev[x]);x=prev[x].u}
  return{path,seen}},
 push(net,f,path,b){const g=f.slice(),ix=(u,v)=>net.edges.findIndex(e=>e[0]===u&&e[1]===v);
  for(const p of path){if(!p.undo)g[ix(p.u,p.v)]+=b;else g[ix(p.v,p.u)]-=b}
  return g}
};

/* Residual graph lab: G with a flow → R → augmenting path → push → new R → min cut */
W["residual"]=el=>{
 const net=JSON.parse(el.dataset.net);const f0=net.edges.map(e=>e[3]);
 const gView=(f,hl=new Set())=>({w:net.w,h:net.h,nodes:FLOW.nodes(net),edges:net.edges.map((e,i)=>({u:e[0],v:e[1],lb:`${f[i]}/${e[2]}`,cls:(f[i]===e[2]?"full ":"")+(hl.has(e[0]+">"+e[1])||hl.has(e[1]+">"+e[0])?"on":""),lbcls:hl.has(e[0]+">"+e[1])||hl.has(e[1]+">"+e[0])?"on":""}))});
 const rView=(res,{onlyFwd=false,path=null,seen=null,dim=false}={})=>{const on=new Set((path||[]).map(p=>p.u+">"+p.v));const ex={};if(seen)seen.forEach(k=>ex[k]="inS");
  return{w:net.w,h:net.h,nodes:FLOW.nodes(net,ex),edges:res.filter(e=>!onlyFwd||!e.undo).map(e=>({u:e.u,v:e.v,lb:e.r,cls:(e.undo?"undo ":"")+(on.has(e.u+">"+e.v)?"on":(path||dim)?"dim":""),lbcls:on.has(e.u+">"+e.v)?"on":e.undo?"undo":""}))}};
 const fr=[];let f=f0,round=0;
 fr.push({g:gView(f),t:"THE FLOW ON G",s:`Each edge shows <b>flow / capacity</b>. Thick edges are <b>saturated</b> (flow = capacity), so they have no room left. Right now <b>|f| = ${FLOW.value(net,f)}</b>.`,c:{"|f|":FLOW.value(net,f)}});
 for(let k=0;k<6;k++){const res=FLOW.residual(net,f),{path,seen}=FLOW.bfs(net,res);
  fr.push({g:rView(res,{onlyFwd:true}),t:"BUILD R · ROOM LEFT",s:`For every edge u → v with room left, draw u → v with <b>r = c − f</b>. Saturated edges get no forward edge.`,c:{"|f|":FLOW.value(net,f),"edges in R":res.filter(e=>!e.undo).length}});
  fr.push({g:rView(res),t:"BUILD R · UNDO EDGES",s:`For every edge that carries flow, add an <b>undo edge</b> v → u with capacity f (dashed). Sending flow along it cancels flow already sent. R has ${res.length} edges, at most 2·|E| = ${2*net.edges.length}.`,c:{"|f|":FLOW.value(net,f),"edges in R":res.length}});
  if(!path){fr.push({g:rView(res,{seen,dim:true}),t:"NO AUGMENTING PATH",s:`No path from s to t is left in R, so <b>f is a max flow</b>. The vertices still reachable from s (ringed) form S. Every edge from S to T is saturated, so <b>c(S, T) = |f| = ${FLOW.value(net,f)}</b>: a minimum cut.`,c:{"|f|":FLOW.value(net,f),"|S|":seen.size}});break}
  const b=Math.min(...path.map(p=>p.r));
  fr.push({g:rView(res,{path}),t:"AUGMENTING PATH",s:`Breadth-first search finds <b>p = ${[path[0].u,...path.map(p=>p.v)].join(", ")}</b>. Its residual capacities are ${path.map(p=>p.r).join(", ")}, so <b>B-cap(p) = ${b}</b> and <b>|p| = ${path.length}</b>.${path.some(p=>p.undo)?" The dashed step is an undo edge: it cancels flow that was sent the other way.":""}`,c:{"|f|":FLOW.value(net,f),"B-cap(p)":b,"|p|":path.length}});
  const hl=new Set(path.map(p=>p.u+">"+p.v));f=FLOW.push(net,f,path,b);round++;
  fr.push({g:gView(f,hl),t:"PUSH ALONG p",s:`Add ${b} on every forward step and subtract ${b} where p used an undo edge. By Lemma 1, the new flow is <b>|f| = ${FLOW.value(net,f)-b} + ${b} = ${FLOW.value(net,f)}</b>.`,c:{"|f|":FLOW.value(net,f)}});}
 el.innerHTML=`<div class="lab-head"><span class="mono">Residual graph · step by step</span><span class="elegend"><span><i></i>room left</span><span><i class="full"></i>saturated</span><span><i class="undo"></i>undo edge</span><span><i class="on"></i>path</span></span></div><div class="lab-fig"></div><div class="counters"></div><div class="say" aria-live="polite"></div>`;
 const fig=$(".lab-fig",el),say=$(".say",el),cn=$(".counters",el);
 player(el,fr.length,i=>{const x=fr[i];fig.innerHTML=drawGraph(x.g,x.t);say.innerHTML=`<span class="mono">${x.t}</span>${x.s}`;cn.innerHTML=Object.entries(x.c).map(([k,v])=>`<div><b>${v}</b>${k}</div>`).join("")},{speed:2200});
};

/* static figure: data-mode="g" (flow/capacity) or "r" (residual), optional data-path="s,a,b" */
W["flowfig"]=el=>{const net=JSON.parse(el.dataset.net),f=net.edges.map(e=>e[3]),path=(el.dataset.path||"").split(",").filter(Boolean);
 const on=new Set(path.slice(1).map((v,i)=>path[i]+">"+v));let G;
 if(el.dataset.mode==="r")G={w:net.w,h:net.h,nodes:FLOW.nodes(net),edges:FLOW.residual(net,f).map(e=>({u:e.u,v:e.v,lb:e.r,cls:(e.undo?"undo ":"")+(on.has(e.u+">"+e.v)?"on":""),lbcls:on.has(e.u+">"+e.v)?"on":e.undo?"undo":""}))};
 else G={w:net.w,h:net.h,nodes:FLOW.nodes(net),edges:net.edges.map((e,i)=>({u:e[0],v:e[1],lb:`${f[i]}/${e[2]}`,cls:f[i]===e[2]?"full":""}))};
 el.innerHTML=drawGraph(G,el.dataset.aria||"")+(el.dataset.mode==="r"?'<div class="elegend"><span><i></i>room left c − f</span><span><i class="undo"></i>undo edge</span>'+(path.length?'<span><i class="on"></i>augmenting path</span>':'')+'</div>':'<div class="elegend"><span><i></i>flow / capacity</span><span><i class="full"></i>saturated</span></div>')};

{
/* ---------- sorting and searching visualizers (ported from the original ICS 553 site) ---------- */

/* ---------- helpers ---------- */
const rnd=(lo,hi)=>lo+Math.floor(Math.random()*(hi-lo+1));
const randArr=(n,lo,hi)=>{const s=new Set();while(s.size<n)s.add(rnd(lo,hi));return [...s];};
const asc=a=>a.slice().sort((x,y)=>x-y);
const desc=a=>a.slice().sort((x,y)=>y-x);
const range=(a,b)=>{const r=[];for(let i=a;i<=b;i++)r.push(i);return r;};
function P(...args){const p={};for(let i=0;i<args.length;i+=2){const ix=args[i],lb=args[i+1];if(ix==null||ix<0)continue;p[ix]=p[ix]?p[ix]+','+lb:lb;}return p;}
/* Like P, but keeps pointers that have moved off either end of the array, so a
   crossed low/high pair stays visible instead of silently disappearing. */
function PE(n,...args){
  const ptr={},edge={};
  for(let i=0;i<args.length;i+=2){
    const ix=args[i],lb=args[i+1];if(ix==null)continue;
    const side=ix<0?'left':ix>=n?'right':null;
    if(side)edge[side]=edge[side]?edge[side]+','+lb:lb;
    else ptr[ix]=ptr[ix]?ptr[ix]+','+lb:lb;
  }
  return {ptr,edge};
}
const allMark=(n,c)=>{const m={};for(let i=0;i<n;i++)m[i]=c;return m;};

/* ---------- frame generators (each returns an array of frames) ---------- */
function genLinear({arr:a,x}){
  const n=a.length,F=[];let cmp=0;
  const push=o=>F.push({arr:a.slice(),marks:{},ptr:{},vars:{},line:[],note:'',...o,stats:{comparisons:cmp}});
  push({line:[1],ptr:P(0,'j'),vars:{x,j:1,n},note:`j ← 1. Looking for x = ${x}.`});
  let j=0,matched=false;
  while(true){
    if(j<n-1){
      cmp++;matched=a[j]===x;
      push({line:[2],ptr:P(j,'j'),marks:{[j]:matched?'found':'cmp'},vars:{x,j:j+1,n},
        note:`j < n holds and x ${matched?'=':'≠'} A[${j+1}] = ${a[j]}. ${matched?'x found, the loop stops.':'Keep going.'}`});
      if(matched)break;
      j++;
      push({line:[3],ptr:P(j,'j'),vars:{x,j:j+1,n},note:`j ← j + 1 = ${j+1}`});
    }else{
      push({line:[2],ptr:P(j,'j'),vars:{x,j:j+1,n},note:`j = n, so the loop condition fails. The last element still needs a check in line 5.`});
      break;
    }
  }
  if(!matched)cmp++;
  const hit=a[j]===x;
  push({line:[5],ptr:P(j,'j'),marks:hit?{[j]:'found'}:allMark(n,'dim'),vars:{x,j:j+1,n},
    note:hit?`x = A[${j+1}], so return ${j+1}.`:`x ≠ A[${j+1}] and nothing is left. Return 0 (not found).`});
  return F;
}

function genBinary({arr:a,x}){
  const n=a.length,F=[];let low=0,high=n-1,j=-1,cmp=0;const visited=[];
  const dim=()=>{const m={};for(let i=0;i<n;i++)if(i<low||i>high)m[i]='dim';return m;};
  const push=o=>F.push({arr:a.slice(),marks:{},ptr:{},vars:{},line:[],note:'',visited:visited.slice(),cur:null,...o,stats:{comparisons:cmp}});
  const V=()=>({x,low:low+1,high:high+1,j:j+1});
  const PB=(...a)=>PE(n,...a);
  push({line:[1],...PB(low,'low',high,'high'),vars:V(),note:`low ← 1, high ← n = ${n}, j ← 0. Searching for x = ${x}.`});
  while(low<=high&&j===-1){
    const mid=(low+high)>>1;visited.push(mid);
    push({line:[2,3],marks:{...dim(),[mid]:'cmp'},...PB(low,'low',mid,'mid',high,'high'),cur:mid,vars:{...V(),mid:mid+1},
      note:`mid ← ⌊(${low+1} + ${high+1}) / 2⌋ = ${mid+1}. A[${mid+1}] = ${a[mid]}.`});
    cmp++;
    if(a[mid]===x){
      j=mid;
      push({line:[4],marks:{...dim(),[mid]:'found'},ptr:P(mid,'mid'),cur:mid,vars:{...V(),mid:mid+1},note:`x = A[${mid+1}], so j ← ${mid+1}. Found.`});
    }else if(x<a[mid]){
      high=mid-1;
      push({line:[5],marks:{...dim(),[mid]:'cmp'},...PB(low,'low',high,'high'),cur:mid,vars:V(),
        note:`x = ${x} < A[${mid+1}] = ${a[mid]}. Discard the right half: high ← mid − 1 = ${high+1}.`});
    }else{
      low=mid+1;
      push({line:[6],marks:{...dim(),[mid]:'cmp'},...PB(low,'low',high,'high'),cur:mid,vars:V(),
        note:`x = ${x} > A[${mid+1}] = ${a[mid]}. Discard the left half: low ← mid + 1 = ${low+1}.`});
    }
  }
  const ok=j!==-1;
  push({line:[7,8],marks:ok?{[j]:'found'}:allMark(n,'dim'),cur:ok?j:null,vars:V(),
    ...(ok?PB(j,'j'):PB(high,'high',low,'low')),
    note:ok?`Loop ends. return j = ${j+1}.`:`low = ${low+1} and high = ${high+1}, so low > high: the range is empty and x is not in A. return 0.`});
  return F;
}

function genMerge({arr:a,q}){
  const n=a.length,F=[];let s=0,t=q,k=0,cmp=0,asg=0;const B=Array(n).fill(null);
  const base=()=>{const m={};for(let i=0;i<n;i++){m[i]=i<q?(i<s?'dim':'runL'):(i<t?'dim':'runR');}return m;};
  const pst=()=>P(s<q?s:-1,'s',t<n?t:-1,'t');
  const push=o=>F.push({arr:a.slice(),aux:B.slice(),marks:base(),ptr:{},auxMarks:{},auxPtr:{},vars:{},line:[],note:'',...o,stats:{comparisons:cmp,assignments:asg}});
  push({line:[1,2],ptr:pst(),auxPtr:P(k,'k'),vars:{p:1,q,r:n},note:`Two sorted runs: A[1..${q}] and A[${q+1}..${n}]. s ← p, t ← q + 1, k ← p. B is the auxiliary array.`});
  while(s<q&&t<n){
    cmp++;
    const left=a[s]<=a[t];
    push({line:[3,4],marks:{...base(),[s]:'cmp',[t]:'cmp'},ptr:pst(),auxPtr:P(k,'k'),vars:{s:s+1,t:t+1,k:k+1},
      note:`Compare A[s] = ${a[s]} with A[t] = ${a[t]}: ${left?'A[s] ≤ A[t]':'A[s] > A[t]'}, so the smaller one, ${left?a[s]:a[t]}, goes next.`});
    let took,ln;
    if(left){B[k]=a[s];took=a[s];s++;ln=[5,6,11];}else{B[k]=a[t];took=a[t];t++;ln=[8,9,11];}
    asg++;k++;
    push({line:ln,ptr:pst(),auxMarks:{[k-1]:'swap'},auxPtr:P(k,'k'),vars:{s:s+1,t:t+1,k:k+1},note:`B[${k}] ← ${took}. Advance ${left?'s':'t'} and k.`});
  }
  while(t<n){
    B[k]=a[t];asg++;k++;t++;
    push({line:[13],ptr:pst(),auxMarks:{[k-1]:'swap'},auxPtr:P(k,'k'),vars:{s:s+1,t:t+1,k:k+1},note:`The left run is used up (s = q + 1), so copy the rest of the right run into B.`});
  }
  while(s<q){
    B[k]=a[s];asg++;k++;s++;
    push({line:[14],ptr:pst(),auxMarks:{[k-1]:'swap'},auxPtr:P(k,'k'),vars:{s:s+1,t:t+1,k:k+1},note:`The right run is used up, so copy the rest of the left run into B.`});
  }
  asg+=n;
  push({line:[16],arr:B.slice(),marks:allMark(n,'sorted'),note:`A[p..r] ← B[p..r] costs n more assignments. Total assignments = 2n = ${2*n}. Comparisons = ${cmp}, which is between min(n₁, n₂) = ${Math.min(q,n-q)} and n − 1 = ${n-1}.`});
  return F;
}

function mergeSim(a,p,q,r){
  let s=p,t=q+1,c=0;const B=[];
  while(s<=q&&t<=r){c++;if(a[s]<=a[t])B.push(a[s++]);else B.push(a[t++]);}
  while(s<=q)B.push(a[s++]);
  while(t<=r)B.push(a[t++]);
  for(let k=0;k<B.length;k++)a[p+k]=B[k];
  return c;
}
function genBottomUp({arr}){
  const a=arr.slice(),n=a.length,F=[];let cmp=0,asg=0;
  const push=o=>F.push({arr:a.slice(),marks:{},ptr:{},vars:{},line:[],note:'',...o,stats:{comparisons:cmp,assignments:asg}});
  push({line:[1],vars:{t:1,n},note:`t ← 1. Every single element is already a sorted run of size 1.`});
  let t=1;
  while(t<n){
    const s=t;t=2*s;let i=0;const done=[];
    const dm=()=>{const m={};done.forEach(([p,r])=>{for(let x=p;x<=r;x++)m[x]='sorted';});return m;};
    const shade={};for(let x=0;x<n;x++)shade[x]=Math.floor(x/s)%2===0?'runL':'runR';
    push({line:[2,3],vars:{s,t,n},marks:shade,note:`New pass: s = ${s}, t = ${t}. Merge neighboring runs of size ${s} into runs of size ${t}.`});
    const doMerge=(p,q,r,ln)=>{
      const m1=dm();for(let x=p-1;x<=q-1;x++)m1[x]='runL';for(let x=q;x<=r-1;x++)m1[x]='runR';
      push({line:ln,vars:{s,t,p,q,r},marks:m1,note:`merge(A, ${p}, ${q}, ${r}): merge A[${p}..${q}] with A[${q+1}..${r}].`});
      cmp+=mergeSim(a,p-1,q-1,r-1);asg+=2*(r-p+1);done.push([p-1,r-1]);
      push({line:ln,vars:{s,t,p,q,r},marks:dm(),note:`A[${p}..${r}] is now one sorted run of ${r-p+1} elements.`});
    };
    while(i+t<=n){doMerge(i+1,i+s,i+t,[4,5,6]);i+=t;}
    if(i+s<n)doMerge(i+1,i+s,n,[8]);
  }
  push({line:[9],marks:allMark(n,'sorted'),vars:{t,n},note:`t = ${t} ≥ n, so a single run remains: the array is sorted. Comparisons ${cmp}, assignments ${asg}.`});
  return F;
}

function genSelection({arr}){
  const a=arr.slice(),n=a.length,F=[];let cmp=0,sw=0;
  const push=o=>F.push({arr:a.slice(),marks:{},ptr:{},vars:{},line:[],note:'',...o,stats:{comparisons:cmp,interchanges:sw}});
  push({line:[1],note:`Start. Each round finds the smallest unsorted element and puts it at the front of the unsorted part.`});
  for(let i=0;i<n-1;i++){
    let k=i;
    const pre=()=>{const m={};for(let x=0;x<i;x++)m[x]='sorted';return m;};
    push({line:[1,2],marks:{...pre(),[i]:'min'},ptr:P(i,'i,k'),vars:{i:i+1,k:k+1},note:`i = ${i+1}. Assume A[${i+1}] = ${a[i]} is the smallest so far (k ← i).`});
    for(let j=i+1;j<n;j++){
      cmp++;
      const less=a[j]<a[k];
      if(less)k=j;
      push({line:[3,4],marks:{...pre(),[j]:'cmp',[k]:'min'},ptr:P(i,'i',k,'k',j,'j'),vars:{i:i+1,j:j+1,k:k+1},
        note:less?`A[${j+1}] = ${a[j]} is smaller than the current minimum, so k ← ${j+1}.`:`A[${j+1}] = ${a[j]} is not smaller than A[${k+1}] = ${a[k]}. k stays.`});
    }
    if(k!==i){
      [a[i],a[k]]=[a[k],a[i]];sw++;
      push({line:[6],marks:{...pre(),[i]:'swap',[k]:'swap'},ptr:P(i,'i',k,'k'),vars:{i:i+1,k:k+1},note:`Interchange A[${i+1}] and A[${k+1}]. Position ${i+1} is now final.`});
    }else{
      push({line:[6],marks:{...pre(),[i]:'min'},ptr:P(i,'i,k'),vars:{i:i+1,k:k+1},note:`k = i: the element is already in place, so no interchange.`});
    }
  }
  push({line:[7],marks:allMark(n,'sorted'),note:`Done. Always exactly n(n−1)/2 = ${n*(n-1)/2} comparisons, whatever the input.`});
  return F;
}

function genInsertion({arr}){
  const a=arr.slice(),n=a.length,F=[];let cmp=0,mv=0;let view=a.slice();
  const push=o=>F.push({arr:view.slice(),marks:{},ptr:{},vars:{},line:[],note:'',...o,stats:{comparisons:cmp,shifts:mv}});
  push({line:[1],note:`Start. A[1] alone is a sorted part. Each round inserts the next element into it.`});
  for(let i=1;i<n;i++){
    const x=a[i];view[i]=null;let j=i-1;
    const pre=()=>{const m={};for(let q=0;q<=i;q++)m[q]='sorted';return m;};
    push({line:[1,2,3],marks:pre(),ptr:P(j,'j',i,'gap'),vars:{i:i+1,x,j:j+1},note:`i = ${i+1}. Lift x = A[${i+1}] = ${x} out of the array, leaving a gap.`});
    while(j>=0){
      cmp++;
      const gt=a[j]>x;
      push({line:[4],marks:{...pre(),[j]:'cmp'},ptr:P(j,'j',j+1,'gap'),vars:{i:i+1,x,j:j+1},
        note:`A[${j+1}] = ${a[j]} > x = ${x}? ${gt?'Yes, shift it one place right.':`No, stop. x belongs at position ${j+2}.`}`});
      if(!gt)break;
      a[j+1]=a[j];mv++;view[j+1]=a[j];view[j]=null;j--;
      push({line:[5,6],marks:{...pre(),[j+2]:'swap'},ptr:P(j,'j',j+1,'gap'),vars:{i:i+1,x,j:j+1},note:`A[${j+3}] ← A[${j+2}]. The gap moves left. j ← ${j+1}.`});
    }
    a[j+1]=x;view[j+1]=x;
    push({line:[8],marks:{...pre(),[j+1]:'key'},ptr:P(j+1,'x'),vars:{i:i+1,x,j:j+1},note:`${j<0?'j = 0: nothing left to compare. ':''}A[${j+2}] ← x = ${x}. The first ${i+1} elements are sorted.`});
  }
  push({line:[9],marks:allMark(n,'sorted'),note:`Done. Sorted input needs only n − 1 = ${n-1} comparisons; reversed input needs n(n−1)/2 = ${n*(n-1)/2}.`});
  return F;
}

function genBubble({arr}){
  const a=arr.slice(),n=a.length,F=[];let cmp=0,sw=0;
  const push=o=>F.push({arr:a.slice(),marks:{},ptr:{},vars:{},line:[],note:'',...o,stats:{comparisons:cmp,interchanges:sw}});
  let i=1,sorted=false;
  push({line:[1],vars:{i,sorted},note:`i ← 1, sorted ← false.`});
  while(i<=n-1&&!sorted){
    sorted=true;
    const pre=()=>{const m={};for(let x=0;x<i-1;x++)m[x]='sorted';return m;};
    push({line:[2,3],marks:pre(),vars:{i,sorted},note:`Pass ${i}. sorted ← true. Scan from right to left so the smallest value bubbles toward the front.`});
    for(let j=n-1;j>=i;j--){
      cmp++;
      const swap=a[j]<a[j-1];
      push({line:[4,5],marks:{...pre(),[j]:'cmp',[j-1]:'cmp'},ptr:P(j,'j'),vars:{i,sorted},note:`A[${j+1}] = ${a[j]} < A[${j}] = ${a[j-1]}? ${swap?'Yes, interchange them.':'No, leave them.'}`});
      if(swap){
        [a[j],a[j-1]]=[a[j-1],a[j]];sw++;sorted=false;
        push({line:[6,7],marks:{...pre(),[j]:'swap',[j-1]:'swap'},ptr:P(j,'j'),vars:{i,sorted},note:`Interchanged. sorted ← false.`});
      }
    }
    const fin={};for(let x=0;x<i;x++)fin[x]='sorted';
    push({line:[9,10],marks:fin,vars:{i:i+1,sorted},note:sorted?`No interchange in this pass: sorted stays true, so the loop stops early.`:`A[${i}] is now in its final place. i ← ${i+1}.`});
    i++;
  }
  push({line:[11],marks:allMark(n,'sorted'),note:`Done. Sorted input costs one pass, n − 1 = ${n-1} comparisons.`});
  return F;
}

function genRadix({arr}){
  const F=[];let L=arr.slice();const n=L.length;const k=String(Math.max(...L)).length;let placed=0;
  const digit=(v,j)=>Math.floor(v/Math.pow(10,j-1))%10;
  const E=()=>Array.from({length:10},()=>[]);
  const names=['units','tens','hundreds','thousands'];
  const push=o=>F.push({radix:true,k,j:0,hj:0,list:L.slice(),buckets:E(),cur:null,curDigit:null,marks:{},ptr:{},vars:{},line:[],note:'',...o,stats:{placed:`${placed} / ${k*n}`}});
  push({vars:{k},note:`The largest number is ${Math.max(...arr)}, so k = ${k} digit${k>1?'s':''}. Make ${k} pass${k>1?'es':''}, starting from the least significant digit.`});
  for(let j=1;j<=k;j++){
    const b=E();const rest=L.slice();
    push({line:[1,2],j,hj:j,list:rest.slice(),vars:{j,k},note:`Pass ${j} of ${k}: distribute by the ${names[j-1]||j+'th'} digit. Ten empty lists L0 to L9 are ready.`});
    while(rest.length){
      const a1=rest.shift(),d=digit(a1,j);b[d].push(a1);placed++;
      push({line:[3,4,5],j,hj:j,list:rest.slice(),cur:a1,curDigit:d,buckets:b.map(x=>x.slice()),vars:{j,k},note:`a = ${a1}. Digit ${j} is ${d}, so append it to L${d}.`});
    }
    L=[].concat(...b);
    push({line:[7,8,9,10],j,hj:0,list:L.slice(),vars:{j,k},note:`L ← L0, L1, …, L9. The list is now sorted by its last ${j} digit${j>1?'s':''}.`});
  }
  push({line:[12],list:L.slice(),vars:{k},note:`return L. Sorted. Work done: ${k} passes over ${n} elements = Θ(kn).`});
  return F;
}

function genQuick({arr}){
  const a=arr.slice(),n=a.length,F=[];let cmp=0,sw=0;const fixed=new Set();
  const push=o=>F.push({arr:a.slice(),marks:{},ptr:{},vars:{},line:[],note:'',...o,stats:{comparisons:cmp,interchanges:sw}});
  const base=(lo,hi)=>{const m={};for(let i=0;i<n;i++){const c=fixed.has(i)?'sorted':(i<lo||i>hi)?'dim':'';if(c)m[i]=c;}return m;};
  function split(lo,hi){
    let i=lo;const x=a[lo];
    push({line:[7,8],marks:{...base(lo,hi),[lo]:'pivot'},ptr:P(lo,'x,i'),vars:{low:lo+1,high:hi+1,x},note:`split(A[${lo+1}..${hi+1}]). The pivot is x = A[low] = ${x}. i ← low.`});
    for(let j=lo+1;j<=hi;j++){
      cmp++;
      const le=a[j]<=x;
      const m={...base(lo,hi),[lo]:'pivot'};for(let q=lo+1;q<=i;q++)m[q]='le';m[j]='cmp';
      push({line:[9,10],marks:m,ptr:P(lo,'x',i,'i',j,'j'),vars:{low:lo+1,high:hi+1,x},note:`A[${j+1}] = ${a[j]} ≤ x = ${x}? ${le?'Yes, it joins the left zone.':'No, it stays on the right.'}`});
      if(le){
        i++;
        if(i!==j){
          [a[i],a[j]]=[a[j],a[i]];sw++;
          const m2={...base(lo,hi),[lo]:'pivot'};for(let q=lo+1;q<=i;q++)m2[q]='le';m2[i]='swap';m2[j]='swap';
          push({line:[11,12],marks:m2,ptr:P(lo,'x',i,'i',j,'j'),vars:{low:lo+1,high:hi+1,x},note:`i ← ${i+1}. Interchange A[${i+1}] and A[${j+1}] to grow the "≤ x" zone.`});
        }
      }
    }
    [a[lo],a[i]]=[a[i],a[lo]];if(i!==lo)sw++;
    fixed.add(i);
    push({line:[15,16],marks:{...base(lo,hi),[i]:'found'},ptr:P(i,'w'),vars:{low:lo+1,high:hi+1,w:i+1},note:`Interchange A[low] and A[i]. The pivot ${x} lands at its final position w = ${i+1}: everything left is ≤ ${x}, everything right is > ${x}.`});
    return i;
  }
  function qs(lo,hi){
    if(lo<hi){
      push({line:[1,2],marks:base(lo,hi),vars:{low:lo+1,high:hi+1},note:`quicksort(A, ${lo+1}, ${hi+1}): low < high, so split this range.`});
      const w=split(lo,hi);
      qs(lo,w-1);qs(w+1,hi);
    }else if(lo===hi){
      fixed.add(lo);
      push({line:[2],marks:{...base(lo,hi),[lo]:'sorted'},vars:{low:lo+1,high:hi+1},note:`quicksort(A, ${lo+1}, ${hi+1}): one element, nothing to do.`});
    }
  }
  push({line:[1],note:`quicksort(A, 1, n). Split places one pivot in its final position, then each side is sorted the same way. No combine step.`});
  qs(0,n-1);
  push({line:[6],marks:allMark(n,'sorted'),note:`Done. ${cmp} comparisons. Balanced splits give Θ(n log n); sorted input gives Θ(n²).`});
  return F;
}

/* ---------- content ---------- */
const DEF=[38,27,43,3,9,82,10,55];
const absent=a=>Math.max(...a)+1;
const binCount=(a,x)=>{let lo=0,hi=a.length-1,c=0;while(lo<=hi){const m=(lo+hi)>>1;c++;if(a[m]===x)return c;if(x<a[m])hi=m-1;else lo=m+1;}return c;};
const worstAbsent=a=>{let best=a[0]-1,bc=binCount(a,best);a.forEach(v=>{const y=v+1;if(!a.includes(y)){const c=binCount(a,y);if(c>bc){bc=c;best=y;}}});return best;};
const sortP=(bestL,worstL)=>[
  {l:'Random',f:s=>{s.arr=randArr(s.arr.length,3,95);}},
  {l:bestL||'Sorted',f:s=>{s.arr=asc(s.arr);}},
  {l:worstL||'Reversed',f:s=>{s.arr=desc(s.arr);}}];


function genHeapMode(mode){return function({arr}){
  const off={sort:7,make:3,sift:0}[mode],P=k=>off+k;
  const a=arr.slice(),n=a.length,F=[];let cmp=0,sw=0,m=n;
  const fin=()=>{const o={};for(let x=m;x<n;x++)o[x]='sorted';return o};
  const push=o=>F.push({arr:a.slice(),marks:{},ptr:{},vars:{},line:[],note:'',m,...o,stats:{comparisons:cmp,interchanges:sw}});
  const sift=(i,ln)=>{ /* i is 1-based; heap is a[0..m-1] */
    push({line:[ln,P(1),P(2)].filter(Boolean),marks:{...fin(),[i-1]:'key'},ptr:{[i-1]:'i'},vars:{i,m},hl:[i-1],note:`SIFT-DOWN(A[1..${m}], ${i}): let A[${i}] = ${a[i-1]} sink until it is not smaller than its children.`});
    if(2*i>m){push({line:[P(3)],marks:{...fin(),[i-1]:'key'},ptr:{[i-1]:'i'},vars:{i,m},hl:[i-1],note:`2i = ${2*i} > m = ${m}: node ${i} is a leaf, so nothing to do.`});return}
    let done=false;
    do{
      const p=i;i=2*i;
      let note;
      if(i+1<=m){cmp++;const big=a[i]>a[i-1];
        note=`Children of node ${p}: A[${i}] = ${a[i-1]} and A[${i+1}] = ${a[i]}. ${big?`The right one is larger, so i ← ${i+1}.`:'The left one is not smaller, so keep i.'}`;
        push({line:[P(5),P(6)],marks:{...fin(),[p-1]:'key',[i-1]:'cmp',[i]:'cmp'},ptr:{[p-1]:'⌊i/2⌋',[i-1]:'2i',[i]:'2i+1'},vars:{i:big?i+1:i,m},hl:[p-1,i-1,i],note});
        if(big)i++;
      }else push({line:[P(5),P(6)],marks:{...fin(),[p-1]:'key',[i-1]:'cmp'},ptr:{[p-1]:'⌊i/2⌋',[i-1]:'i'},vars:{i,m},hl:[p-1,i-1],note:`Node ${p} has only one child: A[${i}] = ${a[i-1]}.`});
      cmp++;
      if(a[p-1]<a[i-1]){[a[p-1],a[i-1]]=[a[i-1],a[p-1]];sw++;
        push({line:[P(7)],marks:{...fin(),[p-1]:'swap',[i-1]:'swap'},ptr:{[i-1]:'i'},vars:{i,m},hl:[p-1,i-1],note:`A[${p}] was smaller than its larger child, so interchange them. The key moves down to node ${i}.`});
      }else{done=true;
        push({line:[P(8)],marks:{...fin(),[p-1]:'key',[i-1]:'cmp'},ptr:{[p-1]:'⌊i/2⌋'},vars:{i,m},hl:[p-1],note:`A[${p}] = ${a[p-1]} is not smaller than A[${i}] = ${a[i-1]}: the heap property holds here, done.`});}
    }while(!(2*i>m||done));
    if(!done)push({line:[P(10)],marks:{...fin(),[i-1]:'key'},vars:{i,m},hl:[i-1],note:`2i > m: the key reached a leaf at node ${i}.`});
  };
  if(mode==='sift'){
    push({line:[],note:`Start. Both subtrees of the root are heaps; only A[1] = ${a[0]} may be too small. SIFT-DOWN(A, 1) lets it sink.`});
    sift(1,null);
    let ok=true;for(let x=1;x<n;x++)if(a[(x-1)>>1]<a[x])ok=false;
    push({line:[],note:ok?`Done: A is a heap again, after ${cmp} comparisons and ${sw} interchanges (at most 2⌊log n⌋ = ${2*Math.floor(Math.log2(n))} comparisons).`:`SIFT-DOWN is done, but A is still not a heap: the subtrees of node 1 were not heaps to begin with. MAKEHEAP fixes a whole array.`});
    return F;
  }
  if(mode==='make'){
    push({line:[],note:`Start. Nodes ${Math.floor(n/2)+1} to ${n} are leaves and already heaps. MAKEHEAP sifts down nodes ${Math.floor(n/2)} to 1.`});
    for(let i=Math.floor(n/2);i>=1;i--){push({line:[1],vars:{i,m},hl:[i-1],note:`i = ${i}: both subtrees of node ${i} are heaps, so one SIFT-DOWN makes the subtree at ${i} a heap.`});sift(i,2)}
    push({line:[3],note:`Done: A is a heap and A[1] = ${a[0]} is the maximum. MAKEHEAP used ${cmp} comparisons; the bound is n − 1 ≤ C(n) < 4n, here ${n-1} ≤ ${cmp} < ${4*n}.`});
    return F;
  }
  push({line:[],note:`Start. Phase 1 (MAKEHEAP) turns A into a max-heap; phase 2 moves the maximum to the end ${n-1} times.`});
  for(let i=Math.floor(n/2);i>=1;i--){push({line:[1],marks:fin(),vars:{i,m},hl:[i-1],note:`MAKEHEAP: i = ${i}. Nodes ${Math.floor(n/2)+1} to ${n} are leaves, so start at ⌊n/2⌋ = ${Math.floor(n/2)} and go down to 1.`});sift(i,2)}
  push({line:[3],marks:fin(),note:`A is now a heap: every node is at least as large as its children, and A[1] = ${a[0]} is the maximum. MAKEHEAP used ${cmp} comparisons.`});
  for(let j=n;j>=2;j--){
    [a[0],a[j-1]]=[a[j-1],a[0]];sw++;
    push({line:[4,5],marks:{...fin(),0:'swap',[j-1]:'swap'},ptr:{0:'1',[j-1]:'j'},vars:{j,m},hl:[0,j-1],note:`j = ${j}: interchange A[1] and A[${j}]. The maximum ${a[j-1]} goes to its final place.`});
    m=j-1;
    if(m>=2)sift(1,6);
  }
  m=0;push({line:[7],marks:allMark(n,'sorted'),note:`Done: ${cmp} comparisons and ${sw} interchanges. Heapsort is Θ(n log n) in every case and sorts in place.`});
  return F;
}};

const mkHeap=arr=>{const a=arr.slice(),n=a.length;const sd=i=>{for(;;){let c=2*i+1;if(c>=n)return;if(c+1<n&&a[c+1]>a[c])c++;if(a[i]<a[c]){[a[i],a[c]]=[a[c],a[i]];i=c}else return}};for(let i=(n>>1)-1;i>=0;i--)sd(i);return a};
function heapTree(el,f,st){
  const n=f.arr.length,m=f.m,d=Math.floor(Math.log2(n)),W=Math.max(380,2**d*58),H=(d+1)*62+14;
  const X=i=>{const lv=Math.floor(Math.log2(i+1)),pos=i+1-2**lv;return (pos+.5)*W/2**lv},Y=i=>22+Math.floor(Math.log2(i+1))*62;
  const hl=new Set(f.hl||[]);
  let s=`<svg class="dg hp" viewBox="0 0 ${W} ${H}" width="100%" style="max-width:${Math.max(460,Math.round(W*1.15))}px" role="img" aria-label="Heap as a binary tree">`;
  for(let i=1;i<n;i++){const p=(i-1)>>1;s+=`<line class="te${i>=m?' out':''}${hl.has(i)&&hl.has(p)?' on':''}" x1="${X(p)}" y1="${Y(p)}" x2="${X(i)}" y2="${Y(i)}"/>`}
  for(let i=0;i<n;i++){const c=f.marks[i]||'';s+=`<g class="tn hpn ${c}${i>=m?' out':''}"><circle cx="${X(i)}" cy="${Y(i)}" r="16"/><text x="${X(i)}" y="${Y(i)}" dominant-baseline="central" text-anchor="middle">${f.arr[i]}</text><text class="hpi" x="${X(i)}" y="${Y(i)+27}" text-anchor="middle">${i+1}</text></g>`}
  s+='</svg>';
  el.innerHTML=`<div class="tree-cap mono">The same array as a binary tree: node i has children 2i and 2i + 1. ${m>0&&m<n?`Nodes ${m+1} to ${n} are sorted and no longer in the heap.`:''}</div><div class="hp-wrap">${s}</div>`;
}

function binTree(el,f,st){
  const n=st.arr.length;
  if(el._n!==n){
    el._n=n;const nodes=[];
    (function b(lo,hi,d,p){if(lo>hi)return;const m=(lo+hi)>>1;nodes.push({m,d,p});b(lo,m-1,d+1,m);b(m+1,hi,d+1,m);})(0,n-1,0,-1);
    el._nodes=nodes;el._h=Math.max(...nodes.map(z=>z.d));
  }
  const nodes=el._nodes,H=el._h,W=n*34+24,Ht=H*46+52;
  const X=i=>18+i*34,Y=d=>22+d*46;
  const vis=new Set(f.visited||[]);
  let s=`<svg class="dg" viewBox="0 0 ${W} ${Ht}" width="100%" style="max-width:${Math.round(W*1.25)}px" role="img" aria-label="Binary search decision tree">`;
  nodes.forEach(nd=>{if(nd.p>=0){const p=nodes.find(z=>z.m===nd.p);s+=`<line class="te ${vis.has(nd.m)&&vis.has(nd.p)?'on':''}" x1="${X(nd.p)}" y1="${Y(p.d)}" x2="${X(nd.m)}" y2="${Y(nd.d)}"/>`;}});
  nodes.forEach(nd=>{s+=`<g class="tn ${vis.has(nd.m)?'vis':''} ${f.cur===nd.m?'cur':''}"><circle cx="${X(nd.m)}" cy="${Y(nd.d)}" r="14"/><text x="${X(nd.m)}" y="${Y(nd.d)}" dominant-baseline="central" text-anchor="middle">${nd.m+1}</text></g>`;});
  s+='</svg>';
  const maxc=Math.floor(Math.log2(n))+1;
  el.innerHTML=`<div class="tree-cap mono">Decision tree for n = ${n}. Each node is a mid position. Height = ⌊log₂ ${n}⌋ = ${maxc-1}, so at most ⌊log₂ ${n}⌋ + 1 = ${maxc} comparisons.</div><div class="tree-wrap">${s}</div>`;
}


const SV={
"linear":{name:"Linear Search",tag:"Algorithm 1.1",pseudo:[[0, "j ← 1"], [0, "while (j < n) and (x ≠ A[j])"], [1, "j ← j + 1"], [0, "end while"], [0, "if x = A[j] then return j else return 0"]],gen:genLinear,presets:[{l:"x first",f:s=>{s.x=s.arr[0];}},{l:"x middle",f:s=>{s.x=s.arr[(s.arr.length>>1)-1];}},{l:"x last",f:s=>{s.x=s.arr[s.arr.length-1];}},{l:"x absent",f:s=>{s.x=absent(s.arr);}}],...{"arr": [14, 7, 23, 3, 42, 19, 8, 31, 26, 11], "x": 42, "needsX": true, "maxLen": 14, "legend": [["cmp", "comparing with x"], ["found", "x found"], ["dim", "not found"]]}},
"binary":{name:"Binary Search",tag:"Algorithm 1.2",pseudo:[[0, "low ← 1; high ← n; j ← 0"], [0, "while (low ≤ high) and (j = 0)"], [1, "mid ← ⌊(low + high)/2⌋"], [1, "if x = A[mid] then j ← mid"], [1, "else if x < A[mid] then high ← mid − 1"], [1, "else low ← mid + 1"], [0, "end while"], [0, "return j"]],gen:genBinary,extra:binTree,presets:[{l:"Best case",f:s=>{s.x=s.arr[(s.arr.length-1)>>1];}},{l:"Random hit",f:s=>{s.x=s.arr[rnd(0,s.arr.length-1)];}},{l:"Worst case (absent)",f:s=>{s.x=worstAbsent(s.arr);}}],...{"arr": [3, 8, 12, 17, 21, 26, 30, 35, 41, 47, 52, 60], "x": 41, "needsX": true, "sortedInput": true, "maxLen": 14, "legend": [["cmp", "mid being compared"], ["found", "x found"], ["dim", "discarded"]]}},
"merge":{name:"Merge",tag:"Algorithm 1.3",pseudo:[[0, "Comment: B[p..r] is an auxiliary array."], [0, "s ← p; t ← q + 1; k ← p"], [0, "while s ≤ q and t ≤ r"], [1, "if A[s] ≤ A[t] then"], [2, "B[k] ← A[s]"], [2, "s ← s + 1"], [1, "else"], [2, "B[k] ← A[t]"], [2, "t ← t + 1"], [1, "end if"], [1, "k ← k + 1"], [0, "end while"], [0, "if s = q + 1 then B[k..r] ← A[t..r]"], [0, "else B[k..r] ← A[s..q]"], [0, "end if"], [0, "A[p..r] ← B[p..r]"]],gen:genMerge,presets:[{l:"Random",f:s=>{const v=randArr(8,1,60);const l=[],r=[];v.forEach(z=>((l.length<4&&(r.length>=4||Math.random()<.5))?l:r).push(z));s.arr=[...asc(l),...asc(r)];s.q=l.length;}},{l:"Fewest comparisons",f:s=>{const v=asc(randArr(8,1,60));s.arr=v;s.q=4;}},{l:"Most comparisons",f:s=>{const v=asc(randArr(8,1,60));s.arr=[v[0],v[2],v[4],v[6],v[1],v[3],v[5],v[7]];s.q=4;}}],...{"arr": [2, 5, 8, 11, 1, 4, 6, 9], "q": 4, "merge": true, "maxLen": 14, "legend": [["runL", "left run A[p..q]"], ["runR", "right run A[q+1..r]"], ["cmp", "being compared"], ["swap", "just written to B"], ["dim", "already taken"]]}},
"bottomup":{name:"Bottom-Up Merge Sort",tag:"Algorithm 1.6",pseudo:[[0, "t ← 1"], [0, "while t < n"], [1, "s ← t; t ← 2s; i ← 0"], [1, "while i + t ≤ n"], [2, "merge(A, i + 1, i + s, i + t)"], [2, "i ← i + t"], [1, "end while"], [1, "if i + s < n then merge(A, i + 1, i + s, n)"], [0, "end while"]],gen:genBottomUp,presets:[{l:"Random",f:s=>{s.arr=randArr(s.arr.length,3,95);}},{l:"Sorted",f:s=>{s.arr=asc(s.arr);}},{l:"Reversed",f:s=>{s.arr=desc(s.arr);}},{l:"n = 11 (not a power of 2)",f:s=>{s.arr=randArr(11,3,95);}}],...{"arr": [38, 27, 43, 3, 9, 82, 10, 55], "maxLen": 14, "legend": [["runL", "left run"], ["runR", "right run"], ["sorted", "merged in this pass"]]}},
"selection":{name:"Selection Sort",tag:"Algorithm 1.4",pseudo:[[0, "for i ← 1 to n − 1"], [1, "k ← i"], [1, "for j ← i + 1 to n   {find the ith smallest}"], [2, "if A[j] < A[k] then k ← j"], [1, "end for"], [1, "if k ≠ i then interchange A[i] and A[k]"], [0, "end for"]],gen:genSelection,presets:[{l:"Random",f:s=>{s.arr=randArr(s.arr.length,3,95);}},{l:"Sorted",f:s=>{s.arr=asc(s.arr);}},{l:"Reversed",f:s=>{s.arr=desc(s.arr);}}],...{"arr": [38, 27, 43, 3, 9, 82, 10, 55], "maxLen": 14, "legend": [["sorted", "final position"], ["min", "current minimum k"], ["cmp", "comparing A[j]"], ["swap", "interchanged"]]}},
"insertion":{name:"Insertion Sort",tag:"Algorithm 1.5",pseudo:[[0, "for i ← 2 to n"], [1, "x ← A[i]"], [1, "j ← i − 1"], [1, "while (j > 0) and (A[j] > x)"], [2, "A[j+1] ← A[j]"], [2, "j ← j − 1"], [1, "end while"], [1, "A[j+1] ← x"], [0, "end for"]],gen:genInsertion,presets:[{l:"Random",f:s=>{s.arr=randArr(s.arr.length,3,95);}},{l:"Sorted (best)",f:s=>{s.arr=asc(s.arr);}},{l:"Reversed (worst)",f:s=>{s.arr=desc(s.arr);}}],...{"arr": [38, 27, 43, 3, 9, 82, 10, 55], "maxLen": 14, "legend": [["sorted", "sorted part"], ["hole", "gap where x goes"], ["cmp", "comparing with x"], ["swap", "just shifted right"], ["key", "x placed"]]}},
"siftdown":{name:"SIFT-DOWN",tag:"Alsuwaiyel ch. 4",pseudo:[[0, "procedure SIFT-DOWN(H[1..m], i)"], [1, "done ← false"], [1, "if 2i > m then exit   {i is a leaf}"], [1, "repeat"], [2, "i ← 2i"], [2, "if i + 1 ≤ m and H[i + 1] > H[i] then i ← i + 1"], [2, "if H[⌊i/2⌋] < H[i] then interchange H[i] and H[⌊i/2⌋]"], [2, "else done ← true"], [2, "end if"], [1, "until 2i > m or done"]],gen:genHeapMode("sift"),extra:heapTree,arr:[3,17,15,10,9,8,12,4,6],maxLen:15,presets:[{l:"Root too small",f:s=>{const h=mkHeap(randArr(s.arr.length,3,95));h[0]=Math.floor(Math.random()*Math.min(...h.slice(1)));s.arr=h}},{l:"Stops halfway",f:s=>{const h=mkHeap(randArr(s.arr.length,3,95));const v=h.slice(1).sort((x,y)=>x-y);h[0]=v[Math.floor(v.length*0.6)];s.arr=h}},{l:"Already a heap",f:s=>{s.arr=mkHeap(randArr(s.arr.length,3,95))}}],legend:[["key","node being sifted down"],["cmp","children compared"],["swap","interchanged"]]},
"makeheap":{name:"MAKEHEAP",tag:"Alsuwaiyel ch. 4",pseudo:[[0, "for i ← ⌊n/2⌋ downto 1"], [1, "SIFT-DOWN(A[1..n], i)"], [0, "end for"], [0, "procedure SIFT-DOWN(H[1..m], i)"], [1, "done ← false"], [1, "if 2i > m then exit   {i is a leaf}"], [1, "repeat"], [2, "i ← 2i"], [2, "if i + 1 ≤ m and H[i + 1] > H[i] then i ← i + 1"], [2, "if H[⌊i/2⌋] < H[i] then interchange H[i] and H[⌊i/2⌋]"], [2, "else done ← true"], [2, "end if"], [1, "until 2i > m or done"]],gen:genHeapMode("make"),extra:heapTree,arr:[4,9,12,3,17,8,15,6,10],maxLen:15,presets:sortP("Sorted","Reversed (already a heap)"),legend:[["key","node being sifted down"],["cmp","children compared"],["swap","interchanged"]]},
"heap":{name:"HEAPSORT",tag:"Alsuwaiyel ch. 4",pseudo:[[0, "for i ← ⌊n/2⌋ downto 1   {MAKEHEAP}"], [1, "SIFT-DOWN(A[1..n], i)"], [0, "end for"], [0, "for j ← n downto 2"], [1, "interchange A[1] and A[j]"], [1, "SIFT-DOWN(A[1..j − 1], 1)"], [0, "end for"], [0, "procedure SIFT-DOWN(H[1..m], i)"], [1, "done ← false"], [1, "if 2i > m then exit   {i is a leaf}"], [1, "repeat"], [2, "i ← 2i"], [2, "if i + 1 ≤ m and H[i + 1] > H[i] then i ← i + 1"], [2, "if H[⌊i/2⌋] < H[i] then interchange H[i] and H[⌊i/2⌋]"], [2, "else done ← true"], [2, "end if"], [1, "until 2i > m or done"]],gen:genHeapMode("sort"),extra:heapTree,arr:[4,9,12,3,17,8,15,6,10],maxLen:14,presets:sortP("Sorted","Reversed"),legend:[["key","node being sifted down"],["cmp","children compared"],["swap","interchanged"],["sorted","final position"]]},
"bubble":{name:"Bubble Sort",tag:"Algorithm 1.17",pseudo:[[0, "i ← 1; sorted ← false"], [0, "while i ≤ n − 1 and not sorted"], [1, "sorted ← true"], [1, "for j ← n down to i + 1"], [2, "if A[j] < A[j−1] then"], [3, "interchange A[j] and A[j−1]"], [3, "sorted ← false"], [2, "end if"], [1, "end for"], [1, "i ← i + 1"], [0, "end while"]],gen:genBubble,presets:[{l:"Random",f:s=>{s.arr=randArr(s.arr.length,3,95);}},{l:"Sorted (best)",f:s=>{s.arr=asc(s.arr);}},{l:"Reversed (worst)",f:s=>{s.arr=desc(s.arr);}}],...{"arr": [38, 27, 43, 3, 9, 82, 10, 55], "maxLen": 14, "legend": [["sorted", "final position"], ["cmp", "comparing A[j] and A[j−1]"], ["swap", "interchanged"]]}},
"radix":{name:"Radix Sort",tag:"Algorithm 4.5",pseudo:[[0, "for j ← 1 to k"], [1, "Prepare 10 empty lists L0, L1, …, L9."], [1, "while L is not empty"], [2, "a ← next element in L. Delete a from L."], [2, "i ← jth digit in a. Append a to list Li."], [1, "end while"], [1, "L ← L0"], [1, "for i ← 1 to 9"], [2, "L ← L, Li   {append list Li to L}"], [1, "end for"], [0, "end for"], [0, "return L"]],gen:genRadix,presets:[{l:"Random 3-digit",f:s=>{s.arr=randArr(8,1,999);}},{l:"Random 2-digit",f:s=>{s.arr=randArr(8,1,99);}}],...{"arr": [170, 45, 75, 90, 802, 24, 2, 66], "maxLen": 10, "maxVal": 9999, "legend": [["", "Underlined digit = the digit used in this pass"], ["", "Filled chip = the element a being placed"]]}},
"quick":{name:"Quick Sort",tag:"Algorithms 5.5 and 5.6",pseudo:[[0, "procedure quicksort(A, low, high)"], [1, "if low < high then"], [2, "split(A[low..high], w)   {w = new position of A[low]}"], [2, "quicksort(A, low, w − 1)"], [2, "quicksort(A, w + 1, high)"], [1, "end if"], [0, "procedure split(A[low..high])"], [1, "i ← low; x ← A[low]"], [1, "for j ← low + 1 to high"], [2, "if A[j] ≤ x then"], [3, "i ← i + 1"], [3, "if i ≠ j then interchange A[i] and A[j]"], [2, "end if"], [1, "end for"], [1, "interchange A[low] and A[i]"], [1, "w ← i; return A and w"]],gen:genQuick,presets:[{l:"Random",f:s=>{s.arr=randArr(s.arr.length,3,95);}},{l:"Sorted (worst)",f:s=>{s.arr=asc(s.arr);}},{l:"Reversed (worst)",f:s=>{s.arr=desc(s.arr);}}],...{"arr": [38, 27, 43, 3, 9, 82, 10, 55], "maxLen": 14, "legend": [["pivot", "pivot x"], ["le", "zone ≤ x"], ["cmp", "comparing A[j]"], ["swap", "interchanged"], ["found", "pivot placed"], ["sorted", "final position"], ["dim", "outside this range"]]}},
};

function svBoard(f){
  if(f.radix)return renderRadix(f);
  const arr=f.arr,max=Math.max(...arr.filter(v=>v!=null),1),eg=f.edge||{};
  const P2=l=>'▲<br>'+l.split(',').map(esc).join('<br>');
  const edgeCell=(lab,idx)=>`<div class="cell edge"><div class="val"></div><div class="bar" style="height:28px"></div><div class="idx">${idx}</div><div class="ptr">${P2(lab)}</div></div>`;
  let h='<div class="cells">';
  if(eg.left)h+=edgeCell(eg.left,0);
  arr.forEach((v,i)=>{const hole=v==null,c=f.marks[i]||'';const bh=hole?28:16+Math.round(v/max*100);
    h+=`<div class="cell ${hole?'hole':''} ${c}"><div class="val">${hole?'':v}</div><div class="bar" style="height:${bh}px"></div><div class="idx">${i+1}</div><div class="ptr">${f.ptr[i]?P2(f.ptr[i]):''}</div></div>`});
  if(eg.right)h+=edgeCell(eg.right,arr.length+1);
  h+='</div>';
  if(f.aux){h+='<div class="aux-lab">B (auxiliary array)</div><div class="cells aux">';
    f.aux.forEach((v,i)=>{h+=`<div class="cell abox ${f.auxMarks[i]||''}"><div class="box">${v==null?'':v}</div><div class="idx">${i+1}</div><div class="ptr">${f.auxPtr[i]?'▲ '+esc(f.auxPtr[i]):''}</div></div>`});h+='</div>'}
  return h}
function renderRadix(f){const k=f.k,hj=f.hj;
  const fm=v=>{const s=String(v).padStart(k,'0'),lead=k-String(v).length;return s.split('').map((d,ix)=>`<span class="dg${k-ix===hj?' hi':''}${ix<lead?' lz':''}">${d}</span>`).join('')};
  let h='<div class="rx"><div class="rx-row"><b class="rx-lab">L</b><div class="rx-list">'+(f.list.length?f.list.map(v=>`<span class="nchip">${fm(v)}</span>`).join(''):'<span class="rx-empty">empty</span>')+'</div></div>';
  h+=`<div class="rx-cur">${f.cur!=null?`<b>a</b> ← <span class="nchip on">${fm(f.cur)}</span> digit ${f.j} = ${f.curDigit}`:''}</div>`;
  h+='<div class="rx-buckets">'+f.buckets.map((b,i)=>`<div class="rx-b${f.cur!=null&&f.curDigit===i?' on':''}"><div class="rx-h">L${i}</div>${b.map(v=>`<span class="nchip">${fm(v)}</span>`).join('')}</div>`).join('')+'</div></div>';
  return h}
const parseNums=(s,lo,hi)=>{const t=s.split(/[\s,;]+/).filter(Boolean).map(Number);return(!t.length||t.some(v=>!Number.isInteger(v)||v<lo||v>hi))?null:t};
const LEG={cmp:"cmp",found:"found",dim:"dim",runL:"runL",runR:"runR",swap:"swap",sorted:"sorted",min:"min",hole:"hole",key:"key",pivot:"pivot",le:"le"};

W["sortviz"]=host=>{
  const cfg=SV[host.dataset.algo];if(!cfg)throw new Error("no algo "+host.dataset.algo);
  const st={arr:cfg.arr.slice(),x:cfg.x,q:cfg.q,frames:[],i:0,timer:null,speed:1};
  const maxVal=cfg.maxVal||99,maxLen=cfg.maxLen||12;
  host.innerHTML=`<div class="lab-head"><span class="mono">${esc(cfg.tag)} · ${esc(cfg.name)}</span><div class="toolbar" style="margin:0">${cfg.presets.map((p,i)=>`<button class="chip" type="button" data-pr="${i}">${esc(p.l)}</button>`).join("")}</div></div>
   <div class="sv-in"><label>${cfg.merge?"A (two runs, split by |)":"A"}<input class="in-a" spellcheck="false" aria-label="Array values"></label>${cfg.needsX?'<label class="sx">x<input class="in-x" type="number" aria-label="Search value x"></label>':""}<button class="chip red" type="button" data-a="apply">Run</button><span class="hint" role="status"></span></div>
   <div class="lab-body sv-body"><div class="sv-stage"><div class="sv-chips"></div><div class="board"></div><div class="sv-extra"></div></div>
   <div class="algo sv-code"><div class="algo-h"><span class="mono">Pseudocode</span>${esc(cfg.name)}</div><ol class="code">${cfg.pseudo.map(([ind,t],i)=>`<li data-n="${i+1}">${"  ".repeat(ind)}${esc(t)}</li>`).join("")}</ol></div></div>
   <div class="say" aria-live="polite"></div>
   <div class="player"><button class="chip" type="button" data-a="reset" aria-label="Reset">⟲</button><button class="chip" type="button" data-a="back">← Back</button><button class="chip red" type="button" data-a="play">▶ Play</button><button class="chip" type="button" data-a="next">Step →</button><input type="range" min="0" value="0" aria-label="Step"><select class="sel sv-speed" aria-label="Speed"><option value="0.5">0.5×</option><option value="1" selected>1×</option><option value="2">2×</option><option value="4">4×</option></select><span class="mono cnt"></span></div>
   <div class="sv-legend">${(cfg.legend||[]).map(([c,l])=>`<span>${c?`<i class="sw ${c}"></i>`:""}${esc(l)}</span>`).join("")}</div>`;
  const q=s=>host.querySelector(s),inA=q(".in-a"),inX=q(".in-x"),hint=q(".hint"),rg=q('input[type=range]'),pb=q('[data-a=play]');
  const chips=q(".sv-chips"),board=q(".board"),say=q(".say"),extra=q(".sv-extra"),cnt=q(".cnt"),lines=[...host.querySelectorAll(".sv-code li")];
  const sync=()=>{inA.value=cfg.merge?st.arr.slice(0,st.q).join(", ")+" | "+st.arr.slice(st.q).join(", "):st.arr.join(", ");if(inX)inX.value=st.x};
  const render=()=>{const f=st.frames[st.i];
    chips.innerHTML=Object.entries(f.vars||{}).map(([k,v])=>`<span class="vchip"><i>${esc(k)}</i>${esc(v)}</span>`).join("")+Object.entries(f.stats||{}).map(([k,v])=>`<span class="vchip stat"><i>${esc(k)}</i>${esc(v)}</span>`).join("");
    board.innerHTML=svBoard(f);say.innerHTML=`<span class="mono">Step ${st.i+1}</span>${esc(f.note||"")}`;
    lines.forEach(l=>l.classList.toggle("hl",(f.line||[]).includes(+l.dataset.n)));
    if(cfg.extra)cfg.extra(extra,f,st);
    rg.max=st.frames.length-1;rg.value=st.i;cnt.textContent=`${st.i+1} / ${st.frames.length}`};
  const stop=()=>{clearTimeout(st.timer);st.timer=null;pb.textContent="▶ Play"};
  const tick=()=>{clearTimeout(st.timer);st.timer=setTimeout(()=>{if(st.i<st.frames.length-1){st.i++;render();tick()}else stop()},(reduce?1600:900)/st.speed)};
  const play=()=>{if(st.timer){stop();return}if(st.i>=st.frames.length-1){st.i=0;render()}pb.textContent="❚❚ Pause";tick()};
  const run=()=>{stop();st.frames=cfg.gen(st);st.i=0;sync();hint.textContent="";render()};
  const apply=()=>{let ok=true,msg=`Enter 2 to ${maxLen} whole numbers from 0 to ${maxVal}, separated by commas.`;
    if(cfg.merge){const parts=inA.value.split("|");
      if(parts.length===2){const l=parseNums(parts[0],0,maxVal),r=parseNums(parts[1],0,maxVal);if(!l||!r||l.length+r.length>maxLen)ok=false;else{st.arr=[...asc(l),...asc(r)];st.q=l.length}}
      else{const t=parseNums(inA.value,0,maxVal);if(!t||t.length<2||t.length>maxLen)ok=false;else{const h=t.length>>1;st.arr=[...asc(t.slice(0,h)),...asc(t.slice(h))];st.q=h}}
      if(!ok)msg="Enter two groups split by |, for example 2, 5, 8 | 1, 4, 6. Each group is sorted for you."}
    else{const t=parseNums(inA.value,0,maxVal);if(!t||t.length<2||t.length>maxLen)ok=false;else st.arr=cfg.sortedInput?asc(t):t}
    if(ok&&inX){const v=Number(inX.value);if(inX.value===""||!Number.isFinite(v)){ok=false;msg="Enter a number for x."}else st.x=v}
    if(!ok){hint.textContent=msg;return}run()};
  host.addEventListener("click",e=>{const b=e.target.closest("button");if(!b)return;
    if(b.dataset.pr!=null){cfg.presets[+b.dataset.pr].f(st);run();return}
    const a=b.dataset.a;if(a==="apply")apply();else if(a==="play")play();
    else if(a==="next"){stop();if(st.i<st.frames.length-1){st.i++;render()}}
    else if(a==="back"){stop();if(st.i>0){st.i--;render()}}
    else if(a==="reset"){stop();st.i=0;render()}});
  host.addEventListener("keydown",e=>{if(e.key==="Enter"&&e.target.tagName==="INPUT"&&e.target.type!=="range")apply()});
  rg.addEventListener("input",()=>{stop();st.i=+rg.value;render()});
  q(".sv-speed").addEventListener("change",e=>{st.speed=+e.target.value;if(st.timer)tick()});
  run()};
}

/* ---------- NP-completeness: reduction visualizers and figures (ported from the original Reductions page) ---------- */
{

const SVGS={
  g1:()=>`<svg viewBox="0 0 320 170" width="100%" height="170" style="max-width:380px;display:block;margin:0 auto 8px" role="img" aria-label="Graph G1">
    <line class="te on" x1="70" y1="100" x2="150" y2="40"/><line class="te on" x1="70" y1="100" x2="150" y2="140"/><line class="te on" x1="150" y1="40" x2="150" y2="140"/><line class="te on" x1="150" y1="140" x2="240" y2="140"/>
    <path class="te on" d="M150 40 C 185 10, 115 10, 150 40" fill="none"/>
    <g class="tn vis"><circle cx="70" cy="100" r="16"/><text x="70" y="104" text-anchor="middle">a</text></g>
    <g class="tn vis"><circle cx="150" cy="40" r="16"/><text x="150" y="44" text-anchor="middle">b</text></g>
    <g class="tn vis"><circle cx="150" cy="140" r="16"/><text x="150" y="144" text-anchor="middle">c</text></g>
    <g class="tn vis"><circle cx="240" cy="140" r="16"/><text x="240" y="144" text-anchor="middle">d</text></g>
  </svg>`,
  treeTypes:()=>`<svg viewBox="0 0 600 150" width="100%" height="150" style="display:block;margin:0 auto 8px" role="img" aria-label="Tree, not a tree, not simple">
    <g font-size="11" font-family="JetBrains Mono, monospace" fill="currentColor" opacity=".55">
      <text x="70" y="140" text-anchor="middle">Tree</text><text x="280" y="140" text-anchor="middle">Not a tree (cycle)</text><text x="460" y="140" text-anchor="middle">Not simple (loop + multi-edge)</text>
    </g>
    <line class="te on" x1="70" y1="30" x2="40" y2="80"/><line class="te on" x1="70" y1="30" x2="100" y2="80"/><line class="te on" x1="40" y1="80" x2="20" y2="110"/><line class="te on" x1="40" y1="80" x2="60" y2="110"/>
    <g class="tn vis"><circle cx="70" cy="30" r="10"/></g><g class="tn vis"><circle cx="40" cy="80" r="10"/></g><g class="tn vis"><circle cx="100" cy="80" r="10"/></g><g class="tn vis"><circle cx="20" cy="110" r="10"/></g><g class="tn vis"><circle cx="60" cy="110" r="10"/></g>
    <line class="te on" x1="250" y1="40" x2="310" y2="40"/><line class="te on" x1="250" y1="40" x2="280" y2="90"/><line class="te on" x1="310" y1="40" x2="280" y2="90"/><line class="te on" x1="280" y1="90" x2="280" y2="115"/>
    <g class="tn vis"><circle cx="250" cy="40" r="10"/></g><g class="tn vis"><circle cx="310" cy="40" r="10"/></g><g class="tn vis"><circle cx="280" cy="90" r="10"/></g><g class="tn vis"><circle cx="280" cy="115" r="10"/></g>
    <line class="te on" x1="420" y1="70" x2="480" y2="70"/><path class="te on" d="M420 70 Q 450 45 480 70" fill="none"/><path class="te on" d="M480 70 C 510 40, 510 100, 480 70" fill="none"/>
    <g class="tn vis"><circle cx="420" cy="70" r="10"/></g><g class="tn vis"><circle cx="480" cy="70" r="10"/></g>
  </svg>`,
  rooted:()=>`<svg viewBox="0 0 280 175" width="100%" height="160" style="max-width:320px;display:block;margin:0 auto 8px" role="img" aria-label="Rooted tree with height 3">
    <line class="te on" x1="140" y1="25" x2="90" y2="70"/><line class="te" x1="140" y1="25" x2="190" y2="70"/>
    <line class="te on" x1="90" y1="70" x2="60" y2="115"/><line class="te" x1="90" y1="70" x2="120" y2="115"/>
    <line class="te on" x1="60" y1="115" x2="40" y2="150"/>
    <g class="tn vis"><circle cx="140" cy="25" r="11"/></g><g class="tn vis"><circle cx="90" cy="70" r="11"/></g><g class="tn"><circle cx="190" cy="70" r="11"/></g>
    <g class="tn vis"><circle cx="60" cy="115" r="11"/></g><g class="tn"><circle cx="120" cy="115" r="11"/></g><g class="tn vis"><circle cx="40" cy="150" r="11"/></g>
  </svg>`,
  iso:()=>`<svg viewBox="0 0 350 130" width="100%" height="130" style="max-width:380px;display:block;margin:0 auto 8px" role="img" aria-label="Isomorphic graphs example">
    <line class="te on" x1="40" y1="30" x2="40" y2="90"/><line class="te on" x1="40" y1="30" x2="100" y2="60"/><line class="te on" x1="40" y1="90" x2="100" y2="60"/><line class="te on" x1="100" y1="60" x2="150" y2="60"/>
    <g class="tn vis"><circle cx="40" cy="30" r="13"/><text x="40" y="34" text-anchor="middle">1</text></g><g class="tn vis"><circle cx="40" cy="90" r="13"/><text x="40" y="94" text-anchor="middle">2</text></g>
    <g class="tn cur"><circle cx="100" cy="60" r="13"/><text x="100" y="64" text-anchor="middle">3</text></g><g class="tn"><circle cx="150" cy="60" r="13"/><text x="150" y="64" text-anchor="middle">4</text></g>
    <line class="te on" x1="270" y1="60" x2="320" y2="30"/><line class="te on" x1="270" y1="60" x2="320" y2="90"/><line class="te on" x1="320" y1="30" x2="320" y2="90"/><line class="te on" x1="220" y1="60" x2="270" y2="60"/>
    <g class="tn"><circle cx="220" cy="60" r="13"/><text x="220" y="64" text-anchor="middle">w</text></g><g class="tn cur"><circle cx="270" cy="60" r="13"/><text x="270" y="64" text-anchor="middle">x</text></g>
    <g class="tn vis"><circle cx="320" cy="30" r="13"/><text x="320" y="34" text-anchor="middle">y</text></g><g class="tn vis"><circle cx="320" cy="90" r="13"/><text x="320" y="94" text-anchor="middle">z</text></g>
  </svg>`,
  coloring:()=>`<svg viewBox="0 0 280 170" width="100%" height="170" style="max-width:320px;display:block;margin:0 auto 8px" role="img" aria-label="Graph coloring, clique b e f h">
    <line class="te on" x1="60" y1="40" x2="190" y2="40"/><line class="te on" x1="60" y1="40" x2="60" y2="130"/><line class="te on" x1="190" y1="40" x2="60" y2="130"/><line class="te on" x1="190" y1="40" x2="190" y2="130"/>
    <line class="te on" x1="60" y1="130" x2="190" y2="130"/><line class="te on" x1="60" y1="40" x2="190" y2="130"/><line class="te on" x1="190" y1="40" x2="250" y2="85"/><line class="te on" x1="190" y1="130" x2="250" y2="85"/>
    <g class="tn vis"><circle cx="60" cy="40" r="14"/><text x="60" y="44" text-anchor="middle">b</text></g>
    <g class="tn cur"><circle cx="190" cy="40" r="14"/><text x="190" y="44" text-anchor="middle">e</text></g>
    <g class="tn vis"><circle cx="60" cy="130" r="14"/><text x="60" y="134" text-anchor="middle">f</text></g>
    <g class="tn cur"><circle cx="190" cy="130" r="14"/><text x="190" y="134" text-anchor="middle">h</text></g>
    <g class="tn"><circle cx="250" cy="85" r="14"/><text x="250" y="89" text-anchor="middle">g</text></g>
  </svg>`,
  np:()=>`<svg viewBox="0 0 320 140" width="100%" height="140" style="max-width:380px;display:block;margin:0 auto 8px" role="img" aria-label="P, NP and NP-complete">
    <ellipse cx="160" cy="70" rx="150" ry="62" class="te" fill="none"/>
    <ellipse cx="95" cy="75" rx="68" ry="42" class="te on" fill="none"/>
    <ellipse cx="235" cy="75" rx="68" ry="42" class="te on" fill="none"/>
    <g font-family="JetBrains Mono, monospace" font-size="11" fill="currentColor">
      <text x="160" y="22" text-anchor="middle" opacity=".6">NP</text>
      <text x="95" y="78" text-anchor="middle">P</text>
      <text x="235" y="78" text-anchor="middle">NP-complete</text>
    </g>
  </svg>`,
};
/* ----
------ SAT helpers (literals are strings: 'x' or '~x') ---------- */
const NEG=l=>l[0]==='~'?l.slice(1):'~'+l;
const VARN=l=>l[0]==='~'?l.slice(1):l;
const fl=l=>l[0]==='~'?'¬'+l.slice(1):l;
const fc=c=>'('+c.map(fl).join(' ∨ ')+')';
const uniq=a=>[...new Set(a)];
const varsOf=cnf=>uniq(cnf.flat().map(VARN));
const litT=(l,a)=>l[0]==='~'?!a[l.slice(1)]:!!a[l];
const clT=(c,a)=>c.some(l=>litT(l,a));
const showAssign=(vs,a)=>vs.map(v=>v+' = '+(a[v]?'T':'F')).join(', ');

function solveSat(cnf){
  const vs=varsOf(cnf);
  function dp(cl,as){
    let changed=true;
    while(changed){
      changed=false;const nc=[];
      for(const c of cl){
        let sat=false;const r=[];
        for(const l of c){const v=VARN(l);if(v in as){if(litT(l,as)){sat=true;break;}}else r.push(l);}
        if(sat)continue;if(!r.length)return null;nc.push(r);
      }
      cl=nc;
      const u=cl.find(c=>c.length===1);
      if(u){as={...as,[VARN(u[0])]:u[0][0]!=='~'};changed=true;}
    }
    if(!cl.length)return as;
    const v=VARN(cl[0][0]);
    for(const val of [true,false]){const r=dp(cl,{...as,[v]:val});if(r)return r;}
    return null;
  }
  const r=dp(cnf,{});
  if(!r)return null;
  const a={};vs.forEach(v=>{a[v]=v in r?r[v]:false;});return a;
}

function parseCNF(s,lim){
  const cls=s.replace(/[()]/g,' ').split(/&|∧|\band\b/i).map(t=>t.trim()).filter(Boolean);
  if(!cls.length)throw new Error('Type a formula such as (x | ~y) & (~x | z).');
  const cnf=cls.map(c=>{
    const ls=c.split(/\||∨|\bor\b/i).map(t=>t.trim()).filter(Boolean);
    if(!ls.length)throw new Error('A clause is empty.');
    return ls.map(l=>{
      const m=l.match(/^(~|¬|!)?\s*([A-Za-z][A-Za-z0-9_]*)$/);
      if(!m)throw new Error('Cannot read the literal "'+l+'". Use names like x or ~x.');
      return (m[1]?'~':'')+m[2];
    });
  });
  if(lim){
    if(cnf.length>lim.maxC)throw new Error('Use at most '+lim.maxC+' clauses here.');
    if(cnf.some(c=>c.length>lim.maxL))throw new Error('Use at most '+lim.maxL+' literals per clause here.');
    if(varsOf(cnf).length>lim.maxV)throw new Error('Use at most '+lim.maxV+' different variables here.');
  }
  return cnf;
}
const cnfText=cnf=>cnf.map(c=>'('+c.map(l=>l).join(' | ')+')').join(' & ');

/* ---------- graph helpers ---------- */
function parseEdges(s,maxN){
  const toks=s.split(/[,;\n]+/).map(t=>t.trim()).filter(Boolean);
  if(!toks.length)throw new Error('Type edges such as 1-2, 2-3, 3-1.');
  let V=[];const raw=[];
  toks.forEach(t=>{
    const m=t.match(/^([A-Za-z0-9]{1,3})\s*[-–]\s*([A-Za-z0-9]{1,3})$/);
    if(!m)throw new Error('Cannot read the edge "'+t+'". Use the form a-b.');
    if(m[1]===m[2])throw new Error('Self-loops are not allowed here.');
    [m[1],m[2]].forEach(x=>{if(!V.includes(x))V.push(x);});
    raw.push([m[1],m[2]]);
  });
  if(V.every(v=>/^\d+$/.test(v)))V.sort((a,b)=>a-b);
  if(V.length>maxN)throw new Error('Use at most '+maxN+' vertices here.');
  const E=[];
  raw.forEach(([a,b])=>{
    const i=V.indexOf(a),j=V.indexOf(b);
    if(!E.some(e=>(e[0]===i&&e[1]===j)||(e[0]===j&&e[1]===i)))E.push([Math.min(i,j),Math.max(i,j)]);
  });
  return {V,E};
}
const adjMat=(n,E)=>{const A=Array.from({length:n},()=>Array(n).fill(false));E.forEach(([a,b])=>{A[a][b]=A[b][a]=true;});return A;};
const popc=m=>{let c=0;while(m){c+=m&1;m>>=1;}return c;};
const maskList=(m,n)=>{const r=[];for(let i=0;i<n;i++)if(m>>i&1)r.push(i);return r;};
function minVC(n,E){
  const em=E.map(([a,b])=>(1<<a)|(1<<b));let best=(1<<n)-1,bs=n;
  for(let m=0;m<(1<<n);m++){const c=popc(m);if(c>=bs&&m!==best)continue;if(c<bs&&em.every(e=>m&e)){best=m;bs=c;}}
  return {mask:best,size:bs};
}
function maxClique(n,A){
  let best=0,bs=0;
  for(let m=1;m<(1<<n);m++){
    const c=popc(m);if(c<=bs)continue;
    const L=maskList(m,n);let ok=true;
    for(let a=0;a<L.length&&ok;a++)for(let b=a+1;b<L.length;b++)if(!A[L[a]][L[b]]){ok=false;break;}
    if(ok){best=m;bs=c;}
  }
  return {mask:best,size:bs};
}
function tspBest(n,w){
  let best=Infinity,bt=null;
  const rest=[];for(let i=1;i<n;i++)rest.push(i);
  (function perm(arr,k){
    if(k===arr.length){const t=[0,...arr,0];let s=0;for(let i=0;i<t.length-1;i++)s+=w(t[i],t[i+1]);if(s<best){best=s;bt=t.slice();}return;}
    for(let i=k;i<arr.length;i++){[arr[k],arr[i]]=[arr[i],arr[k]];perm(arr,k+1);[arr[k],arr[i]]=[arr[i],arr[k]];}
  })(rest,0);
  return {w:best,tour:bt};
}
const circ=(n,cx,cy,r)=>Array.from({length:n},(_,i)=>{const a=-Math.PI/2+i*2*Math.PI/n;return {x:cx+r*Math.cos(a),y:cy+r*Math.sin(a)};});

/* ---------- SVG / HTML helpers ---------- */
const f1=v=>v.toFixed(1);
const DSCALE=1.35;
const svgW=(w,h,inner,label)=>`<svg class="dg" viewBox="0 0 ${w} ${h}" width="100%" style="max-width:${Math.round(w*DSCALE)}px;display:block;margin:0 auto" role="img" aria-label="${esc(label||'diagram')}">${inner}</svg>`;
const sLine=(a,b,cls)=>`<line class="${cls}" x1="${f1(a.x)}" y1="${f1(a.y)}" x2="${f1(b.x)}" y2="${f1(b.y)}"/>`;
const sNode=(p,label,cls='',r=14)=>`<g class="tn ${cls}"><circle cx="${f1(p.x)}" cy="${f1(p.y)}" r="${r}"/><text x="${f1(p.x)}" y="${f1(p.y)}" dominant-baseline="central" text-anchor="middle">${esc(label)}</text></g>`;
const sText=(x,y,t,cls)=>`<text class="${cls||'lab-cap'}" x="${f1(x)}" y="${f1(y)}" dominant-baseline="central" text-anchor="middle">${esc(t)}</text>`;
const cch=(cl,on,no,orig)=>`<span class="vchip${on?' on':''}${no?' no':''}">(${cl.map(l=>orig&&!orig.has(VARN(l))?`<b class="lit-new">${esc(fl(l))}</b>`:esc(fl(l))).join(' ∨ ')})</span>`;
const blk=(cap,items)=>`<div class="tree-cap mono">${esc(cap)}</div><div class="fm">${items.join('')}</div>`;
const yn=b=>b?'Yes':'No';

/* =====================================================================
   Stepper engine (same look and controls as the algorithm visualizers)
   ===================================================================== */
function parseCircuit(s){
  const parts=s.split(/[;\n]+/).map(t=>t.trim()).filter(Boolean);
  if(!parts.length)throw new Error('Type gates such as w=AND(a,b); out=NOT(w).');
  if(parts.length>6)throw new Error('Use at most 6 gates here.');
  const gates=parts.map(p=>{
    const m=p.match(/^([A-Za-z][A-Za-z0-9_]*)\s*=\s*(AND|OR|NOT)\s*\(\s*([^)]*)\)$/i);
    if(!m)throw new Error('Cannot read the gate "'+p+'". Use name=AND(a,b), name=OR(a,b) or name=NOT(a).');
    const op=m[2].toUpperCase();
    const args=m[3].split(',').map(t=>t.trim()).filter(Boolean);
    if(args.length!==(op==='NOT'?1:2))throw new Error(op+' needs '+(op==='NOT'?'1 input':'2 inputs')+' in "'+p+'".');
    args.forEach(a=>{if(!/^[A-Za-z][A-Za-z0-9_]*$/.test(a))throw new Error('"'+a+'" is not a valid wire name.');});
    return {id:m[1],op,args};
  });
  const ids=gates.map(g=>g.id);
  if(new Set(ids).size!==ids.length)throw new Error('Each gate needs its own name.');
  const inputs=[];
  gates.forEach((g,i)=>g.args.forEach(a=>{
    const j=ids.indexOf(a);
    if(j>=i)throw new Error('"'+a+'" is used before it is defined.');
    if(j<0&&!inputs.includes(a))inputs.push(a);
  }));
  if(inputs.length>4)throw new Error('Use at most 4 inputs here.');
  return {inputs,gates};
}
function evalCircuit(C,inp){
  const v={...inp};
  C.gates.forEach(g=>{
    const [a,b]=g.args.map(x=>v[x]);
    v[g.id]=g.op==='AND'?(a&&b?1:0):g.op==='OR'?(a||b?1:0):(a?0:1);
  });
  return v;
}
function gateClauses(g){
  const w=g.id,[a,b]=g.args;
  if(g.op==='AND')return [['~'+w,a],['~'+w,b],[w,'~'+a,'~'+b]];
  if(g.op==='OR')return [['~'+a,w],['~'+b,w],['~'+w,a,b]];
  return [['~'+w,'~'+a],[w,a]];
}
const gateSym={AND:'∧',OR:'∨',NOT:'¬'};
function drawCircuit(C,val,hot){
  const depth={};C.inputs.forEach(i=>{depth[i]=0;});
  C.gates.forEach(g=>{depth[g.id]=1+Math.max(...g.args.map(a=>depth[a]));});
  const maxD=Math.max(...Object.values(depth));
  const cols=Array.from({length:maxD+1},()=>[]);
  C.inputs.forEach(i=>cols[0].push(i));C.gates.forEach(g=>cols[depth[g.id]].push(g.id));
  const H=50+Math.max(...cols.map(c=>c.length))*56,W=140+maxD*150;
  const pos={};cols.forEach((c,d)=>c.forEach((id,k)=>{pos[id]={x:50+d*150,y:H/(c.length+1)*(k+1)};}));
  let s='';
  C.gates.forEach(g=>g.args.forEach(a=>{s+=sLine(pos[a],pos[g.id],'te'+(!val||val[a]?' on':'')+(val&&val[a]?' one':''));}));
  C.inputs.forEach(i=>{s+=sNode(pos[i],i,(val?(val[i]?'vis':'h-rose'):''),16);});
  C.gates.forEach(g=>{
    const p=pos[g.id];
    s+=`<g class="tn${val?(val[g.id]?' vis':' h-rose'):''}${hot===g.id?' cur':''}"><rect x="${f1(p.x-32)}" y="${f1(p.y-15)}" width="64" height="30" rx="10"/><text x="${f1(p.x)}" y="${f1(p.y)}" dominant-baseline="central" text-anchor="middle">${gateSym[g.op]} ${esc(g.id)}</text></g>`;
  });
  const o=pos[C.gates[C.gates.length-1].id];
  s+=sText(o.x+58,o.y,'OUTPUT');
  return svgW(W,H,s,'Boolean circuit');
}
const modCircuit={
  presets:[
    {l:'¬(a ∧ b)',inst:{text:'w=AND(a,b); out=NOT(w)'}},
    {l:'a ∧ ¬a (No)',inst:{text:'n=NOT(a); out=AND(a,n)'}},
    {l:'(a ∨ b) ∧ ¬c',inst:{text:'p=OR(a,b); q=NOT(c); out=AND(p,q)'}}],
  inputHtml:`<label class="lab">Gates <input class="in" data-i="text" style="width:min(340px,60vw)" spellcheck="false" aria-label="Circuit gates"></label>`,
  read:h=>({text:h.querySelector('[data-i=text]').value}),
  write:(h,i)=>{h.querySelector('[data-i=text]').value=i.text;},
  steps:[
    `Give every wire a variable: the inputs and each gate output w.`,
    `AND (w = a ∧ b): (¬w ∨ a), (¬w ∨ b), (w ∨ ¬a ∨ ¬b)`,
    `OR (w = a ∨ b): (¬a ∨ w), (¬b ∨ w), (¬w ∨ a ∨ b)`,
    `NOT (w = ¬a): (¬w ∨ ¬a), (w ∨ a)`,
    `Add the clause (out) to force the output wire true.`,
    `Circuit-SAT is Yes ⇔ SAT is Yes.`],
  legend:[['k-green','Wire value 1'],['k-ring-rose','Wire value 0'],['k-ring-blue','Gate being translated']],
  gen(inst){
    const C=parseCircuit(inst.text);
    const outId=C.gates[C.gates.length-1].id;
    const allVars=[...C.inputs,...C.gates.map(g=>g.id)];
    const clauses=[];const F=[];
    const extra=from=>blk('CNF formula so far ('+clauses.length+' clause'+(clauses.length===1?'':'s')+')',clauses.map((c,i)=>cch(c,i>=from)));
    F.push({board:drawCircuit(C),chips:[['inputs',C.inputs.join(', ')],['gates',C.gates.length]],note:`The circuit has ${C.inputs.length} input${C.inputs.length===1?'':'s'} (${C.inputs.join(', ')}) and ${C.gates.length} gate${C.gates.length===1?'':'s'}. The goal is a CNF formula that is satisfiable exactly when some input makes ${outId} equal 1.`,line:[]});
    F.push({board:drawCircuit(C),chips:[['variables',allVars.length]],note:`Every wire gets a variable: ${allVars.join(', ')}.`,line:[1]});
    C.gates.forEach(g=>{
      const from=clauses.length;gateClauses(g).forEach(c=>clauses.push(c));
      const desc=g.op==='NOT'?`${g.id} = ¬${g.args[0]}`:`${g.id} = ${g.args[0]} ${gateSym[g.op]} ${g.args[1]}`;
      F.push({board:drawCircuit(C,null,g.id),chips:[['gate',desc],['clauses',clauses.length]],note:`Gate ${desc}. These ${clauses.length-from} clauses are satisfied exactly when ${g.id} really equals the gate’s output.`,line:[g.op==='AND'?2:g.op==='OR'?3:4],extra:extra(from)});
    });
    clauses.push([outId]);
    F.push({board:drawCircuit(C,null,outId),chips:[['clauses',clauses.length]],note:`Add the clause (${outId}) so that the output wire must be true.`,line:[5],extra:extra(clauses.length-1)});
    let found=null;
    for(let m=0;m<(1<<C.inputs.length)&&!found;m++){
      const inp={};C.inputs.forEach((x,i)=>{inp[x]=m>>i&1;});
      const val=evalCircuit(C,inp);if(val[outId])found={inp,val};
    }
    const sat=solveSat(clauses);
    if(found){
      const a={};allVars.forEach(v=>{a[v]=!!found.val[v];});
      const ok=clauses.every(c=>clT(c,a));
      F.push({board:drawCircuit(C,found.val),chips:[['Circuit-SAT',yn(true),true],['SAT',yn(!!sat),true]],
        note:`(⇒) Input ${C.inputs.map(x=>x+' = '+found.inp[x]).join(', ')} makes the output 1. Setting each wire variable to its wire’s value ${ok?'satisfies every clause':'fails'}. (⇐) Any satisfying assignment must agree with the gates, so its input values are a Circuit-SAT solution.`,
        line:[6],extra:blk('All '+clauses.length+' clauses are true',clauses.map(c=>cch(c,true)))});
    }else{
      F.push({board:drawCircuit(C),chips:[['Circuit-SAT',yn(false),true],['SAT',yn(!!sat),true]],
        note:`None of the ${1<<C.inputs.length} inputs makes the output 1, and the formula has no satisfying assignment either. The two answers agree.`,line:[6],extra:extra(clauses.length)});
    }
    return F;
  }
};

/* =====================================================================
   2. SAT -> 3SAT
   ===================================================================== */
function to3(c,fresh){
  const n=c.length;
  if(n===3)return {line:1,out:[c.slice()],zs:[],txt:'3 literals: keep it.'};
  if(n===2){const z=fresh('z');return {line:2,out:[[c[0],c[1],z],[c[0],c[1],NEG(z)]],zs:[z],txt:`2 literals: add a fresh variable ${z}, once positive and once negative.`};}
  if(n===1){const y=fresh('y'),z=fresh('z');return {line:3,out:[[c[0],y,z],[c[0],y,NEG(z)],[c[0],NEG(y),z],[c[0],NEG(y),NEG(z)]],zs:[y,z],txt:`1 literal: add fresh variables ${y} and ${z} in all four sign combinations.`};}
  const zs=[];for(let i=0;i<n-3;i++)zs.push(fresh('z'));
  const out=[[c[0],c[1],zs[0]]];
  for(let i=1;i<n-3;i++)out.push([NEG(zs[i-1]),c[i+1],zs[i]]);
  out.push([NEG(zs[n-4]),c[n-2],c[n-1]]);
  return {line:4,out,zs,txt:`${n} literals: a chain of ${n-2} clauses using ${n-3} new variable${n-3===1?'':'s'} (${zs.join(', ')}).`};
}
const modSat3={
  presets:[
    {l:'5-literal clause',inst:{text:'(x1 | x2 | x3 | x4 | x5)'}},
    {l:'Mixed sizes',inst:{text:'(x | y) & (~x) & (x | ~y | z)'}},
    {l:'Unsatisfiable',inst:{text:'(x) & (~x)'}}],
  inputHtml:`<label class="lab">Formula <input class="in" data-i="text" style="width:min(340px,60vw)" spellcheck="false" aria-label="CNF formula"></label>`,
  read:h=>({text:h.querySelector('[data-i=text]').value}),
  write:(h,i)=>{h.querySelector('[data-i=text]').value=i.text;},
  steps:[
    `|c| = 3: keep it.`,
    `|c| = 2, c = (l₁ ∨ l₂): (l₁ ∨ l₂ ∨ z), (l₁ ∨ l₂ ∨ ¬z)`,
    `|c| = 1, c = (l): (l ∨ y ∨ z), (l ∨ y ∨ ¬z), (l ∨ ¬y ∨ z), (l ∨ ¬y ∨ ¬z)`,
    `|c| = n > 3: a chain with n − 3 new variables: (l₁ ∨ l₂ ∨ z₁), (¬z₁ ∨ l₃ ∨ z₂), …, (¬zₙ₋₃ ∨ lₙ₋₁ ∨ lₙ)`,
    `The original formula is satisfiable ⇔ the new formula is satisfiable.`],
  legend:[],
  gen(inst){
    const cnf=parseCNF(inst.text,{maxC:5,maxL:6,maxV:6});
    const used=new Set(varsOf(cnf));const orig=new Set(used);const cnt={};
    const fresh=p=>{let n;do{cnt[p]=(cnt[p]||0)+1;n=p+cnt[p];}while(used.has(n));used.add(n);return n;};
    const conv=cnf.map(c=>to3(c,fresh));
    const F=[];const news=[];
    const board=(cur,from)=>
      blk('Original formula f',cnf.map((c,i)=>cch(c,i===cur,cur!==null&&i>cur)))+'<div style="height:14px"></div>'+
      blk('3SAT formula f′ ('+news.length+' clause'+(news.length===1?'':'s')+')',news.map((c,i)=>cch(c,i>=from,false,orig)));
    F.push({board:board(null,99),chips:[['clauses in f',cnf.length],['variables',used.size]],note:`The input formula f has ${cnf.length} clause${cnf.length===1?'':'s'} of size ${cnf.map(c=>c.length).join(', ')}. Every clause must end up with exactly 3 literals.`,line:[]});
    cnf.forEach((c,i)=>{
      const from=news.length;conv[i].out.forEach(x=>news.push(x));
      F.push({board:board(i,from),chips:[['clause',i+1+' of '+cnf.length],['new clauses',conv[i].out.length],['f′ size',news.length]],note:`Clause ${fc(c)}: ${conv[i].txt}`,line:[conv[i].line]});
    });
    const a=solveSat(cnf);const b=solveSat(news);
    if(a){
      const ext={...a};
      conv.forEach((cv,i)=>{
        const c=cnf[i],n=c.length;
        if(n>3){
          const t=c.findIndex(l=>litT(l,a))+1;
          cv.zs.forEach((z,j)=>{ext[z]=(j+1)<=t-2;});
        }else cv.zs.forEach(z=>{ext[z]=false;});
      });
      const ok=news.every(c=>clT(c,ext));
      F.push({board:board(null,99),chips:[['SAT',yn(true),true],['3SAT',yn(!!b),true]],
        note:`(⇒) f is satisfied by ${showAssign(varsOf(cnf),a)}. Setting the new variables as in the proof (z’s before the first true literal true, the rest false) satisfies all ${news.length} new clauses${ok?'':' (check failed)'}. (⇐) Any assignment satisfying f′ must make a literal of every original clause true.`,line:[5]});
    }else{
      F.push({board:board(null,99),chips:[['SAT',yn(false),true],['3SAT',yn(!!b),true]],
        note:`f has no satisfying assignment, and neither does f′ (checked exhaustively). The two answers agree.`,line:[5]});
    }
    return F;
  }
};

/* =====================================================================
   3. HC -> TSP
   ===================================================================== */
function drawHC(G,pos,mode,tour,W,H){
  const n=G.V.length,adj=adjMat(n,G.E);
  const tourSet=new Set();
  if(tour)for(let i=0;i<tour.length-1;i++)tourSet.add(Math.min(tour[i],tour[i+1])+'-'+Math.max(tour[i],tour[i+1]));
  let s='',labels='';
  for(let a=0;a<n;a++)for(let b=a+1;b<n;b++){
    const inG=adj[a][b];
    if(mode<1&&!inG)continue;
    const key=a+'-'+b,inT=tourSet.has(key);
    let cls=inG?'te on':'te dash';
    if(tour){cls=inT?'te hot':(inG?'te':'te dash dim');}
    s+=sLine(pos[a],pos[b],cls);
    if(mode>=2){
      const m=mid(pos[a],pos[b],.36);
      labels+=`<text class="ew ${inG?'w1':'w2'}${inT?' hot':''}" x="${f1(m.x)}" y="${f1(m.y)}" dominant-baseline="central" text-anchor="middle">${inG?1:2}</text>`;
    }
  }
  const nodes=pos.map((p,i)=>sNode(p,G.V[i],'vis')).join('');
  return svgW(W,H,s+labels+nodes,'Graph');
}
const mid=(a,b,t)=>({x:a.x+(b.x-a.x)*t,y:a.y+(b.y-a.y)*t});
const modHC={
  presets:[
    {l:'Square (Yes)',inst:{text:'1-2, 2-3, 3-4, 4-1'}},
    {l:'Square minus 4–1 (No)',inst:{text:'1-2, 2-3, 3-4'}},
    {l:'Pentagon + chord',inst:{text:'1-2, 2-3, 3-4, 4-5, 5-1, 1-3'}},
    {l:'Hexagon + chord',inst:{text:'1-2, 2-3, 3-4, 4-5, 5-6, 6-1, 1-4'}},
    {l:'K2,4 (No)',inst:{text:'1-3, 1-4, 1-5, 1-6, 2-3, 2-4, 2-5, 2-6'}}],
  inputHtml:`<label class="lab">Edges <input class="in" data-i="text" style="width:min(320px,58vw)" spellcheck="false" aria-label="Edges of G"></label>`,
  read:h=>({text:h.querySelector('[data-i=text]').value}),
  write:(h,i)=>{h.querySelector('[data-i=text]').value=i.text;},
  steps:[
    `Keep the same vertex set V.`,
    `Build a complete graph G′ on V.`,
    `Edge weight is 1 if the edge is in G, and 2 if it is not.`,
    `Set k = |V|.`,
    `A tour has exactly |V| edges, so weight ≤ |V| forces every edge to weigh 1.`,
    `HC(G) = Yes ⇔ TSP(G′, k) = Yes.`],
  legend:[['k-line','Edge of G, weight 1'],['k-dash-amber','New edge, weight 2'],['k-line-green','Best tour']],
  gen(inst){
    const G=parseEdges(inst.text,7);const n=G.V.length;
    if(n<3)throw new Error('Use at least 3 vertices.');
    const W=360,H=270,pos=circ(n,180,135,100);
    const adj=adjMat(n,G.E);
    const wt=(a,b)=>adj[a][b]?1:2;
    const best=tspBest(n,wt);
    const hc=best.w===n;
    const F=[];
    F.push({board:drawHC(G,pos,0,null,W,H),chips:[['|V|',n],['|E|',G.E.length]],note:`The HC instance: graph G with ${n} vertices and ${G.E.length} edges. Is there a cycle through every vertex using only these edges?`,line:[]});
    F.push({board:drawHC(G,pos,1,null,W,H),chips:[['|V|',n],['edges in G′',n*(n-1)/2]],note:`Keep the vertices and make the graph complete: every pair now has an edge. The dashed ones are new.`,line:[1,2]});
    F.push({board:drawHC(G,pos,2,null,W,H),chips:[['weight 1',G.E.length],['weight 2',n*(n-1)/2-G.E.length]],note:`Weight 1 for edges that were in G, weight 2 for the new ones.`,line:[3]});
    F.push({board:drawHC(G,pos,2,null,W,H),chips:[['k',n,true]],note:`Set k = |V| = ${n}. A tour has exactly ${n} edges and each weighs at least 1, so a tour of weight ≤ ${n} can only use weight-1 edges.`,line:[4,5]});
    const tourStr=best.tour.map(i=>G.V[i]).join(' → ');
    F.push({board:drawHC(G,pos,2,best.tour,W,H),chips:[['best tour weight',best.w,true],['k',n]],
      note:hc?`The cheapest tour is ${tourStr}, weight ${best.w} = k. All its edges weigh 1, so they are all edges of G: it is a Hamiltonian cycle of G.`:`The cheapest tour (${tourStr}) has weight ${best.w} > k = ${n}. Every tour must use at least one weight-2 edge, which would be a missing edge of G.`,line:[5]});
    F.push({board:drawHC(G,pos,2,hc?best.tour:null,W,H),chips:[['HC(G)',yn(hc),true],['TSP(G′, '+n+')',yn(best.w<=n),true]],note:`Both answers are ${yn(hc)}. The reduction preserves the answer, and it only had to weigh ${n*(n-1)/2} edges.`,line:[6]});
    return F;
  }
};

/* =====================================================================
   4. SAT -> Clique
   ===================================================================== */
function cliqueModel(cnf){
  const V=[];cnf.forEach((c,i)=>c.forEach((l,j)=>V.push({lit:l,i,j,id:V.length})));
  const E=[];
  for(let a=0;a<V.length;a++)for(let b=a+1;b<V.length;b++)
    if(V[a].i!==V[b].i&&V[a].lit!==NEG(V[b].lit))E.push([a,b]);
  return {V,E,m:cnf.length};
}
function drawClique(M,o){
  o=o||{};
  const m=M.m,colw=Math.max(100,Math.min(150,560/m));
  const sizes=[...Array(m).keys()].map(i=>M.V.filter(v=>v.i===i).length);
  const maxL=Math.max(...sizes);
  const W=40+colw*m,H=70+maxL*50;
  const pos=M.V.map(v=>({x:20+colw*v.i+colw/2,y:62+v.j*50+(maxL-sizes[v.i])*25}));
  const shown=o.shown===undefined?m:o.shown;
  const hot=o.hot||null;
  let s='';
  const HUE=['blue','green','amber','rose'];
  for(let i=0;i<m;i++)if(i<shown)s+=sText(20+colw*i+colw/2,22,'C'+String(i+1).replace(/\d/g,d=>'₀₁₂₃₄₅₆₇₈₉'[d]),'lab-h h-'+HUE[i%4]);
  if(o.edges)M.E.forEach(([a,b])=>{
    const both=hot&&hot.has(a)&&hot.has(b);
    s+=sLine(pos[a],pos[b],hot?(both?'te hot':'te dim'):'te');
  });
  M.V.forEach((v,idx)=>{if(v.i<shown)s+=sNode(pos[idx],fl(v.lit),'h-'+HUE[v.i%4]+' '+(hot?(hot.has(idx)?'vis':'dim'):(o.fresh===v.i?'cur':'')),16);});
  return svgW(W,H,s,'Clique graph built from the formula');
}
const modClique={
  presets:[
    {l:'(x ∨ y) ∧ (¬x ∨ y)',inst:{text:'(x | y) & (~x | y)'}},
    {l:'Three clauses',inst:{text:'(x | ~y | z) & (~x | y) & (~x | ~y | z)'}},
    {l:'Unsatisfiable',inst:{text:'(x) & (~x)'}}],
  inputHtml:`<label class="lab">Formula <input class="in" data-i="text" style="width:min(340px,60vw)" spellcheck="false" aria-label="CNF formula"></label>`,
  read:h=>({text:h.querySelector('[data-i=text]').value}),
  write:(h,i)=>{h.querySelector('[data-i=text]').value=i.text;},
  steps:[
    `For each literal l in clause Cᵢ, make a vertex (l, i).`,
    `Join (l, i) and (l′, j) if and only if i ≠ j and l′ ≠ ¬l.`,
    `Set k = m, the number of clauses.`,
    `(⇒) Pick one true literal from each clause: they form a clique of size m.`,
    `(⇐) A clique of size m has one vertex per clause: set its literals true.`,
    `f is satisfiable ⇔ G has a clique of size k.`],
  legend:[['k-violet','In the clique'],['k-line-violet','Clique edge'],['','Ring color marks the clause']],
  gen(inst){
    const cnf=parseCNF(inst.text,{maxC:4,maxL:4,maxV:5});
    const M=cliqueModel(cnf);const m=M.m;
    const F=[];
    F.push({board:`<div class="fm" style="justify-content:center">${cnf.map(c=>cch(c,true)).join('')}</div>`,chips:[['clauses m',m],['literals',M.V.length]],note:`The SAT instance f has ${m} clauses. We will build a graph with one vertex per literal occurrence.`,line:[]});
    for(let i=0;i<m;i++)F.push({board:drawClique(M,{shown:i+1,fresh:i}),chips:[['vertices so far',M.V.filter(v=>v.i<=i).length]],note:`Clause C${i+1} = ${fc(cnf[i])}: one vertex per literal. Vertices of the same clause are never joined.`,line:[1]});
    F.push({board:drawClique(M,{edges:true}),chips:[['vertices',M.V.length],['edges',M.E.length]],note:`Join two vertices exactly when they sit in different clauses and are not complementary (x and ¬x). ${M.E.length} edges, found by testing every pair.`,line:[2]});
    F.push({board:drawClique(M,{edges:true}),chips:[['k',m,true]],note:`k = m = ${m}. A clique can use at most one vertex per clause, so size ${m} means exactly one per clause.`,line:[3]});
    const a=solveSat(cnf);
    // search for a clique of size m: one vertex per clause
    let clique=null;
    const adj=adjMat(M.V.length,M.E);
    (function pick(i,ch){
      if(clique)return;
      if(i===m){clique=ch.slice();return;}
      M.V.forEach((v,idx)=>{if(v.i===i&&ch.every(c=>adj[c][idx]))pick(i+1,[...ch,idx]);});
    })(0,[]);
    if(a){
      const sel=cnf.map((c,i)=>{const j=c.findIndex(l=>litT(l,a));return M.V.findIndex(v=>v.i===i&&v.j===j);});
      F.push({board:drawClique(M,{edges:true,hot:new Set(sel)}),chips:[['assignment',showAssign(varsOf(cnf),a)]],note:`(⇒) f is satisfied by ${showAssign(varsOf(cnf),a)}. Pick one true literal per clause: ${sel.map(i=>fl(M.V[i].lit)+' in C'+(M.V[i].i+1)).join(', ')}. No two are complementary, so they are pairwise joined: a clique of size ${m}.`,line:[4]});
      const back={};clique.forEach(i=>{const l=M.V[i].lit;back[VARN(l)]=l[0]!=='~';});
      varsOf(cnf).forEach(v=>{if(!(v in back))back[v]=false;});
      const ok=cnf.every(c=>clT(c,back));
      F.push({board:drawClique(M,{edges:true,hot:new Set(clique)}),chips:[['SAT',yn(true),true],['Clique(G, '+m+')',yn(true),true]],note:`(⇐) A clique of size ${m}: ${clique.map(i=>fl(M.V[i].lit)).join(', ')}. Setting those literals true is consistent and ${ok?'satisfies every clause':'fails'}.`,line:[5,6]});
    }else{
      F.push({board:drawClique(M,{edges:true}),chips:[['SAT',yn(false),true],['Clique(G, '+m+')',yn(!!clique),true]],note:`Every way of choosing one vertex per clause contains a complementary pair, so no clique of size ${m} exists. f is unsatisfiable too. The two answers agree.`,line:[5,6]});
    }
    return F;
  }
};

/* =====================================================================
   5. VC <-> IS  (and Clique -> IS by complement)
   ===================================================================== */
function drawG(G,pos,opts){
  opts=opts||{};
  let s='';
  const E=opts.E||G.E;
  E.forEach(([a,b])=>{s+=sLine(pos[a],pos[b],opts.edgeCls||'te on');});
  pos.forEach((p,i)=>{s+=sNode(p,G.V[i],opts.node?opts.node(i):'',17);});
  return s;
}
const modVCIS={
  presets:[
    {l:'Path a–b–c, VC k=1',inst:{mode:'vc2is',k:1,text:'a-b, b-c'}},
    {l:'Path a–b–c, IS j=2',inst:{mode:'is2vc',k:2,text:'a-b, b-c'}},
    {l:'Triangle + tail',inst:{mode:'vc2is',k:2,text:'a-b, b-c, c-a, c-d'}},
    {l:'5-cycle (No)',inst:{mode:'vc2is',k:2,text:'1-2, 2-3, 3-4, 4-5, 5-1'}},
    {l:'Clique → IS',inst:{mode:'clique2is',k:3,text:'a-b, a-c, b-c, c-d, d-e'}}],
  inputHtml:`<select class="in" data-i="mode" aria-label="Direction"><option value="vc2is">VC → IS</option><option value="is2vc">IS → VC</option><option value="clique2is">Clique → IS</option></select>
    <label class="lab">bound <input class="in x" type="number" min="0" data-i="k" aria-label="Bound"></label>
    <label class="lab">Edges <input class="in" data-i="text" style="width:min(260px,50vw)" spellcheck="false" aria-label="Edges of G"></label>`,
  read:h=>({mode:h.querySelector('[data-i=mode]').value,k:parseInt(h.querySelector('[data-i=k]').value,10),text:h.querySelector('[data-i=text]').value}),
  write:(h,i)=>{h.querySelector('[data-i=mode]').value=i.mode;h.querySelector('[data-i=k]').value=i.k;h.querySelector('[data-i=text]').value=i.text;},
  steps:[
    `Start from the instance: the graph G and a bound.`,
    `Lemma: S is independent ⇔ V − S is a vertex cover.`,
    `VC → IS: VC(G, k) becomes IS(G, |V| − k).`,
    `IS → VC: IS(G, j) becomes VC(G, |V| − j).`,
    `Clique → IS: complement the graph and keep k.`,
    `The two answers are equal. The graph is unchanged (or complemented), so the conversion is fast.`],
  legend:[['k-amber','In the vertex cover'],['k-teal','In the independent set'],['k-violet','In the clique']],
  gen(inst){
    const G=parseEdges(inst.text,10);const n=G.V.length;
    if(!Number.isInteger(inst.k)||inst.k<0||inst.k>n)throw new Error('The bound must be a whole number from 0 to '+n+'.');
    const k=inst.k,F=[];
    const names=m=>'{'+maskList(m,n).map(i=>G.V[i]).join(', ')+'}';
    const pos=circ(n,150,125,88);
    const one=(nodeFn,edgeCls)=>svgW(300,250,drawG(G,pos,{node:nodeFn,edgeCls}),'Graph');
    if(inst.mode==='clique2is'){
      const A=adjMat(n,G.E);const cE=[];
      for(let a=0;a<n;a++)for(let b=a+1;b<n;b++)if(!A[a][b])cE.push([a,b]);
      const cl=maxClique(n,A);const w=cl.size;
      const two=(S)=>{
        const nf=i=>S&&(S>>i&1)?'vis clq':(S?'dim':'');
        const nf2=i=>S&&(S>>i&1)?'cur':(S?'dim':'');
        return svgW(620,250,`<g>${drawG(G,pos,{node:nf})}</g><g transform="translate(320,0)">${drawG(G,pos,{E:cE,node:nf2})}</g>${sText(150,244,'G')}${sText(470,244,'complement of G')}`,'G and its complement');
      };
      F.push({board:one(()=>'' ),chips:[['|V|',n],['k',k]],note:`Instance: Clique(G, ${k}). Is there a set of ${k} vertices that are all joined to each other?`,line:[1]});
      F.push({board:svgW(620,250,`<g>${drawG(G,pos)}</g><g transform="translate(320,0)">${drawG(G,pos,{E:cE})}</g>${sText(150,244,'G')}${sText(470,244,'complement of G')}`,'G and its complement'),chips:[['edges in G',G.E.length],['edges in complement',cE.length]],note:`Complement the graph: join two vertices exactly when G has no edge between them. Keep k = ${k}.`,line:[5]});
      F.push({board:two(cl.mask),chips:[['largest clique',names(cl.mask)],['size',w]],note:`A largest clique of G is ${names(cl.mask)} (size ${w}). In the complement the same vertices have no edges between them, so they form an independent set.`,line:[5]});
      F.push({board:two(w>=k?cl.mask:0),chips:[['Clique(G, '+k+')',yn(w>=k),true],['IS(complement, '+k+')',yn(w>=k),true]],note:`Both answers are ${yn(w>=k)} because the largest clique of G has size ${w}${w>=k?' ≥ ':' < '}${k}.`,line:[6]});
      return F;
    }
    const vc=minVC(n,G.E);const mv=vc.size,mi=n-mv;
    const coverNode=m=>i=>(m>>i&1)?'vis':'cur';
    const isVC=inst.mode==='vc2is';
    const newB=n-k;
    const startTxt=isVC?`Instance: VC(G, ${k}). Is there a vertex cover with at most ${k} vertices?`:`Instance: IS(G, ${k}). Is there an independent set with at least ${k} vertices?`;
    F.push({board:one(()=>'' ),chips:[['|V|',n],[isVC?'k':'j',k]],note:startTxt,line:[1]});
    F.push({board:one(coverNode(vc.mask)),chips:[['smallest cover',names(vc.mask)],['size',mv],['complement size',mi]],note:`A smallest vertex cover is ${names(vc.mask)}. By the lemma, the vertices left over, ${names(((1<<n)-1)^vc.mask)}, form an independent set (the largest one, size ${mi}).`,line:[2]});
    F.push({board:one(()=>'' ),chips:[[isVC?'new bound j = |V| − k':'new bound k = |V| − j',newB,true]],note:isVC?`Keep G and ask IS(G, ${newB}), because ${n} − ${k} = ${newB}.`:`Keep G and ask VC(G, ${newB}), because ${n} − ${k} = ${newB}.`,line:[isVC?3:4]});
    const ansVC=mv<=(isVC?k:newB),ansIS=mi>=(isVC?newB:k);
    const yes=ansVC;
    F.push({board:one(coverNode(vc.mask)),chips:[['VC(G, '+(isVC?k:newB)+')',yn(ansVC),true],['IS(G, '+(isVC?newB:k)+')',yn(ansIS),true]],
      note:`Both answers are ${yn(yes)}: the smallest cover has ${mv} ${mv===1?'vertex':'vertices'} (${mv<=(isVC?k:newB)?'≤':'>'} ${isVC?k:newB}) and the largest independent set has ${mi} ${mi===1?'vertex':'vertices'} (${mi>=(isVC?newB:k)?'≥':'<'} ${isVC?newB:k}).`,line:[6]});
    return F;
  }
};

/* =====================================================================
   6. SAT -> VC
   ===================================================================== */
function vcModel(cnf){
  const vs=varsOf(cnf);const V=[],E=[],vid={};
  vs.forEach(v=>{
    vid[v]=V.length;V.push({k:'var',lit:v});
    vid['~'+v]=V.length;V.push({k:'var',lit:'~'+v});
    E.push([vid[v],vid['~'+v],'var']);
  });
  cnf.forEach((c,i)=>{
    const ids=c.map((l,j)=>{V.push({k:'cl',lit:l,i,j});return V.length-1;});
    for(let a=0;a<ids.length;a++)for(let b=a+1;b<ids.length;b++)E.push([ids[a],ids[b],'cl']);
    ids.forEach((id,j)=>E.push([id,vid[c[j]],'con']));
  });
  const k=vs.length+cnf.reduce((s,c)=>s+c.length-1,0);
  return {vs,V,E,k,n:vs.length,m:cnf.length,vid,cnf};
}
function vcLayout(M){
  const W=Math.max(460,M.n*150,M.m*160),H=250;
  const pos=[];
  M.vs.forEach((v,i)=>{
    const cx=W*(i+.5)/M.n;
    pos[M.vid[v]]={x:cx-32,y:42};pos[M.vid['~'+v]]={x:cx+32,y:42};
  });
  M.cnf.forEach((c,i)=>{
    const cx=W*(i+.5)/M.m,cy=185,s=c.length;
    const r=s===1?0:s===2?30:s===3?36:40;
    const ids=M.V.map((v,idx)=>v.k==='cl'&&v.i===i?idx:-1).filter(x=>x>=0);
    ids.forEach((id,j)=>{
      const ang=s===2?(j?Math.PI:0):-Math.PI/2+j*2*Math.PI/s;
      pos[id]={x:cx+r*Math.cos(ang),y:cy+(s===3?6:0)+r*Math.sin(ang)};
    });
  });
  return {W,H,pos};
}
function drawVC(M,o){
  o=o||{};
  const {W,H,pos}=vcLayout(M);
  const showV=o.vars!==false,cl=o.cl===undefined?M.m:o.cl,con=o.con!==false;
  const shownIdx=idx=>{const v=M.V[idx];return v.k==='var'?showV:v.i<cl;};
  let s='';
  M.E.forEach(([a,b,t])=>{
    if(!shownIdx(a)||!shownIdx(b))return;
    if(t==='con'&&!o.con)return;
    s+=sLine(pos[a],pos[b],'te e-'+t);
  });
  M.V.forEach((v,idx)=>{
    if(!shownIdx(idx))return;
    let cls='';
    if(o.cover){cls=o.cover.has(idx)?'vis':'';if(o.out&&o.out.has(idx))cls='cur';}
    else if(o.fresh!==undefined&&v.k==='cl'&&v.i===o.fresh)cls='cur fresh';
    s+=sNode(pos[idx],fl(v.lit),cls,v.k==='var'?17:15);
  });
  if(showV)s+=sText(W/2,12,'VARIABLE EDGES');
  if(cl>0)s+=sText(W/2,H-4,'CLAUSE CLIQUES');
  return svgW(W,H,s,'Vertex cover graph built from the formula');
}
function vcCover(M,a){
  const cover=new Set(),out=new Set();
  M.vs.forEach(v=>cover.add(M.vid[a[v]?v:'~'+v]));
  M.cnf.forEach((c,i)=>{
    const ids=M.V.map((v,idx)=>v.k==='cl'&&v.i===i?idx:-1).filter(x=>x>=0);
    const keep=c.findIndex(l=>litT(l,a));
    ids.forEach((id,j)=>{if(j===keep)out.add(id);else cover.add(id);});
  });
  return {cover,out};
}
const modVC={
  presets:[
    {l:'(x ∨ y) ∧ (¬x ∨ ¬y)',inst:{text:'(x | y) & (~x | ~y)'}},
    {l:'(x ∨ ¬y ∨ ¬z) ∧ (¬x ∨ y)',inst:{text:'(x | ~y | ~z) & (~x | y)'}},
    {l:'Unsatisfiable',inst:{text:'(x) & (~x)'}}],
  inputHtml:`<label class="lab">Formula <input class="in" data-i="text" style="width:min(340px,60vw)" spellcheck="false" aria-label="CNF formula"></label>`,
  read:h=>({text:h.querySelector('[data-i=text]').value}),
  write:(h,i)=>{h.querySelector('[data-i=text]').value=i.text;},
  steps:[
    `Variable edges: for each variable xᵢ, make vertices xᵢ and ¬xᵢ and join them.`,
    `Clause cliques: for each clause c, make |c| vertices, one per literal, and join them all.`,
    `Connections: join each clause vertex to the variable vertex of its literal.`,
    `k = n + Σ(|c| − 1).`,
    `(⇒) Cover the true literal of each variable, and in each clause leave out one true-literal vertex.`,
    `(⇐) Set a literal true when its variable vertex is in the cover.`],
  legend:[['k-amber','In the cover'],['k-ring-green','Left out (true literal)'],['k-line-blue','Variable edge'],['k-line-violet','Clause clique'],['k-dash','Connection']],
  gen(inst){
    const cnf=parseCNF(inst.text,{maxC:4,maxL:3,maxV:4});
    const M=vcModel(cnf);
    const F=[];
    F.push({board:`<div class="fm" style="justify-content:center">${cnf.map(c=>cch(c,true)).join('')}</div>`,chips:[['n variables',M.n],['m clauses',M.m]],note:`The SAT instance f has ${M.n} variable${M.n===1?'':'s'} and ${M.m} clause${M.m===1?'':'s'}.`,line:[]});
    F.push({board:drawVC(M,{cl:0,con:false}),chips:[['vertices',2*M.n],['edges',M.n]],note:`One edge per variable, joining xi and ¬xi. A cover needs at least one end of every variable edge, so at least ${M.n} vertices.`,line:[1]});
    for(let i=0;i<M.m;i++)F.push({board:drawVC(M,{cl:i+1,con:false,fresh:i}),chips:[['clause',i+1+' of '+M.m],['clique size',cnf[i].length]],note:`Clause ${fc(cnf[i])}: a clique on ${cnf[i].length} new ${cnf[i].length===1?'vertex':'vertices'}. A clique of size ${cnf[i].length} needs at least ${cnf[i].length-1} cover ${cnf[i].length-1===1?'vertex':'vertices'}.`,line:[2]});
    F.push({board:drawVC(M,{con:true}),chips:[['vertices',M.V.length],['edges',M.E.length]],note:`Connect every clause vertex to the variable vertex with the same literal (dashed).`,line:[3]});
    F.push({board:drawVC(M,{con:true}),chips:[['k',M.k,true]],note:`k = n + Σ(|c| − 1) = ${M.n} + ${cnf.map(c=>c.length-1).join(' + ')} = ${M.k}. No cover can be smaller than this; a cover of exactly this size exists only if f is satisfiable.`,line:[4]});
    const a=solveSat(cnf);
    const adjE=M.E.map(([x,y])=>(1<<x)|(1<<y));
    const mv=(()=>{const N=M.V.length;let bs=N;for(let m=0;m<(1<<N);m++){const c=popc(m);if(c<bs&&adjE.every(e=>m&e))bs=c;}return bs;})();
    if(a){
      const {cover,out}=vcCover(M,a);
      const ok=M.E.every(([x,y])=>cover.has(x)||cover.has(y))&&cover.size===M.k;
      F.push({board:drawVC(M,{con:true,cover,out}),chips:[['assignment',showAssign(M.vs,a)],['cover size',cover.size],['k',M.k]],note:`(⇒) f is satisfied by ${showAssign(M.vs,a)}. Cover the true literal of each variable, and in each clause leave out one vertex with a true literal (ringed). The cover has ${cover.size} vertices and ${ok?'touches every edge':'misses an edge'}.`,line:[5]});
      F.push({board:drawVC(M,{con:true,cover,out}),chips:[['SAT',yn(true),true],['VC(G, '+M.k+')',yn(mv<=M.k),true]],note:`(⇐) Read the cover back: a literal is true when its variable vertex is in the cover. In each clique one vertex is out, and its connection edge forces its literal vertex into the cover, so every clause has a true literal. Smallest cover found by search: ${mv}.`,line:[6]});
    }else{
      F.push({board:drawVC(M,{con:true}),chips:[['SAT',yn(false),true],['VC(G, '+M.k+')',yn(mv<=M.k),true],['smallest cover',mv]],note:`f is unsatisfiable, and the smallest vertex cover has ${mv} vertices, more than k = ${M.k}. The two answers agree.`,line:[5,6]});
    }
    return F;
  }
};

/* =====================================================================
   Static figures that reuse the drawing code
   ===================================================================== */
function cliqueFigure(){
  const cnf=[['x','~y','z'],['~x','y'],['~x','~y','z']];
  const M=cliqueModel(cnf);
  const hot=new Set([M.V.findIndex(v=>v.i===0&&v.lit==='z'),M.V.findIndex(v=>v.i===1&&v.lit==='y'),M.V.findIndex(v=>v.i===2&&v.lit==='z')]);
  return `<div class="widget fig-clique">${drawClique(M,{edges:true,hot})}<p class="cap">Graph for f = (x ∨ ¬y ∨ z) ∧ (¬x ∨ y) ∧ (¬x ∨ ¬y ∨ z). The highlighted vertices are the clique for x = 0, y = 1, z = 1.</p></div>`;
}
function vcFigure(){
  const cnf=[['x','~y','~z'],['~x','y']];
  const M=vcModel(cnf);const a={x:false,y:true,z:false};
  const {cover,out}=vcCover(M,a);
  return `<div class="widget fig-vc">${drawVC(M,{con:true,cover,out})}<p class="cap">Graph for f = (x ∨ ¬y ∨ ¬z) ∧ (¬x ∨ y), with n = 3 and k = 6. Under x = F, y = T, z = F the true literals are ¬x, y and ¬z (filled variable vertices). In each clause the left-out vertex (ringed) is a true literal.</p></div>`;
}

/* =====================================================================
   The reduction map
   ===================================================================== */
const MAPN={
  circ:{l:'Circuit-SAT',x:72,y:200},sat:{l:'SAT',x:205,y:200},s3:{l:'3SAT',x:335,y:215},
  clq:{l:'Clique',x:335,y:35},is:{l:'IS',x:335,y:108},vc:{l:'VC',x:485,y:70},sc:{l:'Set Cover',x:645,y:70},
  c3:{l:'3Color',x:485,y:185},hc:{l:'HC',x:485,y:255},ss:{l:'Subset Sum',x:485,y:330},
  tsp:{l:'TSP',x:645,y:235},dhc:{l:'Directed HC',x:645,y:285},kn:{l:'Knapsack',x:645,y:335}};
const MAPE=[['circ','sat'],['sat','s3'],['s3','sat'],['sat','clq'],['sat','vc'],['clq','vc'],['vc','clq'],['vc','is'],['is','vc'],['clq','is',1],['is','clq'],['is','hc'],['vc','sc'],['s3','vc',1],['s3','c3',1],['s3','hc'],['s3','ss'],['hc','tsp'],['hc','dhc',1],['ss','kn']];
const MAPFAM={circ:'green',sat:'green',s3:'green',clq:'violet',is:'violet',vc:'violet',sc:'violet',c3:'rose',hc:'blue',tsp:'blue',dhc:'blue',ss:'amber',kn:'amber'};
function mapSvg(sel){
  const nw=id=>Math.max(54,MAPN[id].l.length*7.6+26),nh=30;
  const to=new Set(),from=new Set();
  if(sel)MAPE.forEach(([a,b])=>{if(a===sel)to.add(b);if(b===sel)from.add(a);});
  const rev=(a,b)=>MAPE.some(e=>e[0]===b&&e[1]===a);
  const COL={base:'var(--d-edge-strong)',out:'var(--d-blue)',in:'var(--d-amber)',faint:'var(--d-edge)'};
  let s=`<defs>${Object.entries(COL).map(([k,c])=>`<marker id="mk-${k}" viewBox="0 0 10 10" refX="8.5" refY="5" markerWidth="7" markerHeight="7" orient="auto"><path d="M0,0L10,5L0,10z" style="fill:${c}"/></marker>`).join('')}</defs>`;
  MAPE.forEach(([a,b,hw])=>{
    const A=MAPN[a],B=MAPN[b];
    let dx=B.x-A.x,dy=B.y-A.y;const L=Math.hypot(dx,dy);dx/=L;dy/=L;
    const clip=(N,id,sgn)=>{const tx=dx?nw(id)/2/Math.abs(dx):1e9,ty=dy?nh/2/Math.abs(dy):1e9;return Math.min(tx,ty)+(sgn>0?8:3);};
    const off=rev(a,b)?5:0,px=-dy*off,py=dx*off;
    const x1=A.x+dx*clip(A,a,-1)+px,y1=A.y+dy*clip(A,a,-1)+py,x2=B.x-dx*clip(B,b,1)+px,y2=B.y-dy*clip(B,b,1)+py;
    const k=!sel?'base':a===sel?'out':b===sel?'in':'faint';
    const op=k==='faint'?.35:(k==='base'?.75:1);
    s+=`<line x1="${f1(x1)}" y1="${f1(y1)}" x2="${f1(x2)}" y2="${f1(y2)}" style="stroke:${COL[k]};stroke-width:${k==='out'||k==='in'?3:1.8};opacity:${op}${hw?';stroke-dasharray:6 5':''}" stroke-linecap="round" marker-end="url(#mk-${k})"/>`;
  });
  Object.entries(MAPN).forEach(([id,N])=>{
    const w=nw(id);
    let c='';
    if(sel){c=id===sel?' sel':to.has(id)?' to':from.has(id)?' from':' dim';}
    s+=`<g class="mapn h-${MAPFAM[id]}${c}" data-n="${id}" tabindex="0" role="button" aria-label="${esc(N.l)}"><rect x="${f1(N.x-w/2)}" y="${f1(N.y-nh/2)}" width="${f1(w)}" height="${nh}" rx="15"/><text x="${f1(N.x)}" y="${f1(N.y)}" dominant-baseline="central" text-anchor="middle">${esc(N.l)}</text></g>`;
  });
  return svgW(760,375,s,'Reduction map').replace('viewBox="0 0 760 375"','viewBox="-10 -5 770 380"');
}
function buildMap(host){
  let sel=null;
  function paint(){
    const to=[],from=[];
    if(sel)MAPE.forEach(([a,b])=>{if(a===sel)to.push(MAPN[b].l);if(b===sel)from.push(MAPN[a].l);});
    host.innerHTML=`<div class="widget">${mapSvg(sel)}
      <div class="map-legend"><span class="lg"><i class="sw k-green"></i>SAT family</span><span class="lg"><i class="sw k-violet"></i>Clique, IS, VC, Set Cover</span><span class="lg"><i class="sw k-rose"></i>Coloring</span><span class="lg"><i class="sw k-blue"></i>Cycles and tours</span><span class="lg"><i class="sw k-amber"></i>Numbers</span>${sel?`<span class="lg"><i class="sw k-line-blue"></i>reduces to</span><span class="lg"><i class="sw" style="background:var(--d-amber);border-color:var(--d-amber);height:4px;border-radius:2px"></i>reduces from</span>`:''}</div>
      <p class="cap">${sel?`<b>${esc(MAPN[sel].l)}</b> reduces to: ${to.length?esc(to.join(', ')):'nothing on this map'}. Reduces to <b>${esc(MAPN[sel].l)}</b>: ${from.length?esc(from.join(', ')):'nothing on this map'}. Click it again to clear.`:`Click a problem to trace its arrows. A → B means A ∝ₚ B. Dashed arrows are homework: Clique → IS, 3SAT → VC, HC → Directed HC, 3SAT → 3Color.`}</p></div>`;
  }
  host.addEventListener('click',e=>{const g=e.target.closest('[data-n]');if(!g)return;sel=sel===g.dataset.n?null:g.dataset.n;paint();});
  host.addEventListener('keydown',e=>{if(e.key!=='Enter'&&e.key!==' ')return;const g=e.target.closest('[data-n]');if(!g)return;e.preventDefault();sel=sel===g.dataset.n?null:g.dataset.n;paint();const again=host.querySelector(`[data-n="${sel||g.dataset.n}"]`);if(again)again.focus();});
  paint();
}

/* ---------- class picture (P, NP, Co-NP) ---------- */
SVGS.rel=()=>`<svg viewBox="0 0 520 270" width="100%" height="270" style="max-width:520px;display:block;margin:0 auto 8px" role="img" aria-label="NP and Co-NP overlap; P and NP-intermediate sit in the overlap">
  <ellipse cx="190" cy="130" rx="150" ry="100" class="te on" fill="none"/>
  <ellipse cx="330" cy="130" rx="150" ry="100" class="te on" fill="none"/>
  <circle cx="225" cy="140" r="34" class="te on" fill="none"/>
  <ellipse cx="302" cy="140" rx="34" ry="24" class="te" fill="none" stroke-dasharray="4 3"/>
  <ellipse cx="100" cy="135" rx="40" ry="24" class="te" fill="none"/>
  <ellipse cx="420" cy="135" rx="46" ry="24" class="te" fill="none"/>
  <g font-family="JetBrains Mono, monospace" font-size="11" fill="currentColor" text-anchor="middle">
    <text x="105" y="48" opacity=".6">NP</text><text x="415" y="48" opacity=".6">Co-NP</text>
    <text x="100" y="139">NPC</text><text x="420" y="139">Co-NPC</text>
    <text x="225" y="144">P</text><text x="302" y="144">NPI</text>
    <text x="260" y="248" opacity=".6">NP ∩ Co-NP</text>
  </g></svg>`;

/* ---------- registry ---------- */
const REDVIZ={circuit:modCircuit,sat3:modSat3,hc:modHC,clique:modClique,vcis:modVCIS,vc:modVC};

/* =====================================================================
   Static figures (graph review, P/NP pictures), color-coded
   Overrides the original monochrome SVGS entries.
   ===================================================================== */
const FIG=(w,h,inner,label,max)=>`<svg class="dg" viewBox="0 0 ${w} ${h}" width="100%" style="max-width:${max||Math.round(w*1.25)}px;display:block;margin:0 auto 14px" role="img" aria-label="${esc(label)}">${inner}</svg>`;
const fN=(x,y,label,cls,r)=>sNode({x,y},label,cls,r||18);
const fE=(a,b,cls)=>sLine({x:a[0],y:a[1]},{x:b[0],y:b[1]},cls||'te on');
const fT=(x,y,t,cls,anchor,extra)=>`<text class="${cls||'lab-cap'}" x="${x}" y="${y}" dominant-baseline="central" text-anchor="${anchor||'middle'}"${extra||''}>${t}</text>`;
const fArrowDefs=id=>`<defs><marker id="${id}" viewBox="0 0 10 10" refX="8.5" refY="5" markerWidth="7" markerHeight="7" orient="auto"><path class="arrow-fill" d="M0,0L10,5L0,10z"/></marker></defs>`;

/* G1: cycle a-b-c in blue, self-loop on b in rose, degrees under each vertex */
SVGS.g1=()=>{
  const a=[70,150],b=[190,78],c=[190,196],d=[310,196];
  return FIG(380,245,
    fE(a,b,'te thick h-blue')+fE(a,c,'te thick h-blue')+fE(b,c,'te thick h-blue')+fE(c,d)+
    `<path class="te thick h-rose" d="M177 62 C 148 2, 232 2, 203 62"/>`+
    fT(156,142,'cycle','lab-h h-blue')+fT(214,20,'self-loop','lab-h h-rose','start')+
    fN(...a,'a','h-blue')+fN(...b,'b','h-blue')+fN(...c,'c','h-blue')+fN(...d,'d')+
    fT(70,184,'deg 2')+fT(224,92,'deg 4','lab-cap','start')+fT(190,232,'deg 3')+fT(310,232,'deg 1'),
  'Graph G1: cycle a, b, c and a self-loop on b');
};

/* tree / not a tree / not simple */
SVGS.treeTypes=()=>{
  const r=16,big=' style="font-size:15px"',sm=' style="font-size:12.5px"';
  const t=[[95,32],[52,92],[138,92],[26,152],[78,152]];
  const tree=fE(t[0],t[1],'te thick h-green')+fE(t[0],t[2],'te thick h-green')+fE(t[1],t[3],'te thick h-green')+fE(t[1],t[4],'te thick h-green')+t.map(p=>fN(...p,'','h-green',r)).join('');
  const q=[[252,44],[318,44],[285,100],[285,152]];
  const cyc=fE(q[0],q[1],'te thick h-rose')+fE(q[0],q[2],'te thick h-rose')+fE(q[1],q[2],'te thick h-rose')+fE(q[2],q[3])+fN(...q[0],'','h-rose',r)+fN(...q[1],'','h-rose',r)+fN(...q[2],'','h-rose',r)+fN(...q[3],'','',r);
  const u=[425,98],v=[505,98];
  const ns=fE(u,v)+`<path class="te thick h-rose" d="M425 98 Q 465 46 505 98"/><path class="te thick h-rose" d="M519 86 C 562 52, 562 144, 519 110"/>`+fN(...u,'','',r)+fN(...v,'','h-rose',r);
  return FIG(570,226,tree+cyc+ns+
    fT(95,192,'Tree','lab-h h-green','middle',big)+fT(95,213,'connected, no cycle','lab-cap','middle',sm)+
    fT(285,192,'Not a tree','lab-h h-rose','middle',big)+fT(285,213,'has a cycle','lab-cap','middle',sm)+
    fT(470,192,'Not simple','lab-h h-rose','middle',big)+fT(470,213,'loop + multi-edge','lab-cap','middle',sm),
  'A tree, a graph with a cycle, and a graph with a loop and a multi-edge',720);
};

/* rooted tree: depth guides, longest root-to-leaf path in green, height bracket */
SVGS.rooted=()=>{
  const R=[230,32],A=[170,92],B=[300,92],C=[130,152],D=[210,152],E=[100,212];
  const ys=[32,92,152,212];
  return FIG(410,250,
    ys.map((y,i)=>`<line class="te" x1="78" y1="${y}" x2="345" y2="${y}" style="stroke-dasharray:2 6;opacity:.6"/>`+fT(16,y,'depth '+i,'lab-cap','start')).join('')+
    fE(R,A,'te thick h-green')+fE(A,C,'te thick h-green')+fE(C,E,'te thick h-green')+fE(R,B)+fE(A,D)+
    fN(...R,'r','solid h-green')+fN(...A,'','h-green')+fN(...C,'','h-green')+fN(...E,'','solid h-green')+fN(...B,'')+fN(...D,'')+
    `<path class="te h-green" d="M372 32 H380 V212 H372" style="stroke-width:2"/>`+
    fT(396,122,'height = 3','lab-h h-green','middle',' transform="rotate(-90 396 122)"'),
  'Rooted tree of height 3; the longest root-to-leaf path is highlighted');
};

/* isomorphism: matching colors show theta */
SVGS.iso=()=>{
  const g1={1:[50,58],2:[50,168],3:[150,113],4:[240,113]};
  const g2={w:[340,113],x:[430,113],y:[530,58],z:[530,168]};
  const hue={1:'blue',2:'green',3:'violet',4:'amber',y:'blue',z:'green',x:'violet',w:'amber'};
  const e1=[[1,2],[1,3],[2,3],[3,4]],e2=[['x','y'],['x','z'],['y','z'],['w','x']];
  let s=e1.map(([a,b])=>fE(g1[a],g1[b])).join('')+e2.map(([a,b])=>fE(g2[a],g2[b])).join('');
  s+=Object.entries(g1).map(([k,p])=>fN(...p,k,'solid h-'+hue[k])).join('')+Object.entries(g2).map(([k,p])=>fN(...p,k,'solid h-'+hue[k])).join('');
  s+=`<text class="lab-big" x="290" y="113" dominant-baseline="central" text-anchor="middle" style="font-size:26px">≅</text>`;
  s+=fT(145,205,'G₁')+fT(435,205,'G₂');
  s+=`<text x="290" y="232" dominant-baseline="central" text-anchor="middle" class="lab-cap" style="font-size:12px">θ:  <tspan class="lab-h h-blue">1→y</tspan>   <tspan class="lab-h h-green">2→z</tspan>   <tspan class="lab-h h-violet">3→x</tspan>   <tspan class="lab-h h-amber">4→w</tspan></text>`;
  return FIG(580,245,s,'Two isomorphic graphs; matching colors give the isomorphism theta');
};

/* coloring: an actual 4-coloring, with the 4-clique outlined */
SVGS.coloring=()=>{
  const P={b:[72,58],e:[242,58],f:[72,188],h:[242,188],g:[330,123]};
  const hue={b:'blue',e:'green',f:'amber',h:'rose',g:'blue'};
  const cl=[['b','e'],['b','f'],['b','h'],['e','f'],['e','h'],['f','h']],other=[['e','g'],['h','g']];
  return FIG(380,262,
    `<rect class="te dash h-violet" x="36" y="22" width="242" height="202" rx="30" style="stroke-width:2"/>`+
    cl.map(([a,b])=>fE(P[a],P[b],'te on')).join('')+other.map(([a,b])=>fE(P[a],P[b],'te')).join('')+
    Object.entries(P).map(([k,p])=>fN(...p,k,'solid h-'+hue[k],20)).join('')+
    fT(157,244,'clique {b, e, f, h}: χ(G) ≥ 4','lab-h h-violet'),
  'A valid 4-coloring; the clique b, e, f, h forces at least 4 colors');
};

/* P, NP, NP-complete with every NP problem reducing to SAT */
SVGS.np=()=>{
  const S=[340,138];
  const dots=[[92,122,'green'],[132,162,'green'],[226,74,'blue'],[222,186,'blue']];
  const arr=dots.map(([x,y])=>{const dx=S[0]-x,dy=S[1]-y,L=Math.hypot(dx,dy);return `<line class="te on" x1="${(x+dx/L*9).toFixed(1)}" y1="${(y+dy/L*9).toFixed(1)}" x2="${(S[0]-dx/L*24).toFixed(1)}" y2="${(S[1]-dy/L*24).toFixed(1)}" marker-end="url(#np-ar)" style="stroke-width:1.8"/>`;}).join('');
  return FIG(460,250,fArrowDefs('np-ar')+
    `<ellipse class="area h-blue" cx="230" cy="125" rx="218" ry="104"/>`+
    `<ellipse class="area h-green" cx="120" cy="135" rx="72" ry="50" style="fill-opacity:.16"/>`+
    `<ellipse class="area h-rose" cx="340" cy="135" rx="82" ry="52" style="fill-opacity:.16"/>`+
    fT(230,36,'NP','lab-h h-blue')+fT(120,103,'P','lab-h h-green')+fT(340,100,'NP-complete','lab-h h-rose')+
    arr+dots.map(([x,y,h])=>`<circle cx="${x}" cy="${y}" r="7" style="fill:var(--d-${h})"/>`).join('')+
    fN(...S,'SAT','solid h-rose',22)+
    fT(230,243,'every B ∈ NP has B ∝ₚ SAT'),
  'P and NP-complete inside NP; every NP problem reduces to SAT');
};

/* NP, Co-NP and what sits where */
SVGS.rel=()=>FIG(560,300,
  `<ellipse class="area h-blue" cx="200" cy="145" rx="168" ry="112"/>`+
  `<ellipse class="area h-amber" cx="360" cy="145" rx="168" ry="112"/>`+
  `<circle class="area h-green" cx="248" cy="155" r="38" style="fill-opacity:.22"/>`+
  `<ellipse class="area h-violet" cx="326" cy="155" rx="34" ry="26" style="stroke-dasharray:5 4;fill-opacity:.18"/>`+
  `<ellipse class="area h-rose" cx="104" cy="150" rx="48" ry="28" style="fill-opacity:.2"/>`+
  `<ellipse class="area h-rose" cx="456" cy="150" rx="54" ry="28" style="fill-opacity:.2"/>`+
  fT(92,80,'NP','lab-h h-blue')+fT(468,80,'Co-NP','lab-h h-amber')+
  fT(248,155,'P','lab-big')+fT(326,155,'NPI','lab-h h-violet')+fT(326,194,'e.g. factoring')+
  fT(104,150,'NPC','lab-h h-rose')+fT(456,150,'Co-NPC','lab-h h-rose')+
  fT(280,280,'NP ∩ Co-NP'),
'NP and Co-NP overlap; P and NP-intermediate sit in the overlap; NPC and Co-NPC sit outside it',640);

/* =====================================================================
   Homework reductions: visualizers
   7. HC -> Directed HC   8. 3SAT -> VC   9. 3SAT -> 3Color
   ===================================================================== */

/* ---------- 7. HC -> Directed HC ---------- */
function hamCycle(n,E){
  const A=adjMat(n,E);
  const best=tspBest(n,(a,b)=>A[a][b]?1:1000);
  return best.w===n?best.tour:null;
}
function drawDHC(G,pos,directed,cyc){
  const W=360,H=270,R=19,n=G.V.length;
  const onCyc=new Set();
  if(cyc)for(let i=0;i<cyc.length-1;i++)onCyc.add(cyc[i]+'>'+cyc[i+1]);
  const undirOn=(a,b)=>onCyc.has(a+'>'+b)||onCyc.has(b+'>'+a);
  let s=`<defs><marker id="dh-n" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6.5" markerHeight="6.5" orient="auto"><path class="arrow-blue" d="M0,0L10,5L0,10z"/></marker><marker id="dh-h" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto"><path class="arrow-hot" d="M0,0L10,5L0,10z"/></marker></defs>`;
  const arc=(a,b,cls,mk)=>{
    const A=pos[a],B=pos[b];let dx=B.x-A.x,dy=B.y-A.y;const L=Math.hypot(dx,dy);dx/=L;dy/=L;
    const nx=-dy,ny=dx,off=16;
    const sx=A.x+dx*R+nx*6,sy=A.y+dy*R+ny*6,ex=B.x-dx*(R+4)+nx*6,ey=B.y-dy*(R+4)+ny*6;
    const cx=(A.x+B.x)/2+nx*off,cy=(A.y+B.y)/2+ny*off;
    return `<path class="${cls}" d="M${f1(sx)} ${f1(sy)} Q${f1(cx)} ${f1(cy)} ${f1(ex)} ${f1(ey)}" marker-end="url(#${mk})"/>`;
  };
  G.E.forEach(([a,b])=>{
    if(!directed){s+=sLine(pos[a],pos[b],cyc?(undirOn(a,b)?'te hot':'te dim'):'te on');return;}
    [[a,b],[b,a]].forEach(([u,v])=>{
      const hot=onCyc.has(u+'>'+v);
      s+=arc(u,v,hot?'te arc-hot':(cyc?'te arc dim':'te arc'),hot?'dh-h':'dh-n');
    });
  });
  pos.forEach((p,i)=>{s+=sNode(p,G.V[i],'vis',R);});
  return svgW(W,H,s,directed?'Directed graph D':'Graph G');
}
const modDHC={
  presets:[
    {l:'Square (Yes)',inst:{text:'1-2, 2-3, 3-4, 4-1'}},
    {l:'Path 1–2–3 (No)',inst:{text:'1-2, 2-3'}},
    {l:'House (Yes)',inst:{text:'1-2, 2-3, 3-4, 4-5, 5-1, 2-5'}},
    {l:'Bowtie (No)',inst:{text:'1-2, 2-3, 3-1, 3-4, 4-5, 5-3'}}],
  inputHtml:`<label class="lab">Edges <input class="in" data-i="text" style="width:min(320px,58vw)" spellcheck="false" aria-label="Edges of G"></label>`,
  read:h=>({text:h.querySelector('[data-i=text]').value}),
  write:(h,i)=>{h.querySelector('[data-i=text]').value=i.text;},
  steps:[
    `Keep the same vertex set V.`,
    `For each edge {u, v} in G, add both arcs u → v and v → u.`,
    `k: none. Directed HC has no number to carry across.`,
    `(⇒) Walk G's Hamiltonian cycle in one direction: every step is an arc of D.`,
    `(⇐) Each arc of a directed Hamiltonian cycle came from an edge of G.`,
    `HC(G) = Yes ⇔ Directed HC(D) = Yes.`],
  legend:[['k-line','Edge of G'],['k-line-blue','Arc of D (two per edge)'],['k-line-green','Hamiltonian cycle']],
  gen(inst){
    const G=parseEdges(inst.text,8);const n=G.V.length;
    if(n<3)throw new Error('Use at least 3 vertices: a Hamiltonian cycle needs 3.');
    const pos=circ(n,180,135,100);
    const cyc=hamCycle(n,G.E);
    const seq=t=>t.map(i=>G.V[i]);
    const F=[];
    F.push({board:drawDHC(G,pos,false,null),chips:[['|V|',n],['|E|',G.E.length]],note:`The HC instance: undirected G with ${n} vertices and ${G.E.length} edges. Is there a cycle through every vertex exactly once?`,line:[1]});
    F.push({board:drawDHC(G,pos,true,null),chips:[['|V|',n],['arcs in D',2*G.E.length]],note:`Replace each edge {u, v} with the two arcs u → v and v → u. D has the same ${n} vertices and 2|E| = ${2*G.E.length} arcs.`,line:[1,2]});
    F.push({board:drawDHC(G,pos,true,null),chips:[['k','none',true]],note:`There is no k to set. The conversion only copies each edge twice, so it takes O(|V| + |E|) time.`,line:[3]});
    if(cyc){
      F.push({board:drawDHC(G,pos,false,cyc),chips:[['cycle in G',seq(cyc).join('–')]],note:`G has the Hamiltonian cycle ${seq(cyc).join('–')}.`,line:[4]});
      F.push({board:drawDHC(G,pos,true,cyc),chips:[['directed cycle',seq(cyc).join(' → ')]],note:`(⇒) Walk it in one direction: ${seq(cyc).join(' → ')}. Each step is an arc of D, so D has a directed Hamiltonian cycle. (⇐) Reading those arcs back as edges gives the cycle in G.`,line:[4,5]});
      F.push({board:drawDHC(G,pos,true,cyc),chips:[['HC(G)',yn(true),true],['Directed HC(D)',yn(true),true]],note:`Both answers are Yes.`,line:[6]});
    }else{
      let f=1;for(let i=2;i<n;i++)f*=i;
      F.push({board:drawDHC(G,pos,true,null),chips:[['orderings checked',f]],note:`G has no Hamiltonian cycle (all ${f} orderings fail). A directed one in D would give one in G by (⇐), so D has none either.`,line:[5]});
      F.push({board:drawDHC(G,pos,true,null),chips:[['HC(G)',yn(false),true],['Directed HC(D)',yn(false),true]],note:`Both answers are No.`,line:[6]});
    }
    return F;
  }
};

/* ---------- 8. 3SAT -> VC (reuses the SAT -> VC drawing) ---------- */
const modVC3={
  presets:[
    {l:'(x ∨ y ∨ z) ∧ (¬x ∨ ¬y ∨ z)',inst:{text:'(x | y | z) & (~x | ~y | z)'}},
    {l:'One clause',inst:{text:'(x | ~y | z)'}},
    {l:'Three clauses',inst:{text:'(x | y | ~z) & (~x | y | z) & (x | ~y | ~z)'}}],
  inputHtml:modVC.inputHtml,read:modVC.read,write:modVC.write,
  steps:[
    `Variable edges: for each variable xᵢ, make vertices xᵢ and ¬xᵢ and join them.`,
    `Clause triangles: for each clause, make 3 vertices cⱼ,ₗ and join all three.`,
    `Connections: join each clause vertex cj,l to the variable vertex l.`,
    `k = n + 2m: 1 per variable edge, 2 per triangle.`,
    `(⇒) Cover each true literal, and in each triangle leave out one true-literal vertex.`,
    `(⇐) Set a literal true when its variable vertex is in the cover.`],
  legend:[['k-amber','In the cover'],['k-ring-green','Left out (true literal)'],['k-line-blue','Variable edge'],['k-line-violet','Clause triangle'],['k-dash','Connection']],
  gen(inst){
    const cnf=parseCNF(inst.text,{maxC:3,maxL:3,maxV:3});
    if(cnf.some(c=>c.length!==3))throw new Error('3SAT needs exactly 3 literals in every clause.');
    const n=varsOf(cnf).length,m=cnf.length;
    return modVC.gen(inst).map(f=>({...f,note:f.note
      .replace(/a clique on 3 new vertices\. A clique of size 3 needs at least 2 cover vertices\./,'a triangle on 3 new vertices. A triangle needs at least 2 of its 3 vertices in any cover.')
      .replace(/k = n \+ Σ\(\|c\| − 1\) = [^.]*\./,`k = n + 2m = ${n} + 2·${m} = ${n+2*m}.`)
      .replace(/In each clique one vertex is out/,'In each triangle one vertex is out')}));
  }
};

/* ---------- 9. 3SAT -> 3Color ---------- */
function col3Model(cnf){
  const vs=varsOf(cnf),V=[],E=[];
  const add=(label,kind,extra)=>{V.push({label,kind,...extra});return V.length-1;};
  const T=add('T','pal'),Fv=add('F','pal'),B=add('B','pal');
  E.push([T,Fv,'pal'],[Fv,B,'pal'],[T,B,'pal']);
  const lit={};
  vs.forEach(v=>{
    const a=add(v,'lit',{lit:v}),b=add('¬'+v,'lit',{lit:'~'+v});lit[v]=a;lit['~'+v]=b;
    E.push([a,b,'var'],[a,B,'base'],[b,B,'base']);
  });
  const cl=[];
  cnf.forEach((c,i)=>{
    const gad=(ia,ib,k)=>{
      const p=add('p'+k,'gad',{cl:i}),q=add('q'+k,'gad',{cl:i}),r=add('r'+k,'gad',{cl:i});
      E.push([p,ia,'in'],[q,ib,'in'],[p,q,'tri'],[q,r,'tri'],[p,r,'tri']);
      return {p,q,r};
    };
    const g1=gad(lit[c[0]],lit[c[1]],1),g2=gad(g1.r,lit[c[2]],2);
    E.push([g2.r,Fv,'force'],[g2.r,B,'force']);
    cl.push({g1,g2});
  });
  return {vs,V,E,T,F:Fv,B,lit,cl,cnf,n:vs.length,m:cnf.length};
}
/* colors for an OR gadget whose inputs are colored T or F (the rules in the notes) */
const orCol=(a,b)=>a==='F'&&b==='F'?{p:'T',q:'B',r:'F'}:a==='T'&&b==='F'?{p:'F',q:'B',r:'T'}:a==='F'&&b==='T'?{p:'B',q:'F',r:'T'}:{p:'F',q:'B',r:'T'};
function col3Color(M,valOf,only){
  const col={};col[M.T]='T';col[M.F]='F';col[M.B]='B';
  M.vs.forEach(v=>{const t=valOf(v);if(t===undefined)return;col[M.lit[v]]=t?'T':'F';col[M.lit['~'+v]]=t?'F':'T';});
  M.cnf.forEach((c,i)=>{
    if(only!==undefined&&i!==only)return;
    const a=col[M.lit[c[0]]],b=col[M.lit[c[1]]],cc=col[M.lit[c[2]]];
    const o1=orCol(a,b),o2=orCol(o1.r,cc);
    const {g1,g2}=M.cl[i];
    col[g1.p]=o1.p;col[g1.q]=o1.q;col[g1.r]=o1.r;col[g2.p]=o2.p;col[g2.q]=o2.q;col[g2.r]=o2.r;
  });
  return col;
}
const colValid=(M,col)=>M.E.every(([a,b])=>col[a]&&col[b]&&col[a]!==col[b]);
function col3Search(M){
  const N=M.V.length,adj=Array.from({length:N},()=>[]);M.E.forEach(([a,b])=>{adj[a].push(b);adj[b].push(a);});
  const col=Array(N).fill(null);const C=['T','F','B'];
  col[M.T]='T';col[M.F]='F';col[M.B]='B';
  const order=[...Array(N).keys()].filter(i=>col[i]===null);
  return (function go(k){
    if(k===order.length)return true;
    const v=order[k];
    for(const c of C){if(adj[v].every(u=>col[u]!==c)){col[v]=c;if(go(k+1))return true;col[v]=null;}}
    return false;
  })(0);
}
function col3Layout(M){
  const W=Math.max(600,90+M.m*260),H=480;
  const pos=[];const cx=W/2;
  pos[M.T]={x:cx-80,y:36};pos[M.F]={x:cx+80,y:36};pos[M.B]={x:cx,y:96};
  M.vs.forEach((v,i)=>{const x=W*(i+.5)/M.n;pos[M.lit[v]]={x:x-30,y:178};pos[M.lit['~'+v]]={x:x+30,y:178};});
  M.cl.forEach(({g1,g2},i)=>{
    const X=W*(i+.5)/M.m;
    pos[g1.p]={x:X-90,y:262};pos[g1.q]={x:X-30,y:262};pos[g1.r]={x:X-60,y:318};
    pos[g2.p]={x:X,y:372};pos[g2.q]={x:X+60,y:372};pos[g2.r]={x:X+30,y:428};
  });
  return {W,H,pos};
}
const COLCLS={T:'solid h-green',F:'solid h-rose',B:'solid h-blue'};
function drawCol3(M,o){
  o=o||{};
  const {W,H,pos}=col3Layout(M);
  const col=o.col||{};const shownCl=o.cl===undefined?M.m:o.cl;const lits=o.lits!==false;
  const vis=i=>{const v=M.V[i];return v.kind==='pal'||(v.kind==='lit'&&lits)||(v.kind==='gad'&&v.cl<shownCl);};
  const dimN=i=>o.dimOther!==undefined&&M.V[i].kind==='gad'&&M.V[i].cl!==o.dimOther;
  let s='',gl='',gn='';
  M.E.forEach(([a,b,t])=>{
    if(!vis(a)||!vis(b))return;
    const clash=col[a]&&col[a]===col[b];
    const dim=dimN(a)||dimN(b);
    if(t==='force'){
      // draw to a small copy of F / B next to r2
      const r=pos[a],isF=b===M.F,g={x:r.x+68,y:r.y+(isF?-18:18)};
      gl+=sLine(r,g,'te dash'+(clash?' h-rose thick clash':'')+(dim?' dim':''));
      gn+=sNode(g,isF?'F':'B',(COLCLS[isF?'F':'B'])+' ghost'+(dim?' dim':''),11);
      return;
    }
    let cls=t==='base'?'te':t==='tri'?'te h-violet':t==='in'?'te on':'te on';
    if(clash)cls='te thick h-rose clash';
    s+=sLine(pos[a],pos[b],cls+(dim?' dim':''));
  });
  s+=gl;
  M.V.forEach((v,i)=>{
    if(!vis(i))return;
    let cls=col[i]?COLCLS[col[i]]:(v.kind==='gad'?'h-violet':'');
    if(o.fresh!==undefined&&v.kind==='gad'&&v.cl===o.fresh)cls+=' cur';
    if(dimN(i))cls+=' dim';
    s+=sNode(pos[i],v.label,cls,v.kind==='pal'?20:17);
  });
  for(let i=0;i<shownCl;i++)s+=sText(W*(i+.5)/M.m,H-6,'CLAUSE '+(i+1)+': '+fc(M.cnf[i]),'lab-h h-violet');
  return svgW(W,H,s+gn,'3-coloring graph built from the formula');
}
const modCol3={
  presets:[
    {l:'(x ∨ y ∨ z)',inst:{text:'(x | y | z)'}},
    {l:'(x ∨ ¬y ∨ z) ∧ (¬x ∨ y ∨ ¬z)',inst:{text:'(x | ~y | z) & (~x | y | ~z)'}},
    {l:'(x ∨ x ∨ x) ∧ (¬x ∨ ¬x ∨ ¬x) (No)',inst:{text:'(x | x | x) & (~x | ~x | ~x)'}}],
  inputHtml:`<label class="lab">Formula <input class="in" data-i="text" style="width:min(340px,60vw)" spellcheck="false" aria-label="3CNF formula"></label>`,
  read:h=>({text:h.querySelector('[data-i=text]').value}),
  write:(h,i)=>{h.querySelector('[data-i=text]').value=i.text;},
  steps:[
    `Palette triangle T, F, B: three different colors, named after their vertex.`,
    `Variable gadget: xᵢ – ¬xᵢ, and both joined to B.`,
    `OR gadget (a, b → r): p – a, q – b, triangle p – q – r.`,
    `Clause (a ∨ b ∨ c): r1 = OR(a, b), r2 = OR(r1, c); join r2 to F and B.`,
    `(⇒) Color literals by the assignment, then each OR gadget by the rules.`,
    `(⇐) All three literals F forces r2 = F, which clashes with the F vertex.`],
  legend:[['k-green','T (true)'],['k-rose','F (false)'],['k-blue','B (base)'],['k-ring-violet','OR gadget vertex, not yet colored'],['','Small F / B: the palette vertices, redrawn next to r2']],
  gen(inst){
    const cnf=parseCNF(inst.text,{maxC:2,maxL:3,maxV:3});
    if(cnf.some(c=>c.length!==3))throw new Error('3SAT needs exactly 3 literals in every clause.');
    const M=col3Model(cnf);const F=[];
    const pal={};pal[M.T]='T';pal[M.F]='F';pal[M.B]='B';
    F.push({board:drawCol3(M,{lits:false,cl:0,col:pal}),chips:[['colors',3,true]],note:`Palette triangle T, F, B. Its vertices need three different colors, so name each color after its vertex: True, False, Base.`,line:[1]});
    F.push({board:drawCol3(M,{cl:0,col:pal}),chips:[['n variables',M.n],['literal vertices',2*M.n]],note:`Variable gadgets: xi – ¬xi, and both joined to B. Each literal must avoid B, so it is T or F, and xi, ¬xi get opposite colors.`,line:[2]});
    cnf.forEach((c,i)=>F.push({board:drawCol3(M,{cl:i+1,col:pal,fresh:i}),chips:[['clause',(i+1)+' of '+M.m],['new vertices',6]],note:`Clause ${fc(c)}: r1 = OR(${fl(c[0])}, ${fl(c[1])}), then r2 = OR(r1, ${fl(c[2])}). r2 is joined to F and B, so r2 must be T.`,line:[3,4]}));
    F.push({board:drawCol3(M,{col:pal}),chips:[['vertices',`${M.V.length} = 3 + 2·${M.n} + 6·${M.m}`],['edges',`${M.E.length} = 3 + 3·${M.n} + 12·${M.m}`]],note:`The whole graph has linear size, so the reduction is polynomial.`,line:[4]});
    const a=solveSat(cnf);
    if(a){
      const col=col3Color(M,v=>a[v]);const ok=colValid(M,col);
      F.push({board:drawCol3(M,{col}),chips:[['assignment',showAssign(M.vs,a)],['valid coloring',yn(ok),true]],note:`(⇒) ${showAssign(M.vs,a)} satisfies f. Color each literal T or F by its value, then each OR gadget by the rules. Every r2 comes out T, and ${ok?'no edge joins two vertices of the same color':'some edge clashes (check failed)'}.`,line:[5]});
    }
    const c0=cnf[0];
    if(!c0.some(l=>c0.includes(NEG(l)))){
      const forced={};c0.forEach(l=>{forced[VARN(l)]=l[0]==='~';});
      const col=col3Color(M,v=>v in forced?forced[v]:(a?a[v]:undefined),0);
      F.push({board:drawCol3(M,{col,dimOther:0}),chips:[['clause 1',fc(c0)],['r2','forced F']],note:`(⇐) Suppose every literal of ${fc(c0)} is F. Then r1 is forced to F, so r2 = OR(F, F) is forced to F. But r2 is joined to F: the red edge is a clash. So in a valid coloring every clause has a T literal.`,line:[6]});
    }
    const colorable=a?true:col3Search(M);
    F.push({board:a?drawCol3(M,{col:col3Color(M,v=>a[v])}):drawCol3(M,{col:pal}),chips:[['3SAT',yn(!!a),true],['3Color',yn(colorable),true]],note:a?`Both answers are Yes.`:`f is unsatisfiable, and a search over colorings finds no valid 3-coloring of G either. Both answers are No.`,line:[6]});
    return F;
  }
};

/* ---------- 10. Clique -> IS ---------- */
function drawCIS(G,pos,cE,o){
  o=o||{};
  const S=o.S||0,inS=i=>!!(S>>i&1);
  const left=()=>{
    let s='';
    if(o.showG!==false)G.E.forEach(([a,b])=>{s+=sLine(pos[a],pos[b],S&&o.hotG?(inS(a)&&inS(b)?'te hot':'te dim'):'te on');});
    pos.forEach((p,i)=>{s+=sNode(p,G.V[i],S&&o.hotG?(inS(i)?'vis':'dim'):'',17);});
    return s;
  };
  const right=()=>{
    let s='';
    cE.forEach(([a,b])=>{s+=sLine(pos[a],pos[b],'te h-amber');});
    pos.forEach((p,i)=>{s+=sNode(p,G.V[i],S&&o.hotC&&inS(i)?'cur':'',17);});
    return s;
  };
  if(!o.comp)return svgW(300,260,left()+sText(150,252,'G'),'Graph G');
  return svgW(620,260,`<g>${left()}</g><g transform="translate(320,0)">${right()}</g>${sText(150,252,'G')}${sText(470,252,'COMPLEMENT Ḡ','lab-h h-amber')}`,'G and its complement');
}
const modCliqueIS={
  presets:[
    {l:'Notes example, k = 3',inst:{k:3,text:'a-b, a-c, b-c, c-d, d-e'}},
    {l:'Same graph, k = 4 (No)',inst:{k:4,text:'a-b, a-c, b-c, c-d, d-e'}},
    {l:'Square + diagonal, k = 3',inst:{k:3,text:'1-2, 2-3, 3-4, 4-1, 1-3'}},
    {l:'Pentagon, k = 3 (No)',inst:{k:3,text:'1-2, 2-3, 3-4, 4-5, 5-1'}}],
  inputHtml:`<label class="lab">k <input class="in x" type="number" min="1" data-i="k" aria-label="Clique size k"></label>
    <label class="lab">Edges <input class="in" data-i="text" style="width:min(280px,52vw)" spellcheck="false" aria-label="Edges of G"></label>`,
  read:h=>({k:parseInt(h.querySelector('[data-i=k]').value,10),text:h.querySelector('[data-i=text]').value}),
  write:(h,i)=>{h.querySelector('[data-i=k]').value=i.k;h.querySelector('[data-i=text]').value=i.text;},
  steps:[
    `Keep the same vertex set V.`,
    `Complement: join u, v in Ḡ exactly when they are not joined in G.`,
    `Keep the same k.`,
    `(⇒) A clique S in G has every pair joined, so no pair in Ḡ: S is independent in Ḡ.`,
    `(⇐) An independent S in Ḡ has no pair joined, so every pair in G: S is a clique in G.`,
    `Clique(G, k) = Yes ⇔ IS(Ḡ, k) = Yes.`],
  legend:[['k-violet','In the clique (G)'],['k-teal','Independent set (Ḡ)'],['k-line','Edge of G'],['k-line-amber','Edge of Ḡ']],
  gen(inst){
    const G=parseEdges(inst.text,8);const n=G.V.length;
    if(!Number.isInteger(inst.k)||inst.k<1||inst.k>n)throw new Error('k must be a whole number from 1 to '+n+'.');
    const k=inst.k,A=adjMat(n,G.E),cE=[];
    for(let a=0;a<n;a++)for(let b=a+1;b<n;b++)if(!A[a][b])cE.push([a,b]);
    const pos=circ(n,150,122,88);
    const cl=maxClique(n,A),w=cl.size;
    const names=m=>'{'+maskList(m,n).map(i=>G.V[i]).join(', ')+'}';
    const pairs=n*(n-1)/2;
    const F=[];
    F.push({board:drawCIS(G,pos,cE,{}),chips:[['|V|',n],['|E|',G.E.length],['k',k]],note:`Instance: Clique(G, ${k}). Are there ${k} vertices that are all joined to each other?`,line:[1]});
    F.push({board:drawCIS(G,pos,cE,{comp:true}),chips:[['pairs',pairs],['edges in G',G.E.length],['edges in Ḡ',cE.length]],note:`Complement the graph: of the ${pairs} pairs, the ${G.E.length} joined in G are left out and the other ${cE.length} become the edges of Ḡ (amber).`,line:[1,2]});
    F.push({board:drawCIS(G,pos,cE,{comp:true}),chips:[['k',k,true]],note:`Keep k = ${k}. The new instance is IS(Ḡ, ${k}). Building Ḡ checks each pair once: O(|V|²).`,line:[3]});
    F.push({board:drawCIS(G,pos,cE,{comp:true,S:cl.mask,hotG:true}),chips:[['largest clique',names(cl.mask)],['size',w]],note:`A largest clique of G is ${names(cl.mask)} (size ${w}): every pair is joined in G (violet).`,line:[4]});
    F.push({board:drawCIS(G,pos,cE,{comp:true,S:cl.mask,hotG:true,hotC:true}),chips:[['independent in Ḡ',names(cl.mask)],['size',w]],note:`(⇒) The same vertices in Ḡ (teal): no amber edge joins two of them, so they form an independent set of size ${w}. (⇐) Reading any independent set of Ḡ back in G gives a clique the same way.`,line:[4,5]});
    F.push({board:drawCIS(G,pos,cE,{comp:true,S:w>=k?cl.mask:0,hotG:w>=k,hotC:w>=k}),chips:[['Clique(G, '+k+')',yn(w>=k),true],['IS(Ḡ, '+k+')',yn(w>=k),true]],note:w>=k?`Both answers are Yes: G has a clique of size ${w} ≥ ${k}.`:`Both answers are No: the largest clique of G has size ${w} < ${k}, so Ḡ has no independent set of size ${k} either.`,line:[6]});
    return F;
  }
};

REDVIZ.dhc=modDHC;REDVIZ.vc3=modVC3;REDVIZ.col3=modCol3;REDVIZ.cliqueis=modCliqueIS;

/* ----
/* ---------- reduction stepper (same controls as the sorting visualizers) ---------- */
const buildRed=(host,mod)=>{
  const st={frames:[],i:0,timer:null,speed:1};
  host.innerHTML=`<div class="lab-head"><span class="mono">${esc(host.dataset.title||"Reduction")}</span><div class="toolbar" style="margin:0">${mod.presets.map((p,i)=>`<button class="chip" type="button" data-pr="${i}">${esc(p.l)}</button>`).join("")}</div></div>
   <div class="sv-in rd-in">${mod.inputHtml}<button class="chip red" type="button" data-a="apply">Run</button><span class="hint" role="status"></span></div>
   <div class="lab-body sv-body"><div class="sv-stage"><div class="sv-chips"></div><div class="board"></div><div class="rd-extra"></div></div>
   <div class="algo sv-code"><div class="algo-h"><span class="mono">Construction</span></div><ol class="code wrap">${mod.steps.map((t,i)=>`<li data-n="${i+1}">${esc(t)}</li>`).join("")}</ol></div></div>
   <div class="say" aria-live="polite"></div>
   <div class="player"><button class="chip" type="button" data-a="reset" aria-label="Reset">⟲</button><button class="chip" type="button" data-a="back">← Back</button><button class="chip red" type="button" data-a="play">▶ Play</button><button class="chip" type="button" data-a="next">Step →</button><input type="range" min="0" value="0" aria-label="Step"><select class="sel sv-speed" aria-label="Speed"><option value="0.5">0.5×</option><option value="1" selected>1×</option><option value="2">2×</option></select><span class="mono cnt"></span></div>
   <div class="sv-legend">${(mod.legend||[]).map(([c,l])=>`<span>${c?`<i class="sw ${c}"></i>`:""}${esc(l)}</span>`).join("")}</div>`;
  host.querySelectorAll(".rd-in .lab").forEach(l=>l.classList.remove("lab"));
  const q=s=>host.querySelector(s),hint=q(".hint"),rg=q("input[type=range]"),pb=q("[data-a=play]");
  const chips=q(".sv-chips"),board=q(".board"),extra=q(".rd-extra"),say=q(".say"),cnt=q(".cnt"),lines=[...host.querySelectorAll(".sv-code li")];
  const render=()=>{const f=st.frames[st.i];
    chips.innerHTML=(f.chips||[]).map(([k,v,s])=>`<span class="vchip${s?" stat":""}${s&&v==="Yes"?" yes":""}${s&&v==="No"?" no":""}"><i>${esc(k)}</i>${esc(v)}</span>`).join("");
    board.innerHTML=f.board||"";extra.innerHTML=f.extra||"";say.innerHTML=`<span class="mono">Step ${st.i+1}</span>${esc(f.note||"")}`;
    lines.forEach(l=>l.classList.toggle("hl",(f.line||[]).includes(+l.dataset.n)));
    rg.max=st.frames.length-1;rg.value=st.i;cnt.textContent=`${st.i+1} / ${st.frames.length}`};
  const stop=()=>{clearTimeout(st.timer);st.timer=null;pb.textContent="▶ Play"};
  const tick=()=>{clearTimeout(st.timer);st.timer=setTimeout(()=>{if(st.i<st.frames.length-1){st.i++;render();tick()}else stop()},1500/st.speed)};
  const run=()=>{stop();hint.textContent="";try{st.frames=mod.gen(mod.read(host));st.i=0;render()}catch(e){hint.textContent=e.message}};
  host.addEventListener("click",e=>{const b=e.target.closest("button");if(!b)return;
    if(b.dataset.pr!==undefined){mod.write(host,mod.presets[+b.dataset.pr].inst);run();return}
    const a=b.dataset.a;if(a==="apply")run();else if(a==="reset"){stop();st.i=0;render()}
    else if(a==="back"){stop();if(st.i>0){st.i--;render()}}else if(a==="next"){stop();if(st.i<st.frames.length-1){st.i++;render()}}
    else if(a==="play"){if(st.timer){stop();return}if(st.i>=st.frames.length-1){st.i=0;render()}pb.textContent="❚❚ Pause";tick()}});
  rg.addEventListener("input",()=>{stop();st.i=+rg.value;render()});
  q(".sv-speed").addEventListener("change",e=>{st.speed=+e.target.value;if(st.timer)tick()});
  host.addEventListener("keydown",e=>{if(e.key==="Enter"&&e.target.matches(".in")){e.preventDefault();run()}});
  mod.write(host,mod.presets[0].inst);run()};
W["redviz"]=el=>{el.dataset.viz=el.dataset.red;const m=REDVIZ[el.dataset.red];if(!m)throw new Error("no reduction "+el.dataset.red);buildRed(el,m)};
W["redmap"]=el=>buildMap(el);
W["fig"]=el=>{const X={cliqueFig:cliqueFigure,vcFig:vcFigure};const f=X[el.dataset.fig]||SVGS[el.dataset.fig];el.innerHTML=typeof f==="function"?f():f};

}

/* ---------- NP-completeness proof template + drill ---------- */
W["template"]=el=>{
 const D=window.AG_PT,S=D.SLOTS,T=D.TPL;let cur=-1,shown=S.length,tm=null;
 el.innerHTML=`<div class="lab-head"><span class="mono">Prove that B is NP-complete</span><span class="mono tp-count"></span></div>
  <div class="lab-pad"><div class="toolbar tp-pick" style="margin-top:0"><button class="chip" type="button" data-r="-1" aria-pressed="true">Blank template</button>${T.map((r,i)=>`<button class="chip" type="button" data-r="${i}" aria-pressed="false"><b class="mono">${r.num}</b> ${esc(r.A)} → ${esc(r.B)}</button>`).join("")}</div>
  <div class="tp-banner"><span class="tp-pill">A</span><span class="tp-arrow">∝ₚ</span><span class="tp-pill b">B</span><span class="tp-proves">known NP-complete <b>A</b> reduces to the new problem <b>B</b></span></div>
  <ol class="tp-slots">${S.map((s,i)=>`<li class="tp-slot h-${s.h}" data-i="${i}"><span class="tp-num">${i+1}</span><div><b>${esc(s.n)}</b><p class="tp-frame">${esc(s.frame)}</p><p class="tp-fill"></p></div></li>`).join("")}</ol></div>
  <div class="player"><button class="chip" type="button" data-a="reset" aria-label="Reset">⟲</button><button class="chip" type="button" data-a="back">← Back</button><button class="chip red" type="button" data-a="play">▶ Play</button><button class="chip" type="button" data-a="step">Step →</button><button class="chip" type="button" data-a="copy">Copy as exam answer</button><span class="mono tp-msg" role="status"></span></div>`;
 const slots=$$(".tp-slot",el),pb=$('[data-a="play"]',el);
 const fill=()=>{const r=T[cur];
  $$(".tp-pill",el)[0].textContent=r?r.A:"A";$$(".tp-pill",el)[1].textContent=r?r.B:"B";
  slots.forEach((li,i)=>{const s=S[i];let v="";
   if(r){if(s.k==="goal")v=`Show ${r.B} ∈ NP and ${r.A} ∝ₚ ${r.B}.`;else if(s.k==="end")v=`${r.B} ∈ NP and ${r.A} ∝ₚ ${r.B} with ${r.A} NP-complete, so ${r.B} is NP-complete. ∎`;else v=r[s.k]||""}
   $(".tp-fill",li).textContent=v;li.classList.toggle("hide",i>=shown);li.classList.toggle("filled",!!r)});
  $(".tp-count",el).textContent=cur<0?"blank template":`${shown} / ${S.length} steps`;
  $$("[data-r]",el).forEach(b=>b.setAttribute("aria-pressed",+b.dataset.r===cur))};
 const stop=()=>{clearInterval(tm);tm=null;pb.textContent="▶ Play"};
 el.addEventListener("click",e=>{const b=e.target.closest("button");if(!b)return;
  if(b.dataset.r!=null){stop();cur=+b.dataset.r;shown=cur<0?S.length:1;fill();return}
  const a=b.dataset.a;
  if(a==="reset"){stop();shown=cur<0?S.length:1;fill()}
  if(a==="back"){stop();shown=Math.max(1,shown-1);fill()}
  if(a==="step"){stop();if(cur<0){cur=0;shown=1}else shown=Math.min(S.length,shown+1);fill()}
  if(a==="play"){if(tm){stop();return}if(cur<0)cur=0;if(shown>=S.length)shown=0;pb.textContent="❚❚ Pause";tm=setInterval(()=>{shown++;fill();if(shown>=S.length)stop()},reduce?2200:1400)}
  if(a==="copy"){const r=T[cur];const txt=S.map((s,i)=>`${i+1}. ${s.n}: ${r?$(".tp-fill",slots[i]).textContent:s.frame}`).join("\n");
   const m=$(".tp-msg",el);try{navigator.clipboard.writeText(txt).then(()=>m.textContent="Copied.",()=>m.textContent="Copy is blocked here: select the steps instead.")}catch(err){m.textContent="Copy is blocked here: select the steps instead."}}});
 fill()};

W["drill"]=el=>{
 const D=window.AG_PT,S=D.SLOTS,T=D.TPL,ask=["np","con","kk","fwd","bwd"];let right=0,total=0,curQ=null,last="";
 el.innerHTML=`<div class="lab-head"><span class="mono">Which line fits?</span><span class="mono dr-score">0 / 0</span></div><div class="lab-pad"><div class="dr-q"></div><div class="dr-opts"></div></div><div class="player"><button class="chip red" type="button" data-a="next">Next question</button><span class="mono dr-msg" role="status"></span></div>`;
 const pick=a=>a[Math.floor(Math.random()*a.length)];
 const next=()=>{let r,k;do{r=pick(T);k=pick(ask)}while(r.id+k===last);last=r.id+k;
  const others=[...new Set(T.filter(x=>x!==r&&x[k]!==r[k]).map(x=>x[k]))].sort(()=>Math.random()-.5).slice(0,2);
  const opts=[r[k],...others].sort(()=>Math.random()-.5),sl=S.find(s=>s.k===k);curQ={a:r[k],opts,done:false};
  $(".dr-q",el).innerHTML=`<div class="tp-banner"><span class="tp-pill">${esc(r.A)}</span><span class="tp-arrow">∝ₚ</span><span class="tp-pill b">${esc(r.B)}</span><span class="tp-proves">step: <b>${esc(sl.n)}</b></span></div>`;
  $(".dr-opts",el).innerHTML=opts.map((o,i)=>`<button type="button" class="dr-opt" data-i="${i}">${esc(o)}</button>`).join("");$(".dr-msg",el).textContent=""};
 el.addEventListener("click",e=>{const o=e.target.closest(".dr-opt");
  if(o&&!curQ.done){curQ.done=true;total++;const ok=curQ.opts[+o.dataset.i]===curQ.a;if(ok)right++;
   $$(".dr-opt",el).forEach(b=>{b.disabled=true;if(curQ.opts[+b.dataset.i]===curQ.a)b.classList.add("right")});if(!ok)o.classList.add("wrong");
   $(".dr-score",el).textContent=`${right} / ${total}`;$(".dr-msg",el).textContent=ok?"Correct.":"Not this one: the green line is the right step.";return}
  if(e.target.closest('[data-a="next"]'))next()});
 next()};

/* ---------- Part 4: approximation labs ---------- */
const labShell=(el,title,extraHead="")=>{el.innerHTML=`<div class="lab-head"><span class="mono">${title}</span>${extraHead}</div><div class="lab-fig"></div><div class="counters"></div><div class="say" aria-live="polite"></div>`;return{fig:$(".lab-fig",el),cn:$(".counters",el),say:$(".say",el)}};
const showFrame=(ui,x,draw)=>{ui.fig.innerHTML=draw(x);ui.say.innerHTML=`<span class="mono">${x.t}</span>${x.s}`;ui.cn.innerHTML=Object.entries(x.c||{}).map(([k,v])=>`<div><b>${v}</b>${k}</div>`).join("")};
/* rebuildable player: replaces any old bar */
const replay=(el,frames,render,speed)=>{const old=$(".player",el);if(old)old.remove();player(el,frames.length,i=>render(frames[i]),{speed})};

/* bin packing: FF, FFD, BF, BFD */
W["binpack"]=el=>{
 let items=(el.dataset.items||"0.1,0.5,0.7,0.9,0.2,0.4").split(",").map(Number),mode=el.dataset.mode||"FF";
 el.innerHTML=`<div class="lab-head"><span class="mono">Bin packing · step by step</span><div class="toolbar" style="margin:0">${["FF","FFD","BF","BFD"].map(m=>`<button class="chip" type="button" data-m="${m}">${m}</button>`).join("")}</div></div>
  <div class="sv-in"><label>Item sizes (0 &lt; s ≤ 1)<input class="in-a" spellcheck="false" aria-label="Item sizes"></label><button class="chip red" type="button" data-a="run">Run</button><span class="hint"></span></div>
  <div class="lab-fig"></div><div class="counters"></div><div class="say" aria-live="polite"></div>`;
 const ui={fig:$(".lab-fig",el),cn:$(".counters",el),say:$(".say",el)},inp=$(".in-a",el);
 const r2=v=>Math.round(v*100)/100;
 const build=()=>{const dec=mode.endsWith("D"),best=mode.startsWith("B");const order=dec?items.slice().sort((a,b)=>b-a):items.slice();
  const bins=[],F=[],lb=Math.ceil(r2(items.reduce((a,b)=>a+b,0))-1e-9);
  F.push({bins:[],cur:null,t:"START",s:`${dec?"Sort the items largest first: "+order.join(", ")+". Then a":"Take the items in input order: "+order.join(", ")+". A"}pply ${best?"Best Fit: put each item in the <b>fullest</b> bin it still fits in":"First Fit: put each item in the <b>first</b> bin it fits in"}; if none fits, open a new bin.`,c:{"items":order.length,"lower bound ⌈Σs⌉":lb}});
  order.forEach(s=>{let k=-1;
   if(best){let lvl=-1;bins.forEach((b,i)=>{const L=r2(b.reduce((a,c)=>a+c,0));if(L+s<=1+1e-9&&L>lvl){lvl=L;k=i}})}
   else k=bins.findIndex(b=>r2(b.reduce((a,c)=>a+c,0))+s<=1+1e-9);
   const levels=bins.map(b=>r2(b.reduce((a,c)=>a+c,0)));
   const why=k<0?`No bin has room for ${s} (levels ${levels.join(", ")||"none"}), so open bin ${bins.length+1}.`:best?`Bins with room: ${levels.map((L,i)=>L+s<=1+1e-9?`B${i+1} (${L})`:null).filter(Boolean).join(", ")}. The fullest is B${k+1}.`:`B${k+1} is the first bin with room (level ${levels[k]}).`;
   if(k<0){bins.push([s]);k=bins.length-1}else bins[k].push(s);
   F.push({bins:bins.map(b=>b.slice()),cur:[k,bins[k].length-1],t:`ITEM ${s}`,s:why,c:{"bins":bins.length,"lower bound ⌈Σs⌉":lb}})});
  F.push({bins:bins.map(b=>b.slice()),cur:null,t:"DONE",s:`${mode} used <b>${bins.length} bins</b>. The optimum is at least ⌈Σs⌉ = ${lb}${bins.length===lb?", so this packing is optimal.":"."}`,c:{"bins":bins.length,"lower bound ⌈Σs⌉":lb}});
  return F};
 const draw=x=>{const W2=Math.max(6,x.bins.length)*86+20,H=230;let s=`<svg class="gsvg bp" viewBox="0 0 ${W2} ${H}" role="img" aria-label="Bins">`;
  x.bins.forEach((b,i)=>{const X=20+i*86,top=30,h=170;s+=`<rect class="bin" x="${X}" y="${top}" width="60" height="${h}" rx="6"/>`;let y=top+h;
   b.forEach((v,j)=>{const hh=v*h;y-=hh;const on=x.cur&&x.cur[0]===i&&x.cur[1]===j;s+=`<rect class="it${on?" on":""}" x="${X+3}" y="${y+1.5}" width="54" height="${hh-3}" rx="4"/><text class="itl${on?" on":""}" x="${X+30}" y="${y+hh/2}">${v}</text>`});
   s+=`<text class="bl" x="${X+30}" y="${top+h+20}">B${i+1}</text>`});
  return s+"</svg>"};
 const go=()=>{$$("[data-m]",el).forEach(b=>b.setAttribute("aria-pressed",b.dataset.m===mode));replay(el,build(),x=>showFrame(ui,x,draw),1300)};
 inp.value=items.join(", ");
 $$("[data-m]",el).forEach(b=>b.onclick=()=>{mode=b.dataset.m;go()});
 const run=()=>{const t=inp.value.split(/[\s,;]+/).filter(Boolean).map(Number);if(!t.length||t.length>12||t.some(v=>!(v>0&&v<=1))){$(".hint",el).textContent="Enter 1 to 12 sizes between 0 and 1, separated by commas.";return}$(".hint",el).textContent="";items=t;go()};
 $('[data-a="run"]',el).onclick=run;inp.onkeydown=e=>{if(e.key==="Enter")run()};
 go()};

/* vertex cover: Greedy VC vs XVC */
const VCG={
 notes:{w:560,h:250,n:{a:[110,60],b:[300,60],c:[450,135],e:[110,200],d:[300,200]},e:"ab ae ed ad bd bc dc"},
 star:{w:560,h:250,n:{c:[280,125],l1:[150,50],l2:[410,50],l3:[480,125],l4:[410,205],l5:[150,205],l6:[80,125]},e:"l1c l2c l3c l4c l5c l6c",lb:{c:"c",l1:"1",l2:"2",l3:"3",l4:"4",l5:"5",l6:"6"}},
 path:{w:560,h:160,n:{p1:[50,80],p2:[140,80],p3:[230,80],p4:[320,80],p5:[410,80],p6:[500,80]},e:"p1p2 p2p3 p3p4 p4p5 p5p6",lb:{p1:"1",p2:"2",p3:"3",p4:"4",p5:"5",p6:"6"}}};
W["vcapprox"]=el=>{
 let g="notes",mode="greedy";
 el.innerHTML=`<div class="lab-head"><span class="mono">Vertex cover · Greedy VC vs XVC</span><div class="toolbar" style="margin:0"><button class="chip" type="button" data-g="notes">Notes' graph</button><button class="chip" type="button" data-g="star">Star</button><button class="chip" type="button" data-g="path">Path</button><span style="width:8px"></span><button class="chip" type="button" data-v="greedy">Greedy VC</button><button class="chip" type="button" data-v="xvc">XVC</button></div></div><div class="lab-fig"></div><div class="counters"></div><div class="say" aria-live="polite"></div>`;
 const ui={fig:$(".lab-fig",el),cn:$(".counters",el),say:$(".say",el)};
 const parse=G=>{const ids=Object.keys(G.n);return G.e.split(" ").map(s=>{for(const a of ids)if(s.startsWith(a)&&ids.includes(s.slice(a.length)))return[a,s.slice(a.length)]})};
 const optVC=G=>{const ids=Object.keys(G.n),E=parse(G);let best=ids.length;for(let m=0;m<1<<ids.length;m++){const S=ids.filter((x,i)=>m>>i&1);if(S.length<best&&E.every(([u,v])=>S.includes(u)||S.includes(v)))best=S.length}return best};
 const build=()=>{const G=VCG[g],E=parse(G),C=new Set(),gone=new Set(),F=[],opt=optVC(G);const L=x=>(G.lb&&G.lb[x])||x;
  F.push({C:new Set(),gone:new Set(),pick:null,t:"START",s:`C = ∅. ${mode==="greedy"?"Greedy VC adds only the <b>first</b> end x of each chosen edge.":"XVC adds <b>both</b> ends of each chosen edge."} Edges are chosen in list order.`,c:{"|C|":0,"optimal |C*|":opt}});
  for(const [x,y] of E){const k=x+y;if(gone.has(k))continue;
   F.push({C:new Set(C),gone:new Set(gone),pick:k,t:`CHOOSE (${L(x)}, ${L(y)})`,s:`Edge (${L(x)}, ${L(y)}) is still uncovered.`,c:{"|C|":C.size,"optimal |C*|":opt}});
   const add=mode==="greedy"?[x]:[x,y];add.forEach(v=>C.add(v));
   E.forEach(([u,v])=>{if(add.includes(u)||add.includes(v))gone.add(u+v)});
   F.push({C:new Set(C),gone:new Set(gone),pick:null,t:"ADD TO C",s:`Add ${add.map(L).join(" and ")} to C and delete ${add.length>1?"them":"it"} with all ${add.length>1?"their":"its"} edges.`,c:{"|C|":C.size,"optimal |C*|":opt}})}
  F.push({C:new Set(C),gone:new Set(gone),pick:null,t:"DONE",s:`E = ∅. ${mode==="greedy"?"Greedy VC":"XVC"} found a cover of size <b>${C.size}</b>; the optimum is ${opt}, a ratio of ${(C.size/opt).toFixed(2)}.${mode==="greedy"&&g==="star"?" On a star, greedy keeps picking leaves: the ratio grows with the number of leaves, so R(Greedy VC) is unbounded.":""}${mode==="xvc"?" XVC is never worse than 2 × optimal.":""}`,c:{"|C|":C.size,"optimal |C*|":opt}});
  return F};
 const draw=x=>{const G=VCG[g];return drawGraph({w:G.w,h:G.h,nodes:Object.fromEntries(Object.entries(G.n).map(([k,[X,Y]])=>[k,{x:X,y:Y,lb:(G.lb&&G.lb[k])||k,cls:x.C.has(k)?"inC":""}])),
   extra:"",edges:parse(G).map(([u,v])=>({u,v,cls:"und "+(x.pick===u+v?"on":x.gone.has(u+v)?"dim":"")}))},"graph")};
 const go=()=>{$$("[data-g]",el).forEach(b=>b.setAttribute("aria-pressed",b.dataset.g===g));$$("[data-v]",el).forEach(b=>b.setAttribute("aria-pressed",b.dataset.v===mode));replay(el,build(),x=>showFrame(ui,x,draw),1200)};
 $$("[data-g]",el).forEach(b=>b.onclick=()=>{g=b.dataset.g;go()});$$("[data-v]",el).forEach(b=>b.onclick=()=>{mode=b.dataset.v;go()});
 go()};

/* XETSP: MST → double → Euler cycle → shortcut */
W["xetsp"]=el=>{
 const notes={P:{f:[150,40],e:[310,40],d:[230,110],b:[230,215],g:[110,235],a:[170,320],c:[300,320]},T:[["a","b"],["b","c"],["b","d"],["d","e"],["d","f"],["b","g"]],start:"a"};
 let cur="notes";
 el.innerHTML=`<div class="lab-head"><span class="mono">XETSP · approximate Euclidean TSP</span><div class="toolbar" style="margin:0"><button class="chip" type="button" data-p="notes">Notes' tree</button><button class="chip" type="button" data-p="rand">Random points</button></div></div><div class="lab-fig"></div><div class="counters"></div><div class="say" aria-live="polite"></div>`;
 const ui={fig:$(".lab-fig",el),cn:$(".counters",el),say:$(".say",el)};
 const dist=(P,a,b)=>Math.hypot(P[a][0]-P[b][0],P[a][1]-P[b][1])/10;
 const prim=P=>{const ids=Object.keys(P),inT=new Set([ids[0]]),T=[];while(inT.size<ids.length){let best=null;for(const u of inT)for(const v of ids)if(!inT.has(v)){const d=dist(P,u,v);if(!best||d<best[2])best=[u,v,d]}T.push([best[0],best[1]]);inT.add(best[1])}return T};
 const build=inst=>{const {P,T,start}=inst,adj={};T.forEach(([u,v])=>{(adj[u]=adj[u]||[]).push(v);(adj[v]=adj[v]||[]).push(u)});
  const walk=[];const dfs=(u,p)=>{walk.push(u);for(const v of adj[u]||[])if(v!==p){dfs(v,u);walk.push(u)}};dfs(start,null);
  const seen=new Set(),tour=[];walk.forEach(v=>{if(!seen.has(v)){seen.add(v);tour.push(v)}});tour.push(start);
  const lenT=T.reduce((a,[u,v])=>a+dist(P,u,v),0),lenTour=tour.slice(1).reduce((a,v,i)=>a+dist(P,tour[i],v),0);
  const F=[];const f1=v=>v.toFixed(1);
  F.push({mode:"pts",t:"POINTS",s:`${Object.keys(P).length} points in the plane. Distances are straight lines, so the triangle inequality holds.`,c:{}});
  F.push({mode:"T",t:"1 · MST T",s:`Start with a minimum spanning tree T: the cheapest network that links all points.`,c:{"|T|":f1(lenT)}});
  F.push({mode:"T2",t:"2 · DOUBLE",s:`T′ = T with every edge doubled. Every vertex now has even degree, so T′ has an Euler cycle. |T′| = 2|T|.`,c:{"|T|":f1(lenT),"|T′|":f1(2*lenT)}});
  for(let i=1;i<walk.length;i++)F.push({mode:"walk",k:i,walk,t:"3 · EULER CYCLE",s:`Walk every edge of T′ once: <b>${walk.slice(0,i+1).join(" ")}</b>`,c:{"|T′|":f1(2*lenT)}});
  F.push({mode:"tour",tour,walk,t:"4 · SHORTCUT",s:`Skip every vertex already visited: <b>${tour.join(" ")}</b>. By the triangle inequality, a shortcut is never longer than the path it skips.`,c:{"|t|":f1(lenTour),"|T′| = 2|T|":f1(2*lenT)}});
  F.push({mode:"tour",tour,walk,t:"5 · RESULT",s:`|t| ≤ |T′| = 2|T| &lt; 2|t*|, because removing one edge from the optimal tour t* gives a spanning tree, which is at least as long as the MST. So <b>R(XETSP) &lt; 2</b>.`,c:{"|t|":f1(lenTour),"2|T|":f1(2*lenT)}});
  return F};
 const draw=x=>{const {P,T}=x.inst,W2=380,H=360;let s=`<svg class="gsvg" viewBox="0 0 ${W2} ${H}" role="img" aria-label="XETSP">`;
  const ln=(a,b,cls,off=0)=>{const [x1,y1]=P[a],[x2,y2]=P[b],L=Math.hypot(x2-x1,y2-y1),nx=-(y2-y1)/L*off,ny=(x2-x1)/L*off;return `<g class="ed ${cls}"><line x1="${x1+nx}" y1="${y1+ny}" x2="${x2+nx}" y2="${y2+ny}" style="marker-end:none"/></g>`};
  if(x.mode==="T")T.forEach(([u,v])=>s+=ln(u,v,"full"));
  if(x.mode==="T2"||x.mode==="walk")T.forEach(([u,v])=>{s+=ln(u,v,"",4)+ln(u,v,"",-4)});
  if(x.mode==="walk")for(let i=1;i<=x.k;i++)s+=ln(x.walk[i-1],x.walk[i],"on",0);
  if(x.mode==="tour"){T.forEach(([u,v])=>s+=ln(u,v,"dim"));for(let i=1;i<x.tour.length;i++){const [x1,y1]=P[x.tour[i-1]],[x2,y2]=P[x.tour[i]],L=Math.hypot(x2-x1,y2-y1);s+=`<g class="ed on"><line x1="${x1+(x2-x1)*17/L}" y1="${y1+(y2-y1)*17/L}" x2="${x2-(x2-x1)*20/L}" y2="${y2-(y2-y1)*20/L}"/></g>`}}
  Object.entries(P).forEach(([k,[X,Y]])=>s+=`<g class="nd ${k===x.inst.start?"src":""}"><circle cx="${X}" cy="${Y}" r="17"/><text x="${X}" y="${Y}">${k}</text></g>`);
  return s+"</svg>"};
 const go=()=>{$$("[data-p]",el).forEach(b=>b.setAttribute("aria-pressed",b.dataset.p===cur));let inst;
  if(cur==="notes")inst=notes;else{const P={},ids="abcdefgh";for(let i=0;i<8;i++)P[ids[i]]=[30+Math.random()*320,30+Math.random()*300];inst={P,T:prim(P),start:"a"}}
  const F=build(inst).map(f=>({...f,inst}));replay(el,F,x=>showFrame(ui,x,draw),1000)};
 $$("[data-p]",el).forEach(b=>b.onclick=()=>{cur=b.dataset.p;go()});go()};

/* 0/1 knapsack dynamic programming table */
W["knapdp"]=el=>{
 const it=JSON.parse(el.dataset.items),C=+el.dataset.c,n=it.length;
 const V=Array.from({length:n+1},()=>Array(C+1).fill(0));const F=[];
 F.push({i:0,j:-1,t:"START",s:`Row 0 and column 0 are 0: no items, or no room. Fill the table row by row.`});
 for(let i=1;i<=n;i++){const [v,s]=it[i-1];for(let j=1;j<=C;j++){let txt;
  if(j<s){V[i][j]=V[i-1][j];txt=`u${i} (size ${s}) does not fit in capacity ${j}: copy the cell above, V[${i}, ${j}] = ${V[i][j]}.`}
  else{const skip=V[i-1][j],take=V[i-1][j-s]+v;V[i][j]=Math.max(skip,take);txt=`max{ skip V[${i-1}, ${j}] = ${skip}, take V[${i-1}, ${j-s}] + ${v} = ${take} } = <b>${V[i][j]}</b>`}
  F.push({i,j,V:V.map(r=>r.slice()),t:`V[${i}, ${j}]`,s:txt,from:j<s?[[i-1,j]]:[[i-1,j],[i-1,j-s]]})}}
 const pick=[];let j=C;for(let i=n;i>0;i--)if(V[i][j]!==V[i-1][j]){pick.push(i);j-=it[i-1][1]}
 F.push({i:n,j:C,V,t:"ANSWER",s:`V[${n}, ${C}] = <b>${V[n][C]}</b>. Trace back: where a value differs from the cell above, that item was taken: ${pick.reverse().map(k=>"u"+k).join(", ")}.`,pick});
 el.innerHTML=`<div class="lab-head"><span class="mono">0/1 knapsack · DP table, C = ${C}</span><span class="mono">${it.map(([v,s],k)=>`u${k+1} (v ${v}, s ${s})`).join(" · ")}</span></div><div class="lab-pad kd"></div><div class="say" aria-live="polite"></div>`;
 const box=$(".kd",el),say=$(".say",el);
 player(el,F.length,k=>{const x=F[k],T=x.V||V.map(r=>r.map(()=>0));
  let h=`<div class="tbl-wrap"><table class="dp"><thead><tr><th>i \\ j</th>${Array.from({length:C+1},(_,j)=>`<th>${j}</th>`).join("")}</tr></thead><tbody>`;
  for(let i=0;i<=n;i++){h+=`<tr class="${x.pick&&x.pick.includes(i)?"pk":""}"><th>${i}${i?` <small>u${i}</small>`:""}</th>`;for(let j=0;j<=C;j++){const filled=i===0||j===0||i<x.i||(i===x.i&&j<=x.j)||x.t==="ANSWER";const cls=(i===x.i&&j===x.j?"cur ":"")+((x.from||[]).some(([a,b])=>a===i&&b===j)?"src ":"")+(filled?"":"empty");h+=`<td class="${cls}">${filled?T[i][j]:""}</td>`}h+="</tr>"}
  box.innerHTML=h+"</tbody></table></div>";say.innerHTML=`<span class="mono">${x.t}</span>${x.s}`},{speed:700})};

{
/* ---------- backtracking: 3-coloring (Alg. 12.2) and n-queens (Alg. 12.3) ----------
   Both follow the same iterative loop from Alsuwaiyel ch. 12:
     while k ≥ 1: while v[k] ≤ D − 1: v[k]++ ; legal → stop ; partial → k++ ; then v[k] = 0, k-- */
const BT_PSEUDO=(v,D,what)=>[
 [0,`for k ← 1 to n: ${v}[k] ← 0`],[0,"flag ← false; k ← 1"],[0,"while k ≥ 1"],[1,`while ${v}[k] ≤ ${D-1}`],[2,`${v}[k] ← ${v}[k] + 1`],
 [2,`if ${v} is a legal ${what} then flag ← true; exit both loops`],[2,`else if ${v} is partial then k ← k + 1   {advance}`],[1,"end while"],
 [1,`${v}[k] ← 0; k ← k − 1   {backtrack}`],[0,"end while"],[0,`if flag then output ${v} else output "no solution"`]];

/* run the loop; clash(v,k) returns null if v[1..k] is consistent, else a reason object */
const btRun=(n,D,clash,limit=4000)=>{
 const v=Array(n+1).fill(0),F=[],tree=[{id:0,k:0,val:0,par:-1,dead:false}];let k=1,tries=0,backs=0,path=[0],done=false;
 F.push({v:v.slice(),k:1,line:[1,2],ev:"start",tries,backs,node:0,tree:1});
 outer:while(k>=1){
  while(v[k]<=D-1){
   v[k]++;tries++;
   const id=tree.length;tree.push({id,k,val:v[k],par:path[k-1],dead:false});path[k]=id;
   const why=clash(v,k);
   if(why){tree[id].dead=true;F.push({v:v.slice(),k,line:[5,7],ev:"clash",why,tries,backs,node:id,tree:tree.length})}
   else if(k===n){F.push({v:v.slice(),k,line:[5,6],ev:"legal",tries,backs,node:id,tree:tree.length});done=true;break outer}
   else{F.push({v:v.slice(),k,line:[5,7],ev:"advance",tries,backs,node:id,tree:tree.length});k++}
   if(F.length>limit)break outer}
  v[k]=0;k--;backs++;
  F.push({v:v.slice(),k,line:[9],ev:"back",tries,backs,node:path[k]??0,tree:tree.length,from:k+1})}
 if(!done)F.push({v:v.slice(),k:0,line:[11],ev:"none",tries,backs,node:0,tree:tree.length});
 else F.push({v:v.slice(),k:n,line:[11],ev:"done",tries,backs,node:path[n],tree:tree.length});
 return{F,tree}};

const btShell=(el,head,toolbar,stageCls,pseudo,name)=>{
 el.innerHTML=`<div class="lab-head"><span class="mono">${head}</span><div class="toolbar" style="margin:0">${toolbar}</div></div>
  <div class="lab-body sv-body"><div class="sv-stage"><div class="sv-chips"></div><div class="${stageCls}"></div></div>
  <div class="algo sv-code"><div class="algo-h"><span class="mono">Pseudocode</span>${name}</div><ol class="code">${pseudo.map(([i,t],j)=>`<li data-n="${j+1}">${"  ".repeat(i)}${esc(t)}</li>`).join("")}</ol></div></div>
  <div class="counters"></div><div class="say" aria-live="polite"></div>`;
 return{stage:$("."+stageCls,el),chips:$(".sv-chips",el),cn:$(".counters",el),say:$(".say",el),lines:$$(".sv-code li",el)}};

/* ---------- 3-coloring ---------- */
const COL_G={
 ex121:{lb:"Example 12.1",names:"abcde",pos:[[120,34],[42,98],[198,98],[72,192],[168,192]],E:[[0,1],[0,2],[1,3],[1,4],[2,3],[2,4],[3,4]]},
 k4:{lb:"K₄ (no 3-coloring)",names:"abcd",pos:[[120,34],[40,120],[200,120],[120,196]],E:[[0,1],[0,2],[0,3],[1,2],[1,3],[2,3]]},
 c5:{lb:"5-cycle",names:"abcde",pos:[[120,30],[204,92],[172,192],[68,192],[36,92]],E:[[0,1],[1,2],[2,3],[3,4],[4,0]]}};
W["bt-color"]=el=>{
 let G=COL_G[el.dataset.g||"ex121"];
 const ui=btShell(el,"Algorithm 12.2 · 3-coloring by backtracking",Object.entries(COL_G).map(([k,g])=>`<button class="chip" type="button" data-g="${k}">${g.lb}</button>`).join(""),"bt-stage",BT_PSEUDO("c",3,"coloring"),"3-COLORITER");
 const go=()=>{
  const n=G.names.length,adj=Array.from({length:n+1},()=>[]);G.E.forEach(([u,v])=>{adj[u+1].push(v+1);adj[v+1].push(u+1)});
  const clash=(c,k)=>{const j=adj[k].find(u=>u<k&&c[u]===c[k]);return j?{j}:null};
  const {F,tree}=btRun(n,3,clash);
  /* lay the tree out: leaves left to right in generation order, parents centred */
  const kids=tree.map(()=>[]);tree.forEach(t=>{if(t.par>=0)kids[t.par].push(t.id)});
  let leaf=0;const X=[];const place=id=>{if(!kids[id].length){X[id]=leaf++;return X[id]}const xs=kids[id].map(place);X[id]=(xs[0]+xs[xs.length-1])/2;return X[id]};place(0);
  const TW=Math.max(260,leaf*30+40),TH=(n+1)*44+18,tx=i=>20+X[i]*((TW-40)/Math.max(1,leaf-1)||0),ty=i=>18+tree[i].k*44;
  const nm=k=>G.names[k-1];
  const show=f=>{
   const c=f.v,bad=f.ev==="clash"?[f.k,f.why.j]:[];
   const gsvg=`<svg class="gsvg bt-g" viewBox="0 0 240 228" role="img" aria-label="Graph being colored">${G.E.map(([u,v])=>{const p=G.pos[u],q=G.pos[v],hot=bad.includes(u+1)&&bad.includes(v+1);return`<line class="bt-e${hot?" hot":""}" x1="${p[0]}" y1="${p[1]}" x2="${q[0]}" y2="${q[1]}"/>`}).join("")}
    ${G.pos.map((p,i)=>`<g class="nd${c[i+1]?" k"+c[i+1]:""}${i+1===f.k&&f.ev!=="back"?" cur":""}${bad.includes(i+1)?" clash":""}"><circle cx="${p[0]}" cy="${p[1]}" r="17"/><text x="${p[0]}" y="${p[1]}">${G.names[i]}</text></g>`).join("")}</svg>`;
   const vis=tree.slice(0,f.tree);
   const tsvg=`<svg class="bt-tree" viewBox="0 0 ${TW} ${TH}" role="img" aria-label="Search tree, ${f.tree} nodes generated">
    ${Array.from({length:n},(_,i)=>`<text class="bt-lv" x="2" y="${18+(i+1)*44+4}">${nm(i+1)}</text>`).join("")}
    ${vis.filter(t=>t.par>=0).map(t=>`<line class="bt-te" x1="${tx(t.par)}" y1="${ty(t.par)}" x2="${tx(t.id)}" y2="${ty(t.id)}"/>`).join("")}
    ${vis.map(t=>`<g class="bt-n${t.id?" k"+t.val:" root"}${t.dead?" dead":""}${t.id===f.node?" on":""}"><circle cx="${tx(t.id)}" cy="${ty(t.id)}" r="${t.id?10:6}"/>${t.id?`<text x="${tx(t.id)}" y="${ty(t.id)}">${t.dead?"✕":t.val}</text>`:""}</g>`).join("")}</svg>`;
   ui.stage.innerHTML=`<div class="bt-pair">${gsvg}<div class="bt-tw">${tsvg}</div></div>`;
   ui.chips.innerHTML=`<span class="vchip"><i>c</i>(${c.slice(1).map(x=>x||"·").join(", ")})</span><span class="vchip"><i>k</i>${f.k||"0"}</span>`;
   ui.cn.innerHTML=`<div><b>${f.tree}</b>nodes generated</div><div><b>${f.backs}</b>backtracks</div><div><b>${(3**(n+1)-1)/2}</b>nodes in the full tree</div>`;
   ui.lines.forEach(l=>l.classList.toggle("hl",f.line.includes(+l.dataset.n)));
   const s={start:`Every vertex starts uncolored. Begin at vertex ${nm(1)}.`,
    clash:`Try ${nm(f.k)} = ${c[f.k]}: it clashes with neighbour ${f.why&&nm(f.why.j)}, which also has color ${c[f.k]}. Dead node: no child is generated.`,
    advance:`Try ${nm(f.k)} = ${c[f.k]}: no colored neighbour has this color, so c is partial. Advance to ${nm(f.k+1)}.`,
    legal:`${nm(f.k)} = ${c[f.k]} completes a <b>legal coloring</b>. Stop.`,
    back:`All 3 colors failed for ${f.from&&nm(f.from)}. Reset it to 0 and backtrack${f.k?` to ${nm(f.k)}`:""}.`,
    done:`Legal coloring <b>(${c.slice(1).join(", ")})</b> after generating ${f.tree} of the ${(3**(n+1)-1)/2} nodes in the full tree.`,
    none:`k reached 0: every branch was a dead end. This graph has <b>no 3-coloring</b>.`}[f.ev];
   ui.say.innerHTML=`<span class="mono">${{start:"START",clash:"DEAD END",advance:"PARTIAL",legal:"LEGAL",back:"BACKTRACK",done:"DONE",none:"NO SOLUTION"}[f.ev]}</span>${s}`};
  replay(el,F,show,1100)};
 el.addEventListener("click",e=>{const b=e.target.closest("[data-g]");if(!b)return;G=COL_G[b.dataset.g];go()});
 go()};

/* ---------- n-queens ---------- */
W["bt-queens"]=el=>{
 let N=+(el.dataset.n||4);
 const ui=btShell(el,"Algorithm 12.3 · n-queens by backtracking",[4,5,6,8].map(n=>`<button class="chip" type="button" data-q="${n}">${n} queens</button>`).join(""),"bt-board",BT_PSEUDO("x",N,"placement"),`${N}-QUEENS`);
 const go=()=>{
  $(".sv-code .algo-h",el).innerHTML=`<span class="mono">Pseudocode</span>${N}-QUEENS`;
  BT_PSEUDO("x",N,"placement").forEach(([i,t],j)=>{ui.lines[j].textContent="  ".repeat(i)+t});
  const clash=(x,k)=>{for(let j=1;j<k;j++){if(x[j]===x[k])return{j,why:"column"};if(Math.abs(x[j]-x[k])===k-j)return{j,why:"diagonal"}}return null};
  const {F}=btRun(N,N,clash,6000);
  const S=Math.min(44,Math.floor(320/N)),W0=S*N+28;
  const show=f=>{
   const x=f.v,hot=f.ev==="clash"?[f.k,f.why.j]:[];
   let sq="";for(let r=1;r<=N;r++)for(let c=1;c<=N;c++)sq+=`<rect class="bt-sq${(r+c)%2?" dk":""}${r===f.k&&f.ev!=="back"&&f.ev!=="done"?" row":""}" x="${24+(c-1)*S}" y="${4+(r-1)*S}" width="${S}" height="${S}"/>`;
   const lab=Array.from({length:N},(_,i)=>`<text class="bt-lv" x="${24+i*S+S/2}" y="${S*N+20}">${i+1}</text><text class="bt-lv" x="12" y="${4+i*S+S/2+4}">${i+1}</text>`).join("");
   const cx=c=>24+(c-.5)*S,cy=r=>4+(r-.5)*S;
   const line=hot.length?`<line class="bt-hit" x1="${cx(x[hot[1]])}" y1="${cy(hot[1])}" x2="${cx(x[hot[0]])}" y2="${cy(hot[0])}"/>`:"";
   const qs=Array.from({length:N},(_,i)=>i+1).filter(r=>x[r]).map(r=>`<g class="bt-q${hot[0]===r?" try":""}${hot[1]===r?" clash":""}${f.ev==="done"?" win":""}"><circle cx="${cx(x[r])}" cy="${cy(r)}" r="${S*.33}"/><text x="${cx(x[r])}" y="${cy(r)}" style="font-size:${Math.max(10,S*.36)}px">Q</text></g>`).join("");
   ui.stage.innerHTML=`<svg class="gsvg bt-bd" viewBox="0 0 ${W0} ${S*N+28}" role="img" aria-label="${N} by ${N} board">${sq}${lab}${line}${qs}</svg>`;
   ui.chips.innerHTML=`<span class="vchip"><i>x</i>(${x.slice(1).map(v=>v||"·").join(", ")})</span><span class="vchip"><i>k</i>${f.k||"0"}</span>`;
   ui.cn.innerHTML=`<div><b>${f.tries}</b>placements tried</div><div><b>${f.backs}</b>backtracks</div><div><b>${(N**N).toLocaleString("en")}</b>full boards (${N}<sup>${N}</sup>)</div>`;
   ui.lines.forEach(l=>l.classList.toggle("hl",f.line.includes(+l.dataset.n)));
   const s={start:`No queens yet. Row 1, column 0.`,
    clash:`Try x[${f.k}] = ${x[f.k]}: same ${f.why&&f.why.why} as the queen in row ${f.why&&f.why.j}${f.why&&f.why.why==="diagonal"?` (|${x[f.why.j]} − ${x[f.k]}| = |${f.why.j} − ${f.k}|)`:""}. Reject it and try the next column.`,
    advance:`Try x[${f.k}] = ${x[f.k]}: safe from every queen above, so x is partial. Advance to row ${f.k+1}.`,
    legal:`x[${f.k}] = ${x[f.k]} is safe and every row has a queen: a <b>legal placement</b>.`,
    back:`Row ${f.from} has no safe column left. Clear it and backtrack${f.k?` to row ${f.k}`:""}.`,
    done:`Solution <b>x = (${x.slice(1).join(", ")})</b> after ${f.tries} placements and ${f.backs} backtracks, instead of checking ${(N**N).toLocaleString("en")} boards.`,
    none:`No placement exists.`}[f.ev];
   ui.say.innerHTML=`<span class="mono">${{start:"START",clash:"REJECT",advance:"PARTIAL",legal:"LEGAL",back:"BACKTRACK",done:"DONE",none:"NO SOLUTION"}[f.ev]}</span>${s}`};
  replay(el,F,show,N>5?450:1000)};
 el.addEventListener("click",e=>{const b=e.target.closest("[data-q]");if(!b)return;N=+b.dataset.q;go()});
 go()};
}

/* ---------- Part 5: randomization labs ---------- */
/* QuickSelect with random pivots */
W["qselect"]=el=>{
 let A=(el.dataset.arr||"9,4,7,1,8,2,6").split(",").map(Number),k=+(el.dataset.k||4);
 el.innerHTML=`<div class="lab-head"><span class="mono">QuickSelect · random pivots</span><button class="chip" type="button" data-a="again">New random run</button></div>
  <div class="sv-in"><label>A<input class="in-a" spellcheck="false" aria-label="Array"></label><label class="sx">k<input class="in-x" type="number" min="1" aria-label="k"></label><button class="chip red" type="button" data-a="run">Run</button><span class="hint"></span></div>
  <div class="lab-pad qs-box"></div><div class="counters"></div><div class="say" aria-live="polite"></div>`;
 const box=$(".qs-box",el),cn=$(".counters",el),say=$(".say",el);
 const chips=(arr,cls="",piv=null)=>arr.length?arr.map(v=>`<span class="nchip ${cls}${v===piv?" on":""}">${v}</span>`).join(""):'<span class="rx-empty">empty</span>';
 const build=()=>{const F=[];let cur=A.slice(),kk=k,round=0,cmp=0;
  F.push({h:`<div class="qs-row"><b class="mono">A</b>${chips(cur)}</div>`,t:"START",s:`Find the ${k}-th smallest of ${A.length} elements.`,c:{"round":0,"comparisons":0}});
  while(true){round++;const x=cur[Math.floor(Math.random()*cur.length)];
   const A1=cur.filter(a=>a<x),A2=cur.filter(a=>a===x),A3=cur.filter(a=>a>x);cmp+=cur.length;
   F.push({h:`<div class="qs-row"><b class="mono">A</b>${chips(cur,"",x)}</div>`,t:`ROUND ${round} · PIVOT`,s:`Pick a random pivot: x = <b>${x}</b>.`,c:{"round":round,"k":kk,"comparisons":cmp-cur.length}});
   const rows=`<div class="qs-row"><b class="mono">A₁ &lt; x</b>${chips(A1)}</div><div class="qs-row"><b class="mono">A₂ = x</b>${chips(A2,"",x)}</div><div class="qs-row"><b class="mono">A₃ &gt; x</b>${chips(A3)}</div>`;
   let s,next;
   if(A1.length>=kk){s=`|A₁| = ${A1.length} ≥ k = ${kk}: the answer is among the small elements. Recurse on A₁ with k = ${kk}.`;next=[A1,kk]}
   else if(A1.length+A2.length>=kk){s=`|A₁| + |A₂| = ${A1.length+A2.length} ≥ k = ${kk}: the answer is the pivot, <b>${x}</b>.`;next=null}
   else{s=`|A₁| + |A₂| = ${A1.length+A2.length} &lt; k = ${kk}: recurse on A₃ with k = ${kk} − ${A1.length+A2.length} = ${kk-A1.length-A2.length}.`;next=[A3,kk-A1.length-A2.length]}
   F.push({h:rows,t:`ROUND ${round} · PARTITION`,s,c:{"round":round,"k":kk,"comparisons":cmp}});
   if(!next){F.push({h:`<div class="qs-row"><b class="mono">answer</b><span class="nchip on">${x}</span></div>`,t:"DONE",s:`The ${k}-th smallest element is <b>${x}</b>, found in ${round} round${round>1?"s":""}. Sorted: ${A.slice().sort((a,b)=>a-b).join(", ")}.`,c:{"rounds":round,"comparisons":cmp}});break}
   [cur,kk]=next}
  return F};
 const go=()=>replay(el,build(),x=>{box.innerHTML=x.h;say.innerHTML=`<span class="mono">${x.t}</span>${x.s}`;cn.innerHTML=Object.entries(x.c).map(([a,b])=>`<div><b>${b}</b>${a}</div>`).join("")},1400);
 const sync=()=>{$(".in-a",el).value=A.join(", ");$(".in-x",el).value=k};
 const run=()=>{const t=$(".in-a",el).value.split(/[\s,;]+/).filter(Boolean).map(Number),kv=+$(".in-x",el).value;
  if(t.length<2||t.length>14||t.some(v=>!Number.isFinite(v))||!(kv>=1&&kv<=t.length)){$(".hint",el).textContent="Enter 2 to 14 numbers and 1 ≤ k ≤ n.";return}$(".hint",el).textContent="";A=t;k=kv;go()};
 $('[data-a="run"]',el).onclick=run;$('[data-a="again"]',el).onclick=go;$$("input",el).forEach(i=>i.onkeydown=e=>{if(e.key==="Enter")run()});
 sync();go()};

/* fingerprint pattern matching: sliding I_p */
W["fingerprint"]=el=>{
 let X=el.dataset.x||"10110",Y=el.dataset.y||"110",p=+(el.dataset.p||5);
 el.innerHTML=`<div class="lab-head"><span class="mono">Randomized pattern matching · sliding fingerprint</span></div>
  <div class="sv-in"><label>X<input class="in-a" spellcheck="false" aria-label="Text X"></label><label>Y<input class="in-y" spellcheck="false" aria-label="Pattern Y"></label><label class="sx">p<input class="in-x" type="number" aria-label="Prime p"></label><button class="chip red" type="button" data-a="run">Run</button><span class="hint"></span></div>
  <div class="lab-pad fp-box"></div><div class="say" aria-live="polite"></div>`;
 const box=$(".fp-box",el),say=$(".say",el);
 const build=()=>{const n=X.length,m=Y.length,I=s=>parseInt(s,2),ip=v=>((v%p)+p)%p,Iy=ip(I(Y)),pw=ip(2**m),F=[];
  let f=ip(I(X.slice(0,m)));
  F.push({j:-1,t:"FINGERPRINT OF Y",s:`I(Y) = ${I(Y)}, so I<sub>p</sub>(Y) = ${I(Y)} mod ${p} = <b>${Iy}</b>. Precompute 2<sup>m</sup> mod p = ${pw}.`});
  for(let j=0;j<=n-m;j++){
   if(j>0){const prev=f;f=ip(2*prev-pw*+X[j-1]+ +X[j+m-1]);F.push({j,f,t:`SLIDE TO X(${j+1})`,s:`I<sub>p</sub>(X(${j+1})) = 2·${prev} − 2<sup>${m}</sup>·${X[j-1]} + ${X[j+m-1]} (mod ${p}) = <b>${f}</b>: O(1) work.`})}
   else F.push({j,f,t:"FIRST BLOCK",s:`X(1) = ${X.slice(0,m)}: I = ${I(X.slice(0,m))}, so I<sub>p</sub>(X(1)) = <b>${f}</b>.`});
   const real=X.slice(j,j+m)===Y;
   F.push({j,f,t:f===Iy?"FINGERPRINTS MATCH":"NO MATCH",s:f===Iy?(real?`${f} = ${Iy} and X(${j+1}) = ${X.slice(j,j+m)} really equals Y: <b>Y found at position ${j+1}</b>.`:`${f} = ${Iy} but X(${j+1}) = ${X.slice(j,j+m)} ≠ Y: a <b>false match</b>. Monte Carlo would wrongly report a match here.`):`${f} ≠ ${Iy}, so X(${j+1}) ≠ Y for sure.`,hit:f===Iy,real})}
  return F};
 const draw=x=>{const m=Y.length;box.innerHTML=`<div class="fp-str">${[...X].map((c,i)=>`<span class="${x.j>=0&&i>=x.j&&i<x.j+m?(x.hit?(x.real?"ok":"bad"):"win"):""}">${c}</span>`).join("")}</div><div class="fp-meta mono">Y = ${Y} · p = ${p}${x.j>=0?` · window X(${x.j+1}) = ${X.slice(x.j,x.j+m)} · I<sub>p</sub> = ${x.f}`:""}</div>`;say.innerHTML=`<span class="mono">${x.t}</span>${x.s}`};
 const sync=()=>{$(".in-a",el).value=X;$(".in-y",el).value=Y;$(".in-x",el).value=p};
 const isPrime=q=>{if(q<2)return false;for(let d=2;d*d<=q;d++)if(q%d===0)return false;return true};
 const run=()=>{const a=$(".in-a",el).value.trim(),b=$(".in-y",el).value.trim(),q=+$(".in-x",el).value;
  if(!/^[01]{2,24}$/.test(a)||!/^[01]{1,12}$/.test(b)||b.length>a.length||!isPrime(q)||q>997){$(".hint",el).textContent="Use bit strings (X up to 24 bits, Y no longer than X) and a prime p ≤ 997.";return}
  $(".hint",el).textContent="";X=a;Y=b;p=q;replay(el,build(),draw,1300)};
 $('[data-a="run"]',el).onclick=run;sync();replay(el,build(),draw,1300)};

/* ModExp by repeated squaring, and the Fermat test */
W["modexp"]=el=>{
 let a=3n,m=19n,n=11n;
 el.innerHTML=`<div class="lab-head"><span class="mono">ModExp(a, m, n) · repeated squaring</span><div class="toolbar" style="margin:0"><button class="chip" type="button" data-x="3,19,11">3¹⁹ mod 11</button><button class="chip" type="button" data-x="2,340,341">Fermat: 2³⁴⁰ mod 341</button><button class="chip" type="button" data-x="3,340,341">Fermat: 3³⁴⁰ mod 341</button><button class="chip" type="button" data-x="2,560,561">Fermat: 2⁵⁶⁰ mod 561</button></div></div>
  <div class="sv-in"><label class="sx">a<input class="in-1" type="number" aria-label="a"></label><label class="sx">m<input class="in-2" type="number" aria-label="m"></label><label class="sx">n<input class="in-3" type="number" aria-label="n"></label><button class="chip red" type="button" data-a="run">Run</button><span class="hint"></span></div>
  <div class="lab-pad me-box"></div><div class="say" aria-live="polite"></div>`;
 const box=$(".me-box",el),say=$(".say",el);
 const build=()=>{const bits=m.toString(2).split("").reverse(),F=[],rows=[];let x=1n,p=a%n;
  F.push({rows:[],t:"START",s:`m = ${m} = (${m.toString(2)})₂. Set p = a mod n = ${p} and x = 1. Square p each step, and multiply it into x where the bit is 1.`});
  bits.forEach((b,i)=>{const px=p;let xs=`${x}`;if(b==="1"){const nx=x*p%n;xs=`${x}·${p} = ${x*p}${x*p!==nx?` ≡ ${nx}`:""}`;x=nx}
   const np=p*p%n;rows.push([i,b,xs,`${p}·${p} = ${p*p}${p*p!==np?` ≡ ${np}`:""}`]);p=np;
   F.push({rows:rows.slice(),t:`BIT b${i} = ${b}`,s:b==="1"?`b<sub>${i}</sub> = 1: x = x·p mod n = <b>${x}</b>. Then square p.`:`b<sub>${i}</sub> = 0: x stays ${x}. Square p.`})});
  const fermat=m===n-1n;
  F.push({rows,t:"RESULT",s:`${a}<sup>${m}</sup> mod ${n} = <b>${x}</b>, after ${bits.length} squarings: Θ(log m) multiplications.${fermat?(x===1n?` Since a<sup>n−1</sup> ≡ 1, Prime-Test says <b>prime (probably)</b>.${n===341n||n===561n?` But ${n} = ${n===341n?"11·31":"3·11·17"} is composite: ${n===561n?"a Carmichael number":"a pseudoprime to base "+a}.`:""}`:` Since a<sup>n−1</sup> ≢ 1, Prime-Test says <b>composite (definitely)</b>.`):""}`});
  return F};
 const draw=x=>{box.innerHTML=`<div class="tbl-wrap"><table class="dp"><thead><tr><th>i</th><th>b<sub>i</sub></th><th>x</th><th>p (after squaring)</th></tr></thead><tbody>${x.rows.map(r=>`<tr><td>${r[0]}</td><td>${r[1]}</td><td>${r[2]}</td><td>${r[3]}</td></tr>`).join("")}</tbody></table></div>`;say.innerHTML=`<span class="mono">${x.t}</span>${x.s}`};
 const sync=()=>{$(".in-1",el).value=a;$(".in-2",el).value=m;$(".in-3",el).value=n};
 const go=()=>{sync();replay(el,build(),draw,1100)};
 $$("[data-x]",el).forEach(b=>b.onclick=()=>{[a,m,n]=b.dataset.x.split(",").map(BigInt);go()});
 $('[data-a="run"]',el).onclick=()=>{try{const A=BigInt($(".in-1",el).value),M=BigInt($(".in-2",el).value),N=BigInt($(".in-3",el).value);if(A<1n||M<1n||N<2n||M>10n**12n||N>10n**12n)throw 0;$(".hint",el).textContent="";a=A;m=M;n=N;go()}catch(e){$(".hint",el).textContent="Use whole numbers a ≥ 1, m ≥ 1 and n ≥ 2 (up to 10¹²)."}};
 go()};

/* Monte Carlo: an element above the median */
W["mcmedian"]=el=>{
 const A=[12,5,31,8,27,19,3,24],srt=A.slice().sort((a,b)=>a-b),med=srt[A.length/2-1];
 el.innerHTML=`<div class="lab-head"><span class="mono">Monte Carlo · an element above the median</span><span class="mono">A = ${A.join(", ")} · median = ${med}</span></div>
  <div class="lab-pad"><div class="toolbar" style="margin-top:0">${stepper("mck",3,1,10,"k samples")}<button class="chip red" type="button" data-a="one">Run once</button><button class="chip" type="button" data-a="many">Run 1000 times</button></div><div class="mc-out"></div></div>`;
 const out=$(".mc-out",el);
 const once=k=>{let x=-Infinity;const s=[];for(let i=0;i<k;i++){const y=A[Math.floor(Math.random()*A.length)];s.push(y);if(y>x)x=y}return{x,s}};
 $('[data-a="one"]',el).onclick=()=>{const k=num(el,"mck"),r=once(k);out.innerHTML=`<p>Samples: ${r.s.map(v=>`<span class="nchip${v>med?" on":""}">${v}</span>`).join(" ")}</p><p>x = <b>${r.x}</b> → ${r.x>med?"<b>success</b>: above the median.":"<b>failure</b>: every sample was ≤ the median."} Chance of failure with k = ${k}: (1/2)<sup>${k}</sup> = ${(1/2**k).toFixed(4)}.</p>`};
 $('[data-a="many"]',el).onclick=()=>{const k=num(el,"mck");let ok=0;for(let t=0;t<1000;t++)if(once(k).x>med)ok++;out.innerHTML=`<p><b>${ok}</b> of 1000 runs succeeded (${(ok/10).toFixed(1)}%). Theory: 1 − 1/2<sup>${k}</sup> = ${((1-1/2**k)*100).toFixed(1)}%.</p>`};
 wireSteppers(el,()=>{});$('[data-a="one"]',el).click()};

/* ---------- Part 6: cuts, max-flow algorithms, bipartite matching ---------- */
const NETS={
 g2:{w:640,h:300,s:"s",t:"t",nodes:{s:{x:60,y:150},a:{x:220,y:60},c:{x:220,y:240},b:{x:420,y:60},d:{x:420,y:240},t:{x:580,y:150}},
  edges:[["s","a",8,5],["s","c",12,4],["a","b",5,5],["c","d",10,4],["b","t",9,7],["d","t",2,2],["d","b",2,2],["c","b",2,0],["d","a",2,0]]},
 notes:{w:660,h:290,s:"s",t:"t",nodes:{s:{x:50,y:145},a:{x:210,y:55},b:{x:210,y:235},c:{x:450,y:55},d:{x:450,y:235},t:{x:610,y:145}},
  edges:[["s","a",6,0],["s","b",5,0],["b","a",5,0],["a","c",9,0],["c","b",9,0],["b","d",6,0],["c","d",3,0],["c","t",2,0],["d","t",8,0]],
  ffScript:[["s","a","c","t"],["s","b","d","t"],["s","a","c","d","t"]]},
 zigzag:{w:600,h:300,s:"s",t:"t",nodes:{s:{x:60,y:150},a:{x:300,y:50},b:{x:300,y:250},t:{x:540,y:150}},
  edges:[["s","a",500,0],["s","b",500,0],["b","a",1,0],["a","t",500,0],["b","t",500,0]]},
 bip:{w:620,h:320,s:"s",t:"t",nodes:{s:{x:50,y:160},x1:{x:220,y:60,lb:"x1"},x2:{x:220,y:160},x3:{x:220,y:260},y1:{x:400,y:60},y2:{x:400,y:160},y3:{x:400,y:260},t:{x:570,y:160}},
  edges:[["s","x1",1,0],["s","x2",1,0],["s","x3",1,0],["x1","y1",1,0],["x1","y2",1,0],["x2","y1",1,0],["x3","y2",1,0],["x3","y3",1,0],["y1","t",1,0],["y2","t",1,0],["y3","t",1,0]]},
 clrs:{w:620,h:300,s:"s",t:"t",nodes:{s:{x:50,y:150},a:{x:210,y:55},b:{x:210,y:245},c:{x:410,y:55},d:{x:410,y:245},t:{x:570,y:150}},
  edges:[["s","a",16,0],["s","b",13,0],["a","b",10,0],["b","a",4,0],["a","c",12,0],["c","b",9,0],["b","d",14,0],["d","c",7,0],["c","t",20,0],["d","t",4,0]]}
};
/* residual with parts: fwd = room on u→v, back = flow on v→u that can be undone */
const RES=(net,f)=>{const m=new Map(),get=(u,v)=>{const k=u+">"+v;if(!m.has(k))m.set(k,{u,v,fwd:0,back:0});return m.get(k)};
 net.edges.forEach((e,i)=>{const [u,v,c]=e;if(c-f[i]>0)get(u,v).fwd+=c-f[i];if(f[i]>0)get(v,u).back+=f[i]});
 return [...m.values()].map(e=>({...e,r:e.fwd+e.back,undo:e.fwd===0})).filter(e=>e.r>0)};
const PUSH=(net,f,path,b)=>{const g=f.slice(),ix=(u,v)=>net.edges.findIndex(e=>e[0]===u&&e[1]===v);
 for(const p of path){let left=b;const i=ix(p.u,p.v);if(i>=0){const use=Math.min(left,net.edges[i][2]-g[i]);g[i]+=use;left-=use}if(left>0){const j=ix(p.v,p.u);g[j]-=left}}return g};
const VAL=(net,f)=>net.edges.reduce((a,e,i)=>a+(e[0]===net.s?f[i]:0)-(e[1]===net.s?f[i]:0),0);
const gViewF=(net,f,hl=new Set(),extraCls={})=>({w:net.w,h:net.h,nodes:FLOW.nodes(net,extraCls),edges:net.edges.map((e,i)=>{const on=hl.has(e[0]+">"+e[1])||hl.has(e[1]+">"+e[0]);return{u:e[0],v:e[1],lb:`${f[i]}/${e[2]}`,cls:(f[i]===e[2]?"full ":"")+(on?"on":""),lbcls:on?"on":""}})});
const rViewF=(net,res,path,extraCls={},onlyLevel=null)=>{const on=new Set((path||[]).map(p=>p.u+">"+p.v));
 return{w:net.w,h:net.h,nodes:FLOW.nodes(net,extraCls),edges:res.filter(e=>!onlyLevel||onlyLevel(e)).map(e=>({u:e.u,v:e.v,lb:e.r,cls:(e.undo?"undo ":"")+(on.has(e.u+">"+e.v)?"on":path?"dim":""),lbcls:on.has(e.u+">"+e.v)?"on":e.undo?"undo":""}))}};

/* cut explorer */
W["cutlab"]=el=>{
 const net=NETS[el.dataset.net||"g2"],f=net.edges.map(e=>e[3]);let S=new Set(["s","a"]);
 el.innerHTML=`<div class="lab-head"><span class="mono">Cut explorer · tap a vertex to move it between S and T</span><div class="toolbar" style="margin:0"><button class="chip" type="button" data-c="s,a">C₁: S = {s, a}</button><button class="chip" type="button" data-c="s,a,b,c">C₂: T = {d, t}</button></div></div><div class="lab-fig"></div><div class="counters"></div><div class="say" aria-live="polite"></div>`;
 const fig=$(".lab-fig",el),cn=$(".counters",el),say=$(".say",el);
 const draw=()=>{const ex={};S.forEach(k=>ex[k]="inS");let cap=0,fl=0;const parts=[];
  const G={w:net.w,h:net.h,nodes:FLOW.nodes(net,ex),edges:net.edges.map((e,i)=>{const fw=S.has(e[0])&&!S.has(e[1]),bk=!S.has(e[0])&&S.has(e[1]);
   if(fw){cap+=e[2];fl+=f[i];parts.push(`+${f[i]}`)}if(bk){fl-=f[i];parts.push(`−${f[i]}`)}
   return{u:e[0],v:e[1],lb:`${f[i]}/${e[2]}`,cls:fw?"cut":bk?"undo":"dim",lbcls:fw?"on":bk?"undo":""}})};
  fig.innerHTML=drawGraph(G,"cut");
  cn.innerHTML=`<div><b>${fl}</b>f(S, T)</div><div><b>${cap}</b>c(S, T)</div><div><b>${VAL(net,f)}</b>|f|</div>`;
  say.innerHTML=`<span class="mono">S = {${[...S].join(", ")}} · T = {${Object.keys(net.nodes).filter(k=>!S.has(k)).join(", ")}}</span>f(S, T) = ${parts.join(" ").replace(/^\+/,"")||"0"} = <b>${fl}</b>, the same as |f| for every cut. Its capacity c(S, T) = ${cap} counts only S → T edges, and is never below the flow.`};
 fig.addEventListener("click",e=>{const g=e.target.closest(".nd");if(!g)return;const k=g.querySelector("text").textContent;if(k===net.s||k===net.t)return;S.has(k)?S.delete(k):S.add(k);draw()});
 $$("[data-c]",el).forEach(b=>b.onclick=()=>{S=new Set(b.dataset.c.split(","));draw()});
 draw()};

/* max flow: FF, MCA (widest path), MPLA (level graphs) */
W["maxflow"]=el=>{
 const modes=(el.dataset.modes||"ff,mca,mpla").split(","),names={ff:"Ford–Fulkerson",mca:"MCA (widest path)",mpla:"MPLA (shortest path)",unlucky:"FF, unlucky choices"};
 const nets=(el.dataset.nets||el.dataset.net||"notes").split(",");let mode=el.dataset.mode||modes[0],netK=nets[0];
 el.innerHTML=`<div class="lab-head"><span class="mono">Max flow · step by step</span><div class="toolbar" style="margin:0">${modes.map(m=>`<button class="chip" type="button" data-m="${m}">${names[m]}</button>`).join("")}${nets.length>1?`<span style="width:6px"></span>`+nets.map(n=>`<button class="chip" type="button" data-n="${n}">${{notes:"Notes' G",zigzag:"500 / 1",clrs:"MPLA example",g2:"G₂",bip:"Bipartite"}[n]}</button>`).join(""):""}</div></div>
  <div class="lab-fig"></div><div class="counters"></div><div class="say" aria-live="polite"></div>`;
 const ui={fig:$(".lab-fig",el),cn:$(".counters",el),say:$(".say",el)};
 const pathStr=p=>[p[0].u,...p.map(e=>e.v)].join(", ");
 const findDFS=(net,res)=>{const adj={};res.forEach(e=>(adj[e.u]=adj[e.u]||[]).push(e));const seen=new Set([net.s]);const go=(u,acc)=>{if(u===net.t)return acc;for(const e of adj[u]||[])if(!seen.has(e.v)){seen.add(e.v);const r=go(e.v,[...acc,e]);if(r)return r}return null};return go(net.s,[])};
 const findScript=(res,seq)=>{const p=[];for(let i=1;i<seq.length;i++){const e=res.find(x=>x.u===seq[i-1]&&x.v===seq[i]);if(!e)return null;p.push(e)}return p};
 const findWidest=(net,res)=>{const best={[net.s]:Infinity},prev={},done=new Set(),ids=Object.keys(net.nodes);
  while(true){let u=null;for(const k of ids)if(!done.has(k)&&best[k]!==undefined&&(u===null||best[k]>best[u]))u=k;if(u===null)break;done.add(u);
   for(const e of res)if(e.u===u&&!done.has(e.v)){const w=Math.min(best[u],e.r);if(best[e.v]===undefined||w>best[e.v]){best[e.v]=w;prev[e.v]=e}}}
  if(best[net.t]===undefined)return null;const p=[];let x=net.t;while(x!==net.s){p.unshift(prev[x]);x=prev[x].u}return p};
 const findNarrow=(net,res)=>{let best=null;const adj={};res.forEach(e=>(adj[e.u]=adj[e.u]||[]).push(e));
  const go=(u,acc,seen)=>{if(u===net.t){const b=Math.min(...acc.map(e=>e.r));if(!best||b<best.b)best={p:acc,b};return}for(const e of adj[u]||[])if(!seen.has(e.v))go(e.v,[...acc,e],new Set([...seen,e.v]))};
  go(net.s,[],new Set([net.s]));return best&&best.p};
 const build=()=>{const net=NETS[netK];let f=net.edges.map(()=>0);const F=[];let it=0;
  F.push({g:gViewF(net,f),t:"START",s:`f = 0 on every edge and R = G. ${mode==="mpla"?"MPLA works in phases: build a level graph by BFS, then augment along shortest paths until none is left.":mode==="mca"?"MCA always augments along the path whose bottleneck is largest.":mode==="unlucky"?"Watch what happens when every path chosen is the narrowest one.":"Ford–Fulkerson augments along any path it finds."}`,c:{"|f|":0}});
  if(mode==="mpla"){let phase=0;
   while(phase<10){phase++;const res=RES(net,f),lv={[net.s]:0},Q=[net.s];while(Q.length){const u=Q.shift();for(const e of res)if(e.u===u&&!(e.v in lv)){lv[e.v]=lv[u]+1;Q.push(e.v)}}
    const ex={};Object.keys(lv).forEach(k=>ex[k]="lvl");
    const lab=Object.fromEntries(Object.entries(lv).map(([k,v])=>[k,v]));
    const isL=e=>lab[e.u]!==undefined&&lab[e.v]===lab[e.u]+1;
    if(!(net.t in lv)){F.push({g:rViewF(net,res,null,ex),lv:lab,t:`PHASE ${phase} · STOP`,s:`BFS from s in R cannot reach t, so t ∉ L and MPLA stops. <b>|f*| = ${VAL(net,f)}</b>.`,c:{"|f*|":VAL(net,f),"phases":phase-1}});break}
    F.push({g:rViewF(net,res,null,ex,isL),lv:lab,t:`PHASE ${phase} · LEVEL GRAPH`,s:`Level(u) = fewest edges from s in R. Keep only edges that go exactly one level forward. t is at level ${lab[net.t]}.`,c:{"|f|":VAL(net,f),"phase":phase}});
    while(true){const r2=RES(net,f).filter(isL),adj={};r2.forEach(e=>(adj[e.u]=adj[e.u]||[]).push(e));
     const go=(u,acc)=>{if(u===net.t)return acc;for(const e of adj[u]||[]){const r=go(e.v,[...acc,e]);if(r)return r}return null};const p=go(net.s,[]);if(!p)break;
     const b=Math.min(...p.map(e=>e.r));F.push({g:rViewF(net,RES(net,f),p,ex,isL),lv:lab,t:`PHASE ${phase} · AUGMENT`,s:`Shortest path p = ${pathStr(p)}, B-cap = ${b}.`,c:{"|f|":VAL(net,f),"B-cap(p)":b,"phase":phase}});
     f=PUSH(net,f,p,b);it++;F.push({g:gViewF(net,f,new Set(p.map(e=>e.u+">"+e.v))),t:`PHASE ${phase} · PUSH`,s:`|f| = <b>${VAL(net,f)}</b>.`,c:{"|f|":VAL(net,f),"phase":phase}})}}
   return F}
  while(it<40){const res=RES(net,f);let p;
   if(mode==="mca")p=findWidest(net,res);else if(mode==="unlucky")p=findNarrow(net,res);else p=(net.ffScript&&it<net.ffScript.length&&findScript(res,net.ffScript[it]))||findDFS(net,res);
   if(!p){const {seen}=FLOW.bfs(net,res);const ex={};seen.forEach(k=>ex[k]="inS");F.push({g:rViewF(net,res,null,ex),t:"NO AUGMENTING PATH",s:`No path from s to t is left in R, so the flow is maximum: <b>|f*| = ${VAL(net,f)}</b> after ${it} augmentation${it===1?"":"s"}.`,c:{"|f*|":VAL(net,f),"augmentations":it}});break}
   const b=Math.min(...p.map(e=>e.r));it++;
   F.push({g:rViewF(net,res,p),t:`STEP ${it} · ${mode==="mca"?"WIDEST PATH":"AUGMENTING PATH"}`,s:`p = ${pathStr(p)}, B-cap = <b>${b}</b>.${p.some(e=>e.undo)?" It uses an undo edge (dashed).":""}`,c:{"|f|":VAL(net,f),"B-cap(p)":b,"step":it}});
   f=PUSH(net,f,p,b);F.push({g:gViewF(net,f,new Set(p.map(e=>e.u+">"+e.v))),t:`STEP ${it} · PUSH`,s:`|f| = ${VAL(net,f)-b} + ${b} = <b>${VAL(net,f)}</b>.`,c:{"|f|":VAL(net,f),"step":it}});
   if(mode==="unlucky"&&it>=6){const tot=net.edges.filter(e=>e[0]===net.s).reduce((a,e)=>a+e[2],0);F.push({g:gViewF(net,f),t:"…AND SO ON",s:`Each unlucky step adds only 1. Going on like this, Ford–Fulkerson needs <b>${tot} iterations</b> to reach |f*| = ${tot}: O(m·|f*|), exponential in the input size. MCA needs 2.`,c:{"|f|":VAL(net,f),"steps so far":it}});break}}
  return F};
 const draw=x=>{let svg=drawGraph(x.g,"flow");if(x.lv){const net=NETS[netK];svg=svg.replace("</svg>",Object.entries(x.lv).map(([k,v])=>`<text class="lvtag" x="${net.nodes[k].x}" y="${net.nodes[k].y-27}">L${v}</text>`).join("")+"</svg>")}return svg};
 const go=()=>{$$("[data-m]",el).forEach(b=>b.setAttribute("aria-pressed",b.dataset.m===mode));$$("[data-n]",el).forEach(b=>b.setAttribute("aria-pressed",b.dataset.n===netK));replay(el,build(),x=>showFrame(ui,x,draw),1500)};
 $$("[data-m]",el).forEach(b=>b.onclick=()=>{mode=b.dataset.m;go()});$$("[data-n]",el).forEach(b=>b.onclick=()=>{netK=b.dataset.n;go()});
 go()};

/* bipartite matching: BIMATCH2 (Hungarian trees, BFS) */
const BIP={
 notes:{X:["a","c","e","g","i"],Y:["b","d","f","h","j"],E:"ab cb cd cf ed gf gj if",M:"ab ed gf",w:600,h:250},
 grid:{X:["a","c","f","h","i","k"],Y:["b","d","e","g","j","l"],E:"ab bc cd ae bf cg dh ef fg gh ei fj gk hl ij jk kl",M:"bc fg hl ij",grid:true,w:520,h:300}
};
W["bimatch"]=el=>{
 let key=el.dataset.g||"notes";
 el.innerHTML=`<div class="lab-head"><span class="mono">BIMATCH2 · Hungarian tree method</span><div class="toolbar" style="margin:0"><button class="chip" type="button" data-g="notes">Notes' bipartite graph</button><button class="chip" type="button" data-g="grid">3 × 4 grid</button></div></div><div class="lab-fig"></div><div class="counters"></div><div class="say" aria-live="polite"></div>`;
 const ui={fig:$(".lab-fig",el),cn:$(".counters",el),say:$(".say",el)};
 const pos=B=>{const P={};if(B.grid){"abcdefghijkl".split("").forEach((k,i)=>P[k]={x:80+(i%4)*120,y:50+Math.floor(i/4)*100})}else{B.X.forEach((k,i)=>P[k]={x:80+i*110,y:55});B.Y.forEach((k,i)=>P[k]={x:80+i*110,y:200})}return P};
 const ekey=(u,v)=>[u,v].sort().join("");
 const build=()=>{const B=BIP[key],P=pos(B),E=B.E.split(" ").map(s=>[s[0],s[1]]),adj={};E.forEach(([u,v])=>{(adj[u]=adj[u]||[]).push(v);(adj[v]=adj[v]||[]).push(u)});
  let M=new Set(B.M.split(" ").map(s=>ekey(s[0],s[1])));const removed=new Set(),F=[];
  const mate=v=>{for(const k of M)if(k.includes(v))return k[0]===v?k[1]:k[0];return null};
  const snap=(o)=>({M:new Set(M),removed:new Set(removed),...o});
  F.push(snap({t:"START",s:`Start from the matching M = {${[...M].map(k=>k[0]+"–"+k[1]).join(", ")}}, |M| = ${M.size}. X (outer side) = {${B.X.join(", ")}}, Y = {${B.Y.join(", ")}}.`}));
  let guard=0;
  while(guard++<12){const freeX=B.X.filter(x=>!mate(x)&&!removed.has(x)),freeY=B.Y.filter(y=>!mate(y)&&!removed.has(y));
   if(!freeX.length||!freeY.length){F.push(snap({t:"DONE",s:`${freeX.length?"No free y-vertex is left":"No free x-vertex is left outside the removed trees"}, so no augmenting path exists. M is maximum: <b>|M| = ${M.size}</b>.`}));break}
   const r=freeX[0],parent={[r]:null},outer=[r],inner=new Set(),tree=new Set([r]);let found=null;
   for(let qi=0;qi<outer.length&&!found;qi++){const x=outer[qi];for(const y of adj[x]||[]){if(removed.has(y)||tree.has(y))continue;tree.add(y);inner.add(y);parent[y]=x;const z=mate(y);if(!z){found=y;break}if(!tree.has(z)){tree.add(z);parent[z]=y;outer.push(z)}}}
   const tEdges=new Set(Object.entries(parent).filter(([k,v])=>v).map(([k,v])=>ekey(k,v)));
   F.push(snap({tree,tEdges,root:r,inner,t:`GROW TREE FROM r = ${r}`,s:`BFS from the free vertex ${r}: inner vertices (Y) ${[...inner].join(", ")||"none"}; each inner vertex is followed by its matched partner (outer).${found?` ${found} is <b>free</b>, so the tree path from ${r} to ${found} is an augmenting path.`:" No free y is reached: the tree is blocked and all its leaves are matched."}`}));
   if(found){const path=[];let x=found;while(x){path.unshift(x);x=parent[x]}const pe=new Set();for(let i=1;i<path.length;i++)pe.add(ekey(path[i-1],path[i]));
    F.push(snap({pe,t:"AUGMENTING PATH",s:`p = ${path.join(", ")}, |p| = ${path.length-1} (odd), with ${Math.floor((path.length-1)/2)} matched edge${Math.floor((path.length-1)/2)===1?"":"s"}.`}));
    pe.forEach(k=>M.has(k)?M.delete(k):M.add(k));
    F.push(snap({pe,t:"M ← M ⊕ p",s:`Matched edges of p leave M, unmatched ones join: <b>|M| = ${M.size}</b>.`}))}
   else{tree.forEach(v=>removed.add(v));F.push(snap({t:"HUNGARIAN TREE",s:`The tree rooted at ${r} is a Hungarian tree: no augmenting path starts at ${r}, and none can pass through it. Remove it: G ← G − T.`}))}}
  return{F,P,E}};
 let data;
 const draw=x=>{const B=BIP[key];const G={w:B.w,h:B.h,nodes:{},edges:[]};
  Object.entries(data.P).forEach(([k,p])=>G.nodes[k]={x:p.x,y:p.y,cls:(x.removed.has(k)?"gone ":"")+(x.tree&&x.tree.has(k)?(x.inner&&x.inner.has(k)?"inner":"outer"):"")+(B.X.includes(k)?" sx":" sy")});
  G.edges=data.E.map(([u,v])=>{const k=ekey(u,v);return{u,v,cls:"und "+(x.pe&&x.pe.has(k)?"on ":"")+(x.M.has(k)?"full ":"")+(x.tEdges&&x.tEdges.has(k)?"tr ":"")+((x.removed.has(u)||x.removed.has(v))?"dim":"")}});
  return drawGraph(G,"bipartite graph")};
 const go=()=>{$$("[data-g]",el).forEach(b=>b.setAttribute("aria-pressed",b.dataset.g===key));data=build();
  replay(el,data.F.map(f=>({...f,c:{"|M|":f.M.size}})),x=>showFrame(ui,x,draw),1600)};
 $$("[data-g]",el).forEach(b=>b.onclick=()=>{key=b.dataset.g;go()});go()};

$$("[data-widget]").forEach(el=>{const f=W[el.dataset.widget];if(f){try{f(el)}catch(e){console.error(e);el.innerHTML='<div class="lab-pad">This tool could not load.</div>'}}});
}

/* ---------- topics button morph + progress tracking (saved on this device) ---------- */
(function(){
 var P="ag",K=P+"-done",D=document,R=D.documentElement;
 var q=function(s,r){return(r||D).querySelector(s)},qa=function(s,r){return[].slice.call((r||D).querySelectorAll(s))};
 /* the topics button: swap the single path for three lines that can move */
 var mb=q("#menuBtn");
 if(mb){var sv=q("svg",mb);if(sv&&!sv.classList.contains("mb")){sv.classList.add("mb");sv.innerHTML='<path class="l1" d="M4 7h16"/><path class="l2" d="M4 12h16"/><path class="l3" d="M4 17h10"/>'}
  requestAnimationFrame(function(){requestAnimationFrame(function(){R.classList.add("mb-ready")})})}
 /* progress */
 var get=function(){try{var a=JSON.parse(localStorage.getItem(K)||"[]");return Array.isArray(a)?a:[]}catch(e){return[]}};
 var put=function(a){try{localStorage.setItem(K,JSON.stringify(a))}catch(e){}};
 var file=function(h){return(h||"").split("#")[0].split("?")[0].split("/").pop()};
 var all=[];qa(".side .part a[href]").forEach(function(a){var f=file(a.getAttribute("href"));if(f&&all.indexOf(f)<0)all.push(f)});
 if(!all.length)return;
 var here=file(location.pathname)||"index.html",isTopic=all.indexOf(here)>=0&&!!q(".pager");
 var side=q("#side"),links=q(".side-links",side),box=null;
 if(side){box=D.createElement("div");box.className="prog-box";
  box.innerHTML='<div class="prog-top"><span class="mono">Your progress</span><b class="prog-n"></b></div><div class="prog-bar" role="progressbar" aria-label="Topics studied" aria-valuemin="0"><i></i></div><div class="prog-foot"><span>Saved on this device</span><button type="button" class="prog-reset">Reset</button></div>';
  if(links&&links.nextSibling)side.insertBefore(box,links.nextSibling);else side.insertBefore(box,side.firstChild);
  var rs=q(".prog-reset",box),t=0;
  rs.onclick=function(){if(rs.classList.contains("sure")){clearTimeout(t);put([]);rs.classList.remove("sure");rs.textContent="Reset";paint()}else{rs.classList.add("sure");rs.textContent="Tap again to clear";t=setTimeout(function(){rs.classList.remove("sure");rs.textContent="Reset"},3000)}}}
 var btn=null,pill=null;
 if(isTopic){var row=D.createElement("div");row.className="done-row no-print";
  row.innerHTML='<button type="button" class="chip done-btn" aria-pressed="false"><svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="12" r="9"/><path class="ck" d="M7.5 12.5l3 3 6-6.5"/></svg><span></span></button><span class="mono" style="color:var(--mid)">Ticks this topic in the sidebar. Saved on this device only.</span>';
  var pg=q(".pager");pg.parentNode.insertBefore(row,pg);btn=q(".done-btn",row);
  var meta=q(".hero .meta");if(meta){pill=D.createElement("button");pill.type="button";pill.className="mono done-pill";meta.appendChild(pill)}
  var tog=function(){var d=get(),i=d.indexOf(here);if(i<0)d.push(here);else d.splice(i,1);put(d);paint()};
  btn.onclick=tog;if(pill)pill.onclick=tog}
 function paint(){var d=get(),n=0;all.forEach(function(f){if(d.indexOf(f)>=0)n++});
  qa(".side .part a[href], .pcard li a[href]").forEach(function(a){a.classList.toggle("is-done",d.indexOf(file(a.getAttribute("href")))>=0)});
  if(box){q(".prog-n",box).textContent=n+" / "+all.length;var b=q(".prog-bar",box);b.setAttribute("aria-valuemax",all.length);b.setAttribute("aria-valuenow",n);q("i",b).style.width=(100*n/all.length)+"%"}
  if(btn){var on=d.indexOf(here)>=0;btn.setAttribute("aria-pressed",on);q("span",btn).textContent=on?"Studied":"Mark this topic as studied";
   if(pill){pill.setAttribute("aria-pressed",on);pill.textContent=on?"✓ studied":"mark as studied"}}}
 paint();
 addEventListener("storage",function(e){if(e.key===K)paint()});
})();

/* ---------- resizable panels + edge docks (desktop with a mouse) ---------- */
(function(){
 var P="ag",D=document,R=D.documentElement,W=window;
 var q=function(s,r){return(r||D).querySelector(s)};
 var side=q("#side"),toc=q("#toc"),shell=q(".shell");
 if(!shell||!side)return;
 var deskq=W.matchMedia("(min-width:1080px)"),mouseq=W.matchMedia("(hover:hover) and (pointer:fine)");
 var fine={get matches(){return deskq.matches&&mouseq.matches}};
 var get=function(k){try{return localStorage.getItem(P+"-"+k)}catch(e){return null}},
     set=function(k,v){try{if(v==null)localStorage.removeItem(P+"-"+k);else localStorage.setItem(P+"-"+k,v)}catch(e){}};
 var vis=function(el){if(!el)return false;var cs=getComputedStyle(el);if(cs.display==="none"||cs.visibility==="hidden")return false;var r=el.getBoundingClientRect();return r.width>40};
 var sideShown=function(){return vis(side)&&!R.classList.contains("side-hidden")};
 /* ----- drag handles ----- */
 function handle(kind){var h=D.createElement("div");h.className="rs-h";h.setAttribute("role","separator");h.setAttribute("aria-orientation","vertical");
  h.title="Drag to resize. Double-click to reset.";D.body.appendChild(h);
  var lo=kind==="side"?200:170,hi=kind==="side"?460:380,prop=kind==="side"?"--side-w":"--toc-w";
  h.addEventListener("pointerdown",function(e){e.preventDefault();h.setPointerCapture(e.pointerId);h.classList.add("on");R.classList.add("rs-drag");
   var mv=function(ev){var b=shell.getBoundingClientRect(),w=kind==="side"?ev.clientX-b.left:b.right-ev.clientX;w=Math.round(Math.max(lo,Math.min(hi,w)));R.style.setProperty(prop,w+"px");place()};
   var up=function(){h.removeEventListener("pointermove",mv);h.removeEventListener("pointerup",up);h.removeEventListener("pointercancel",up);h.classList.remove("on");R.classList.remove("rs-drag");
    var v=parseInt(getComputedStyle(R).getPropertyValue(prop));if(v)set(kind==="side"?"sidew":"tocw",v);place()};
   h.addEventListener("pointermove",mv);h.addEventListener("pointerup",up);h.addEventListener("pointercancel",up)});
  h.addEventListener("dblclick",function(){R.style.removeProperty(prop);set(kind==="side"?"sidew":"tocw",null);setTimeout(place,40)});
  return h}
 var hs=handle("side"),ht=toc?handle("toc"):null;
 function place(){
  var ok=fine.matches;
  if(ok&&sideShown()){var r=side.getBoundingClientRect();hs.style.left=r.right+"px";hs.classList.add("show")}else hs.classList.remove("show");
  if(ht){if(ok&&vis(toc)){var t=toc.getBoundingClientRect();ht.style.left=t.left+"px";ht.classList.add("show")}else ht.classList.remove("show")}
 }
 /* ----- docks ----- */
 function dock(kind){var d=D.createElement("nav");d.className="dock "+(kind==="side"?"l":"r");d.setAttribute("aria-label",kind==="side"?"Topics":"On this page");D.body.appendChild(d);return d}
 var dl=dock("side"),dr=toc?dock("toc"):null;
 function fill(d,kind){
  if(kind==="side"){d.innerHTML='<div class="dock-h"><b>Topics</b><span>rest at the left edge</span></div>'+side.innerHTML;
   d.style.setProperty("--dw",(parseInt(getComputedStyle(R).getPropertyValue("--side-w"))||300)+"px");
   var cur=q("[aria-current]",d);if(cur)setTimeout(function(){cur.scrollIntoView({block:"center"})},30)}
  else{d.innerHTML=toc.innerHTML;
   d.style.setProperty("--dw",(parseInt(getComputedStyle(R).getPropertyValue("--toc-w"))||260)+40+"px")}
  [].forEach.call(d.querySelectorAll("[id]"),function(n){n.removeAttribute("id")})}
 var hl=D.createElement("div");hl.className="edge-hint l";D.body.appendChild(hl);
 var hr=D.createElement("div");hr.className="edge-hint r";D.body.appendChild(hr);
 var timer=0,armed=null,open=null,leaveT=0;
 function canL(){return mouseq.matches&&!sideShown()&&!side.classList.contains("open")}
 function canR(){return mouseq.matches&&dr&&!vis(toc)}
 function show(kind){var d=kind==="side"?dl:dr;fill(d,kind);d.classList.add("open");open=kind;hl.classList.remove("go");hr.classList.remove("go")}
 function hide(){if(dl)dl.classList.remove("open");if(dr)dr.classList.remove("open");open=null;unmag()}
 /* dock magnifier: links swell as the pointer runs along them (like the blade nav) */
 var magL=[];function unmag(){magL.forEach(function(a){a.style.transform="";a.classList.remove("near")});magL=[]}
 function mag(d,y){magL=[].slice.call(d.querySelectorAll("a"));var best=null,bd=1e9;magL.forEach(function(a){var r=a.getBoundingClientRect(),c=r.top+r.height/2,dd=Math.abs(c-y),g=Math.exp(-Math.pow(dd/46,2));a.style.transform="scale("+(1+0.16*g).toFixed(3)+")";if(dd<bd){bd=dd;best=a}});magL.forEach(function(a){a.classList.toggle("near",a===best&&bd<22)})}
 function disarm(){clearTimeout(timer);armed=null;hl.classList.remove("go");hr.classList.remove("go")}
 D.addEventListener("mousemove",function(e){
  if(R.classList.contains("rs-drag"))return;
  var x=e.clientX,w=W.innerWidth,y=e.clientY,inBand=y>70;
  var edge=inBand&&x<=6&&canL()?"side":(inBand&&x>=w-7&&canR()?"toc":null);
  if(open){var d=open==="side"?dl:dr,r=d.getBoundingClientRect();
   var inside=x>=r.left-24&&x<=r.right+24&&y>=r.top-24&&y<=r.bottom+24;
   if(inside||edge===open){clearTimeout(leaveT);leaveT=0;if(!W.matchMedia("(prefers-reduced-motion:reduce)").matches)mag(d,y)}else if(!leaveT)leaveT=setTimeout(function(){hide();leaveT=0},380);
   return}
  if(edge){if(armed!==edge){disarm();armed=edge;(edge==="side"?hl:hr).classList.add("go");timer=setTimeout(function(){show(edge)},450)}}
  else if(armed)disarm()});
 D.addEventListener("mouseleave",disarm);
 D.addEventListener("keydown",function(e){if(e.key==="Escape"&&open)hide()});
 D.addEventListener("click",function(e){if(open&&e.target.closest&&e.target.closest(".dock a"))setTimeout(hide,60)});
 /* ----- keep handles in place ----- */
 var raf=0,later=function(){cancelAnimationFrame(raf);raf=requestAnimationFrame(place)};
 W.addEventListener("resize",later);W.addEventListener("scroll",later,{passive:true});
 shell.addEventListener("transitionend",later);
 new MutationObserver(function(){later();setTimeout(place,460);if(sideShown()&&open==="side")hide()}).observe(R,{attributes:true,attributeFilter:["class"]});
 [deskq,mouseq].forEach(function(m){if(m.addEventListener)m.addEventListener("change",later)});
 place();setTimeout(place,500);
})();
