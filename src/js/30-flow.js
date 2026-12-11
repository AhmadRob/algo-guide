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
