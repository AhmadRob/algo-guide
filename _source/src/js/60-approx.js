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
