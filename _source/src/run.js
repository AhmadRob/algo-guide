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
