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
