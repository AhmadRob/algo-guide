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
