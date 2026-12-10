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
