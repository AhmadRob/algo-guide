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
