/* ---------- home: the array that keeps sorting itself (insertion sort) ---------- */
{const box=$(".instrument[data-sort]");if(box){
 const bars=$$(".bars rect",box),ptr=$(".ptr",box),X0=+box.dataset.x0,CW=+box.dataset.cw;
 let ord=bars.map((b,i)=>i);const val=bars.map(b=>+b.dataset.v);
 const place=()=>ord.forEach((b,pos)=>bars[b].style.transform=`translateX(${X0+pos*CW}px)`);
 const mark=(pos,c)=>{bars.forEach(b=>b.classList.remove("cmp"));if(pos>=0)bars[ord[pos]].classList.add(c);ptr.style.transform=`translateX(${X0+Math.max(0,pos)*CW}px)`};
 place();
 if(!reduce){
  const steps=[];const run=()=>{steps.length=0;const a=ord.slice();
   for(let i=1;i<a.length;i++){let j=i;steps.push(["cmp",j]);while(j>0&&val[a[j-1]]>val[a[j]]){[a[j-1],a[j]]=[a[j],a[j-1]];steps.push(["swap",j]);j--;steps.push(["cmp",j])}}
   steps.push(["done"])};
  const shuffle=()=>{for(let x=ord.length-1;x>0;x--){const y=Math.floor(Math.random()*(x+1));[ord[x],ord[y]]=[ord[y],ord[x]]}bars.forEach(b=>b.classList.remove("done"));place();run()};
  let k=0,wait=0;run();
  setInterval(()=>{if(document.hidden)return;if(wait>0){wait--;return}const s=steps[k++];
   if(!s){k=0;shuffle();return}
   if(s[0]==="cmp")mark(s[1],"cmp");
   if(s[0]==="swap"){const j=s[1];[ord[j-1],ord[j]]=[ord[j],ord[j-1]];place();mark(j-1,"cmp")}
   if(s[0]==="done"){mark(-1);bars.forEach(b=>b.classList.add("done"));wait=6}},420);
 }else{ord.sort((a,b)=>val[a]-val[b]);place();mark(-1)}
}}
