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
