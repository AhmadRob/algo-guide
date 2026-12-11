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
