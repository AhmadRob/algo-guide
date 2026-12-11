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
