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

/* ---------- resizable panels + edge docks (desktop with a mouse) ---------- */
(function(){
 var P="ag",D=document,R=D.documentElement,W=window;
 var q=function(s,r){return(r||D).querySelector(s)};
 var side=q("#side"),toc=q("#toc"),shell=q(".shell");
 if(!shell||!side)return;
 var deskq=W.matchMedia("(min-width:1080px)"),mouseq=W.matchMedia("(hover:hover) and (pointer:fine)");
 var fine={get matches(){return deskq.matches&&mouseq.matches}};
 var get=function(k){try{return localStorage.getItem(P+"-"+k)}catch(e){return null}},
     set=function(k,v){try{if(v==null)localStorage.removeItem(P+"-"+k);else localStorage.setItem(P+"-"+k,v)}catch(e){}};
 var vis=function(el){if(!el)return false;var cs=getComputedStyle(el);if(cs.display==="none"||cs.visibility==="hidden")return false;var r=el.getBoundingClientRect();return r.width>40};
 var sideShown=function(){return vis(side)&&!R.classList.contains("side-hidden")};
 /* ----- drag handles ----- */
 function handle(kind){var h=D.createElement("div");h.className="rs-h";h.setAttribute("role","separator");h.setAttribute("aria-orientation","vertical");
  h.title="Drag to resize. Double-click to reset.";D.body.appendChild(h);
  var lo=kind==="side"?200:170,hi=kind==="side"?460:380,prop=kind==="side"?"--side-w":"--toc-w";
  h.addEventListener("pointerdown",function(e){e.preventDefault();h.setPointerCapture(e.pointerId);h.classList.add("on");R.classList.add("rs-drag");
   var mv=function(ev){var b=shell.getBoundingClientRect(),w=kind==="side"?ev.clientX-b.left:b.right-ev.clientX;w=Math.round(Math.max(lo,Math.min(hi,w)));R.style.setProperty(prop,w+"px");place()};
   var up=function(){h.removeEventListener("pointermove",mv);h.removeEventListener("pointerup",up);h.removeEventListener("pointercancel",up);h.classList.remove("on");R.classList.remove("rs-drag");
    var v=parseInt(getComputedStyle(R).getPropertyValue(prop));if(v)set(kind==="side"?"sidew":"tocw",v);place()};
   h.addEventListener("pointermove",mv);h.addEventListener("pointerup",up);h.addEventListener("pointercancel",up)});
  h.addEventListener("dblclick",function(){R.style.removeProperty(prop);set(kind==="side"?"sidew":"tocw",null);setTimeout(place,40)});
  return h}
 var hs=handle("side"),ht=toc?handle("toc"):null;
 function place(){
  var ok=fine.matches;
  if(ok&&sideShown()){var r=side.getBoundingClientRect();hs.style.left=r.right+"px";hs.classList.add("show")}else hs.classList.remove("show");
  if(ht){if(ok&&vis(toc)){var t=toc.getBoundingClientRect();ht.style.left=t.left+"px";ht.classList.add("show")}else ht.classList.remove("show")}
 }
 /* ----- docks ----- */
 function dock(kind){var d=D.createElement("nav");d.className="dock "+(kind==="side"?"l":"r");d.setAttribute("aria-label",kind==="side"?"Topics":"On this page");D.body.appendChild(d);return d}
 var dl=dock("side"),dr=toc?dock("toc"):null;
 function fill(d,kind){
  if(kind==="side"){d.innerHTML='<div class="dock-h"><b>Topics</b><span>rest at the left edge</span></div>'+side.innerHTML;
   d.style.setProperty("--dw",(parseInt(getComputedStyle(R).getPropertyValue("--side-w"))||300)+"px");
   var cur=q("[aria-current]",d);if(cur)setTimeout(function(){cur.scrollIntoView({block:"center"})},30)}
  else{d.innerHTML=toc.innerHTML;
   d.style.setProperty("--dw",(parseInt(getComputedStyle(R).getPropertyValue("--toc-w"))||260)+40+"px")}
  [].forEach.call(d.querySelectorAll("[id]"),function(n){n.removeAttribute("id")})}
 var hl=D.createElement("div");hl.className="edge-hint l";D.body.appendChild(hl);
 var hr=D.createElement("div");hr.className="edge-hint r";D.body.appendChild(hr);
 var timer=0,armed=null,open=null,leaveT=0;
 function canL(){return mouseq.matches&&!sideShown()&&!side.classList.contains("open")}
 function canR(){return mouseq.matches&&dr&&!vis(toc)}
 function show(kind){var d=kind==="side"?dl:dr;fill(d,kind);d.classList.add("open");open=kind;hl.classList.remove("go");hr.classList.remove("go")}
 function hide(){if(dl)dl.classList.remove("open");if(dr)dr.classList.remove("open");open=null;unmag()}
 /* dock magnifier: links swell as the pointer runs along them (like the blade nav) */
 var magL=[];function unmag(){magL.forEach(function(a){a.style.transform="";a.classList.remove("near")});magL=[]}
 function mag(d,y){magL=[].slice.call(d.querySelectorAll("a"));var best=null,bd=1e9;magL.forEach(function(a){var r=a.getBoundingClientRect(),c=r.top+r.height/2,dd=Math.abs(c-y),g=Math.exp(-Math.pow(dd/46,2));a.style.transform="scale("+(1+0.16*g).toFixed(3)+")";if(dd<bd){bd=dd;best=a}});magL.forEach(function(a){a.classList.toggle("near",a===best&&bd<22)})}
 function disarm(){clearTimeout(timer);armed=null;hl.classList.remove("go");hr.classList.remove("go")}
 D.addEventListener("mousemove",function(e){
  if(R.classList.contains("rs-drag"))return;
  var x=e.clientX,w=W.innerWidth,y=e.clientY,inBand=y>70;
  var edge=inBand&&x<=6&&canL()?"side":(inBand&&x>=w-7&&canR()?"toc":null);
  if(open){var d=open==="side"?dl:dr,r=d.getBoundingClientRect();
   var inside=x>=r.left-24&&x<=r.right+24&&y>=r.top-24&&y<=r.bottom+24;
   if(inside||edge===open){clearTimeout(leaveT);leaveT=0;if(!W.matchMedia("(prefers-reduced-motion:reduce)").matches)mag(d,y)}else if(!leaveT)leaveT=setTimeout(function(){hide();leaveT=0},380);
   return}
  if(edge){if(armed!==edge){disarm();armed=edge;(edge==="side"?hl:hr).classList.add("go");timer=setTimeout(function(){show(edge)},450)}}
  else if(armed)disarm()});
 D.addEventListener("mouseleave",disarm);
 D.addEventListener("keydown",function(e){if(e.key==="Escape"&&open)hide()});
 D.addEventListener("click",function(e){if(open&&e.target.closest&&e.target.closest(".dock a"))setTimeout(hide,60)});
 /* ----- keep handles in place ----- */
 var raf=0,later=function(){cancelAnimationFrame(raf);raf=requestAnimationFrame(place)};
 W.addEventListener("resize",later);W.addEventListener("scroll",later,{passive:true});
 shell.addEventListener("transitionend",later);
 new MutationObserver(function(){later();setTimeout(place,460);if(sideShown()&&open==="side")hide()}).observe(R,{attributes:true,attributeFilter:["class"]});
 [deskq,mouseq].forEach(function(m){if(m.addEventListener)m.addEventListener("change",later)});
 place();setTimeout(place,500);
})();
