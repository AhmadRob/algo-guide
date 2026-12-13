{
/* ---------- sorting and searching visualizers (ported from the original ICS 553 site) ---------- */

/* ---------- helpers ---------- */
const rnd=(lo,hi)=>lo+Math.floor(Math.random()*(hi-lo+1));
const randArr=(n,lo,hi)=>{const s=new Set();while(s.size<n)s.add(rnd(lo,hi));return [...s];};
const asc=a=>a.slice().sort((x,y)=>x-y);
const desc=a=>a.slice().sort((x,y)=>y-x);
const range=(a,b)=>{const r=[];for(let i=a;i<=b;i++)r.push(i);return r;};
function P(...args){const p={};for(let i=0;i<args.length;i+=2){const ix=args[i],lb=args[i+1];if(ix==null||ix<0)continue;p[ix]=p[ix]?p[ix]+','+lb:lb;}return p;}
/* Like P, but keeps pointers that have moved off either end of the array, so a
   crossed low/high pair stays visible instead of silently disappearing. */
function PE(n,...args){
  const ptr={},edge={};
  for(let i=0;i<args.length;i+=2){
    const ix=args[i],lb=args[i+1];if(ix==null)continue;
    const side=ix<0?'left':ix>=n?'right':null;
    if(side)edge[side]=edge[side]?edge[side]+','+lb:lb;
    else ptr[ix]=ptr[ix]?ptr[ix]+','+lb:lb;
  }
  return {ptr,edge};
}
const allMark=(n,c)=>{const m={};for(let i=0;i<n;i++)m[i]=c;return m;};

/* ---------- frame generators (each returns an array of frames) ---------- */
function genLinear({arr:a,x}){
  const n=a.length,F=[];let cmp=0;
  const push=o=>F.push({arr:a.slice(),marks:{},ptr:{},vars:{},line:[],note:'',...o,stats:{comparisons:cmp}});
  push({line:[1],ptr:P(0,'j'),vars:{x,j:1,n},note:`j ← 1. Looking for x = ${x}.`});
  let j=0,matched=false;
  while(true){
    if(j<n-1){
      cmp++;matched=a[j]===x;
      push({line:[2],ptr:P(j,'j'),marks:{[j]:matched?'found':'cmp'},vars:{x,j:j+1,n},
        note:`j < n holds and x ${matched?'=':'≠'} A[${j+1}] = ${a[j]}. ${matched?'x found, the loop stops.':'Keep going.'}`});
      if(matched)break;
      j++;
      push({line:[3],ptr:P(j,'j'),vars:{x,j:j+1,n},note:`j ← j + 1 = ${j+1}`});
    }else{
      push({line:[2],ptr:P(j,'j'),vars:{x,j:j+1,n},note:`j = n, so the loop condition fails. The last element still needs a check in line 5.`});
      break;
    }
  }
  if(!matched)cmp++;
  const hit=a[j]===x;
  push({line:[5],ptr:P(j,'j'),marks:hit?{[j]:'found'}:allMark(n,'dim'),vars:{x,j:j+1,n},
    note:hit?`x = A[${j+1}], so return ${j+1}.`:`x ≠ A[${j+1}] and nothing is left. Return 0 (not found).`});
  return F;
}

function genBinary({arr:a,x}){
  const n=a.length,F=[];let low=0,high=n-1,j=-1,cmp=0;const visited=[];
  const dim=()=>{const m={};for(let i=0;i<n;i++)if(i<low||i>high)m[i]='dim';return m;};
  const push=o=>F.push({arr:a.slice(),marks:{},ptr:{},vars:{},line:[],note:'',visited:visited.slice(),cur:null,...o,stats:{comparisons:cmp}});
  const V=()=>({x,low:low+1,high:high+1,j:j+1});
  const PB=(...a)=>PE(n,...a);
  push({line:[1],...PB(low,'low',high,'high'),vars:V(),note:`low ← 1, high ← n = ${n}, j ← 0. Searching for x = ${x}.`});
  while(low<=high&&j===-1){
    const mid=(low+high)>>1;visited.push(mid);
    push({line:[2,3],marks:{...dim(),[mid]:'cmp'},...PB(low,'low',mid,'mid',high,'high'),cur:mid,vars:{...V(),mid:mid+1},
      note:`mid ← ⌊(${low+1} + ${high+1}) / 2⌋ = ${mid+1}. A[${mid+1}] = ${a[mid]}.`});
    cmp++;
    if(a[mid]===x){
      j=mid;
      push({line:[4],marks:{...dim(),[mid]:'found'},ptr:P(mid,'mid'),cur:mid,vars:{...V(),mid:mid+1},note:`x = A[${mid+1}], so j ← ${mid+1}. Found.`});
    }else if(x<a[mid]){
      high=mid-1;
      push({line:[5],marks:{...dim(),[mid]:'cmp'},...PB(low,'low',high,'high'),cur:mid,vars:V(),
        note:`x = ${x} < A[${mid+1}] = ${a[mid]}. Discard the right half: high ← mid − 1 = ${high+1}.`});
    }else{
      low=mid+1;
      push({line:[6],marks:{...dim(),[mid]:'cmp'},...PB(low,'low',high,'high'),cur:mid,vars:V(),
        note:`x = ${x} > A[${mid+1}] = ${a[mid]}. Discard the left half: low ← mid + 1 = ${low+1}.`});
    }
  }
  const ok=j!==-1;
  push({line:[7,8],marks:ok?{[j]:'found'}:allMark(n,'dim'),cur:ok?j:null,vars:V(),
    ...(ok?PB(j,'j'):PB(high,'high',low,'low')),
    note:ok?`Loop ends. return j = ${j+1}.`:`low = ${low+1} and high = ${high+1}, so low > high: the range is empty and x is not in A. return 0.`});
  return F;
}

function genMerge({arr:a,q}){
  const n=a.length,F=[];let s=0,t=q,k=0,cmp=0,asg=0;const B=Array(n).fill(null);
  const base=()=>{const m={};for(let i=0;i<n;i++){m[i]=i<q?(i<s?'dim':'runL'):(i<t?'dim':'runR');}return m;};
  const pst=()=>P(s<q?s:-1,'s',t<n?t:-1,'t');
  const push=o=>F.push({arr:a.slice(),aux:B.slice(),marks:base(),ptr:{},auxMarks:{},auxPtr:{},vars:{},line:[],note:'',...o,stats:{comparisons:cmp,assignments:asg}});
  push({line:[1,2],ptr:pst(),auxPtr:P(k,'k'),vars:{p:1,q,r:n},note:`Two sorted runs: A[1..${q}] and A[${q+1}..${n}]. s ← p, t ← q + 1, k ← p. B is the auxiliary array.`});
  while(s<q&&t<n){
    cmp++;
    const left=a[s]<=a[t];
    push({line:[3,4],marks:{...base(),[s]:'cmp',[t]:'cmp'},ptr:pst(),auxPtr:P(k,'k'),vars:{s:s+1,t:t+1,k:k+1},
      note:`Compare A[s] = ${a[s]} with A[t] = ${a[t]}: ${left?'A[s] ≤ A[t]':'A[s] > A[t]'}, so the smaller one, ${left?a[s]:a[t]}, goes next.`});
    let took,ln;
    if(left){B[k]=a[s];took=a[s];s++;ln=[5,6,11];}else{B[k]=a[t];took=a[t];t++;ln=[8,9,11];}
    asg++;k++;
    push({line:ln,ptr:pst(),auxMarks:{[k-1]:'swap'},auxPtr:P(k,'k'),vars:{s:s+1,t:t+1,k:k+1},note:`B[${k}] ← ${took}. Advance ${left?'s':'t'} and k.`});
  }
  while(t<n){
    B[k]=a[t];asg++;k++;t++;
    push({line:[13],ptr:pst(),auxMarks:{[k-1]:'swap'},auxPtr:P(k,'k'),vars:{s:s+1,t:t+1,k:k+1},note:`The left run is used up (s = q + 1), so copy the rest of the right run into B.`});
  }
  while(s<q){
    B[k]=a[s];asg++;k++;s++;
    push({line:[14],ptr:pst(),auxMarks:{[k-1]:'swap'},auxPtr:P(k,'k'),vars:{s:s+1,t:t+1,k:k+1},note:`The right run is used up, so copy the rest of the left run into B.`});
  }
  asg+=n;
  push({line:[16],arr:B.slice(),marks:allMark(n,'sorted'),note:`A[p..r] ← B[p..r] costs n more assignments. Total assignments = 2n = ${2*n}. Comparisons = ${cmp}, which is between min(n₁, n₂) = ${Math.min(q,n-q)} and n − 1 = ${n-1}.`});
  return F;
}

function mergeSim(a,p,q,r){
  let s=p,t=q+1,c=0;const B=[];
  while(s<=q&&t<=r){c++;if(a[s]<=a[t])B.push(a[s++]);else B.push(a[t++]);}
  while(s<=q)B.push(a[s++]);
  while(t<=r)B.push(a[t++]);
  for(let k=0;k<B.length;k++)a[p+k]=B[k];
  return c;
}
function genBottomUp({arr}){
  const a=arr.slice(),n=a.length,F=[];let cmp=0,asg=0;
  const push=o=>F.push({arr:a.slice(),marks:{},ptr:{},vars:{},line:[],note:'',...o,stats:{comparisons:cmp,assignments:asg}});
  push({line:[1],vars:{t:1,n},note:`t ← 1. Every single element is already a sorted run of size 1.`});
  let t=1;
  while(t<n){
    const s=t;t=2*s;let i=0;const done=[];
    const dm=()=>{const m={};done.forEach(([p,r])=>{for(let x=p;x<=r;x++)m[x]='sorted';});return m;};
    const shade={};for(let x=0;x<n;x++)shade[x]=Math.floor(x/s)%2===0?'runL':'runR';
    push({line:[2,3],vars:{s,t,n},marks:shade,note:`New pass: s = ${s}, t = ${t}. Merge neighboring runs of size ${s} into runs of size ${t}.`});
    const doMerge=(p,q,r,ln)=>{
      const m1=dm();for(let x=p-1;x<=q-1;x++)m1[x]='runL';for(let x=q;x<=r-1;x++)m1[x]='runR';
      push({line:ln,vars:{s,t,p,q,r},marks:m1,note:`merge(A, ${p}, ${q}, ${r}): merge A[${p}..${q}] with A[${q+1}..${r}].`});
      cmp+=mergeSim(a,p-1,q-1,r-1);asg+=2*(r-p+1);done.push([p-1,r-1]);
      push({line:ln,vars:{s,t,p,q,r},marks:dm(),note:`A[${p}..${r}] is now one sorted run of ${r-p+1} elements.`});
    };
    while(i+t<=n){doMerge(i+1,i+s,i+t,[4,5,6]);i+=t;}
    if(i+s<n)doMerge(i+1,i+s,n,[8]);
  }
  push({line:[9],marks:allMark(n,'sorted'),vars:{t,n},note:`t = ${t} ≥ n, so a single run remains: the array is sorted. Comparisons ${cmp}, assignments ${asg}.`});
  return F;
}

function genSelection({arr}){
  const a=arr.slice(),n=a.length,F=[];let cmp=0,sw=0;
  const push=o=>F.push({arr:a.slice(),marks:{},ptr:{},vars:{},line:[],note:'',...o,stats:{comparisons:cmp,interchanges:sw}});
  push({line:[1],note:`Start. Each round finds the smallest unsorted element and puts it at the front of the unsorted part.`});
  for(let i=0;i<n-1;i++){
    let k=i;
    const pre=()=>{const m={};for(let x=0;x<i;x++)m[x]='sorted';return m;};
    push({line:[1,2],marks:{...pre(),[i]:'min'},ptr:P(i,'i,k'),vars:{i:i+1,k:k+1},note:`i = ${i+1}. Assume A[${i+1}] = ${a[i]} is the smallest so far (k ← i).`});
    for(let j=i+1;j<n;j++){
      cmp++;
      const less=a[j]<a[k];
      if(less)k=j;
      push({line:[3,4],marks:{...pre(),[j]:'cmp',[k]:'min'},ptr:P(i,'i',k,'k',j,'j'),vars:{i:i+1,j:j+1,k:k+1},
        note:less?`A[${j+1}] = ${a[j]} is smaller than the current minimum, so k ← ${j+1}.`:`A[${j+1}] = ${a[j]} is not smaller than A[${k+1}] = ${a[k]}. k stays.`});
    }
    if(k!==i){
      [a[i],a[k]]=[a[k],a[i]];sw++;
      push({line:[6],marks:{...pre(),[i]:'swap',[k]:'swap'},ptr:P(i,'i',k,'k'),vars:{i:i+1,k:k+1},note:`Interchange A[${i+1}] and A[${k+1}]. Position ${i+1} is now final.`});
    }else{
      push({line:[6],marks:{...pre(),[i]:'min'},ptr:P(i,'i,k'),vars:{i:i+1,k:k+1},note:`k = i: the element is already in place, so no interchange.`});
    }
  }
  push({line:[7],marks:allMark(n,'sorted'),note:`Done. Always exactly n(n−1)/2 = ${n*(n-1)/2} comparisons, whatever the input.`});
  return F;
}

function genInsertion({arr}){
  const a=arr.slice(),n=a.length,F=[];let cmp=0,mv=0;let view=a.slice();
  const push=o=>F.push({arr:view.slice(),marks:{},ptr:{},vars:{},line:[],note:'',...o,stats:{comparisons:cmp,shifts:mv}});
  push({line:[1],note:`Start. A[1] alone is a sorted part. Each round inserts the next element into it.`});
  for(let i=1;i<n;i++){
    const x=a[i];view[i]=null;let j=i-1;
    const pre=()=>{const m={};for(let q=0;q<=i;q++)m[q]='sorted';return m;};
    push({line:[1,2,3],marks:pre(),ptr:P(j,'j',i,'gap'),vars:{i:i+1,x,j:j+1},note:`i = ${i+1}. Lift x = A[${i+1}] = ${x} out of the array, leaving a gap.`});
    while(j>=0){
      cmp++;
      const gt=a[j]>x;
      push({line:[4],marks:{...pre(),[j]:'cmp'},ptr:P(j,'j',j+1,'gap'),vars:{i:i+1,x,j:j+1},
        note:`A[${j+1}] = ${a[j]} > x = ${x}? ${gt?'Yes, shift it one place right.':`No, stop. x belongs at position ${j+2}.`}`});
      if(!gt)break;
      a[j+1]=a[j];mv++;view[j+1]=a[j];view[j]=null;j--;
      push({line:[5,6],marks:{...pre(),[j+2]:'swap'},ptr:P(j,'j',j+1,'gap'),vars:{i:i+1,x,j:j+1},note:`A[${j+3}] ← A[${j+2}]. The gap moves left. j ← ${j+1}.`});
    }
    a[j+1]=x;view[j+1]=x;
    push({line:[8],marks:{...pre(),[j+1]:'key'},ptr:P(j+1,'x'),vars:{i:i+1,x,j:j+1},note:`${j<0?'j = 0: nothing left to compare. ':''}A[${j+2}] ← x = ${x}. The first ${i+1} elements are sorted.`});
  }
  push({line:[9],marks:allMark(n,'sorted'),note:`Done. Sorted input needs only n − 1 = ${n-1} comparisons; reversed input needs n(n−1)/2 = ${n*(n-1)/2}.`});
  return F;
}

function genBubble({arr}){
  const a=arr.slice(),n=a.length,F=[];let cmp=0,sw=0;
  const push=o=>F.push({arr:a.slice(),marks:{},ptr:{},vars:{},line:[],note:'',...o,stats:{comparisons:cmp,interchanges:sw}});
  let i=1,sorted=false;
  push({line:[1],vars:{i,sorted},note:`i ← 1, sorted ← false.`});
  while(i<=n-1&&!sorted){
    sorted=true;
    const pre=()=>{const m={};for(let x=0;x<i-1;x++)m[x]='sorted';return m;};
    push({line:[2,3],marks:pre(),vars:{i,sorted},note:`Pass ${i}. sorted ← true. Scan from right to left so the smallest value bubbles toward the front.`});
    for(let j=n-1;j>=i;j--){
      cmp++;
      const swap=a[j]<a[j-1];
      push({line:[4,5],marks:{...pre(),[j]:'cmp',[j-1]:'cmp'},ptr:P(j,'j'),vars:{i,sorted},note:`A[${j+1}] = ${a[j]} < A[${j}] = ${a[j-1]}? ${swap?'Yes, interchange them.':'No, leave them.'}`});
      if(swap){
        [a[j],a[j-1]]=[a[j-1],a[j]];sw++;sorted=false;
        push({line:[6,7],marks:{...pre(),[j]:'swap',[j-1]:'swap'},ptr:P(j,'j'),vars:{i,sorted},note:`Interchanged. sorted ← false.`});
      }
    }
    const fin={};for(let x=0;x<i;x++)fin[x]='sorted';
    push({line:[9,10],marks:fin,vars:{i:i+1,sorted},note:sorted?`No interchange in this pass: sorted stays true, so the loop stops early.`:`A[${i}] is now in its final place. i ← ${i+1}.`});
    i++;
  }
  push({line:[11],marks:allMark(n,'sorted'),note:`Done. Sorted input costs one pass, n − 1 = ${n-1} comparisons.`});
  return F;
}

function genRadix({arr}){
  const F=[];let L=arr.slice();const n=L.length;const k=String(Math.max(...L)).length;let placed=0;
  const digit=(v,j)=>Math.floor(v/Math.pow(10,j-1))%10;
  const E=()=>Array.from({length:10},()=>[]);
  const names=['units','tens','hundreds','thousands'];
  const push=o=>F.push({radix:true,k,j:0,hj:0,list:L.slice(),buckets:E(),cur:null,curDigit:null,marks:{},ptr:{},vars:{},line:[],note:'',...o,stats:{placed:`${placed} / ${k*n}`}});
  push({vars:{k},note:`The largest number is ${Math.max(...arr)}, so k = ${k} digit${k>1?'s':''}. Make ${k} pass${k>1?'es':''}, starting from the least significant digit.`});
  for(let j=1;j<=k;j++){
    const b=E();const rest=L.slice();
    push({line:[1,2],j,hj:j,list:rest.slice(),vars:{j,k},note:`Pass ${j} of ${k}: distribute by the ${names[j-1]||j+'th'} digit. Ten empty lists L0 to L9 are ready.`});
    while(rest.length){
      const a1=rest.shift(),d=digit(a1,j);b[d].push(a1);placed++;
      push({line:[3,4,5],j,hj:j,list:rest.slice(),cur:a1,curDigit:d,buckets:b.map(x=>x.slice()),vars:{j,k},note:`a = ${a1}. Digit ${j} is ${d}, so append it to L${d}.`});
    }
    L=[].concat(...b);
    push({line:[7,8,9,10],j,hj:0,list:L.slice(),vars:{j,k},note:`L ← L0, L1, …, L9. The list is now sorted by its last ${j} digit${j>1?'s':''}.`});
  }
  push({line:[12],list:L.slice(),vars:{k},note:`return L. Sorted. Work done: ${k} passes over ${n} elements = Θ(kn).`});
  return F;
}

function genQuick({arr}){
  const a=arr.slice(),n=a.length,F=[];let cmp=0,sw=0;const fixed=new Set();
  const push=o=>F.push({arr:a.slice(),marks:{},ptr:{},vars:{},line:[],note:'',...o,stats:{comparisons:cmp,interchanges:sw}});
  const base=(lo,hi)=>{const m={};for(let i=0;i<n;i++){const c=fixed.has(i)?'sorted':(i<lo||i>hi)?'dim':'';if(c)m[i]=c;}return m;};
  function split(lo,hi){
    let i=lo;const x=a[lo];
    push({line:[7,8],marks:{...base(lo,hi),[lo]:'pivot'},ptr:P(lo,'x,i'),vars:{low:lo+1,high:hi+1,x},note:`split(A[${lo+1}..${hi+1}]). The pivot is x = A[low] = ${x}. i ← low.`});
    for(let j=lo+1;j<=hi;j++){
      cmp++;
      const le=a[j]<=x;
      const m={...base(lo,hi),[lo]:'pivot'};for(let q=lo+1;q<=i;q++)m[q]='le';m[j]='cmp';
      push({line:[9,10],marks:m,ptr:P(lo,'x',i,'i',j,'j'),vars:{low:lo+1,high:hi+1,x},note:`A[${j+1}] = ${a[j]} ≤ x = ${x}? ${le?'Yes, it joins the left zone.':'No, it stays on the right.'}`});
      if(le){
        i++;
        if(i!==j){
          [a[i],a[j]]=[a[j],a[i]];sw++;
          const m2={...base(lo,hi),[lo]:'pivot'};for(let q=lo+1;q<=i;q++)m2[q]='le';m2[i]='swap';m2[j]='swap';
          push({line:[11,12],marks:m2,ptr:P(lo,'x',i,'i',j,'j'),vars:{low:lo+1,high:hi+1,x},note:`i ← ${i+1}. Interchange A[${i+1}] and A[${j+1}] to grow the "≤ x" zone.`});
        }
      }
    }
    [a[lo],a[i]]=[a[i],a[lo]];if(i!==lo)sw++;
    fixed.add(i);
    push({line:[15,16],marks:{...base(lo,hi),[i]:'found'},ptr:P(i,'w'),vars:{low:lo+1,high:hi+1,w:i+1},note:`Interchange A[low] and A[i]. The pivot ${x} lands at its final position w = ${i+1}: everything left is ≤ ${x}, everything right is > ${x}.`});
    return i;
  }
  function qs(lo,hi){
    if(lo<hi){
      push({line:[1,2],marks:base(lo,hi),vars:{low:lo+1,high:hi+1},note:`quicksort(A, ${lo+1}, ${hi+1}): low < high, so split this range.`});
      const w=split(lo,hi);
      qs(lo,w-1);qs(w+1,hi);
    }else if(lo===hi){
      fixed.add(lo);
      push({line:[2],marks:{...base(lo,hi),[lo]:'sorted'},vars:{low:lo+1,high:hi+1},note:`quicksort(A, ${lo+1}, ${hi+1}): one element, nothing to do.`});
    }
  }
  push({line:[1],note:`quicksort(A, 1, n). Split places one pivot in its final position, then each side is sorted the same way. No combine step.`});
  qs(0,n-1);
  push({line:[6],marks:allMark(n,'sorted'),note:`Done. ${cmp} comparisons. Balanced splits give Θ(n log n); sorted input gives Θ(n²).`});
  return F;
}

/* ---------- content ---------- */
const DEF=[38,27,43,3,9,82,10,55];
const absent=a=>Math.max(...a)+1;
const binCount=(a,x)=>{let lo=0,hi=a.length-1,c=0;while(lo<=hi){const m=(lo+hi)>>1;c++;if(a[m]===x)return c;if(x<a[m])hi=m-1;else lo=m+1;}return c;};
const worstAbsent=a=>{let best=a[0]-1,bc=binCount(a,best);a.forEach(v=>{const y=v+1;if(!a.includes(y)){const c=binCount(a,y);if(c>bc){bc=c;best=y;}}});return best;};
const sortP=(bestL,worstL)=>[
  {l:'Random',f:s=>{s.arr=randArr(s.arr.length,3,95);}},
  {l:bestL||'Sorted',f:s=>{s.arr=asc(s.arr);}},
  {l:worstL||'Reversed',f:s=>{s.arr=desc(s.arr);}}];


function genHeapMode(mode){return function({arr}){
  const off={sort:7,make:3,sift:0}[mode],P=k=>off+k;
  const a=arr.slice(),n=a.length,F=[];let cmp=0,sw=0,m=n;
  const fin=()=>{const o={};for(let x=m;x<n;x++)o[x]='sorted';return o};
  const push=o=>F.push({arr:a.slice(),marks:{},ptr:{},vars:{},line:[],note:'',m,...o,stats:{comparisons:cmp,interchanges:sw}});
  const sift=(i,ln)=>{ /* i is 1-based; heap is a[0..m-1] */
    push({line:[ln,P(1),P(2)].filter(Boolean),marks:{...fin(),[i-1]:'key'},ptr:{[i-1]:'i'},vars:{i,m},hl:[i-1],note:`SIFT-DOWN(A[1..${m}], ${i}): let A[${i}] = ${a[i-1]} sink until it is not smaller than its children.`});
    if(2*i>m){push({line:[P(3)],marks:{...fin(),[i-1]:'key'},ptr:{[i-1]:'i'},vars:{i,m},hl:[i-1],note:`2i = ${2*i} > m = ${m}: node ${i} is a leaf, so nothing to do.`});return}
    let done=false;
    do{
      const p=i;i=2*i;
      let note;
      if(i+1<=m){cmp++;const big=a[i]>a[i-1];
        note=`Children of node ${p}: A[${i}] = ${a[i-1]} and A[${i+1}] = ${a[i]}. ${big?`The right one is larger, so i ← ${i+1}.`:'The left one is not smaller, so keep i.'}`;
        push({line:[P(5),P(6)],marks:{...fin(),[p-1]:'key',[i-1]:'cmp',[i]:'cmp'},ptr:{[p-1]:'⌊i/2⌋',[i-1]:'2i',[i]:'2i+1'},vars:{i:big?i+1:i,m},hl:[p-1,i-1,i],note});
        if(big)i++;
      }else push({line:[P(5),P(6)],marks:{...fin(),[p-1]:'key',[i-1]:'cmp'},ptr:{[p-1]:'⌊i/2⌋',[i-1]:'i'},vars:{i,m},hl:[p-1,i-1],note:`Node ${p} has only one child: A[${i}] = ${a[i-1]}.`});
      cmp++;
      if(a[p-1]<a[i-1]){[a[p-1],a[i-1]]=[a[i-1],a[p-1]];sw++;
        push({line:[P(7)],marks:{...fin(),[p-1]:'swap',[i-1]:'swap'},ptr:{[i-1]:'i'},vars:{i,m},hl:[p-1,i-1],note:`A[${p}] was smaller than its larger child, so interchange them. The key moves down to node ${i}.`});
      }else{done=true;
        push({line:[P(8)],marks:{...fin(),[p-1]:'key',[i-1]:'cmp'},ptr:{[p-1]:'⌊i/2⌋'},vars:{i,m},hl:[p-1],note:`A[${p}] = ${a[p-1]} is not smaller than A[${i}] = ${a[i-1]}: the heap property holds here, done.`});}
    }while(!(2*i>m||done));
    if(!done)push({line:[P(10)],marks:{...fin(),[i-1]:'key'},vars:{i,m},hl:[i-1],note:`2i > m: the key reached a leaf at node ${i}.`});
  };
  if(mode==='sift'){
    push({line:[],note:`Start. Both subtrees of the root are heaps; only A[1] = ${a[0]} may be too small. SIFT-DOWN(A, 1) lets it sink.`});
    sift(1,null);
    let ok=true;for(let x=1;x<n;x++)if(a[(x-1)>>1]<a[x])ok=false;
    push({line:[],note:ok?`Done: A is a heap again, after ${cmp} comparisons and ${sw} interchanges (at most 2⌊log n⌋ = ${2*Math.floor(Math.log2(n))} comparisons).`:`SIFT-DOWN is done, but A is still not a heap: the subtrees of node 1 were not heaps to begin with. MAKEHEAP fixes a whole array.`});
    return F;
  }
  if(mode==='make'){
    push({line:[],note:`Start. Nodes ${Math.floor(n/2)+1} to ${n} are leaves and already heaps. MAKEHEAP sifts down nodes ${Math.floor(n/2)} to 1.`});
    for(let i=Math.floor(n/2);i>=1;i--){push({line:[1],vars:{i,m},hl:[i-1],note:`i = ${i}: both subtrees of node ${i} are heaps, so one SIFT-DOWN makes the subtree at ${i} a heap.`});sift(i,2)}
    push({line:[3],note:`Done: A is a heap and A[1] = ${a[0]} is the maximum. MAKEHEAP used ${cmp} comparisons; the bound is n − 1 ≤ C(n) < 4n, here ${n-1} ≤ ${cmp} < ${4*n}.`});
    return F;
  }
  push({line:[],note:`Start. Phase 1 (MAKEHEAP) turns A into a max-heap; phase 2 moves the maximum to the end ${n-1} times.`});
  for(let i=Math.floor(n/2);i>=1;i--){push({line:[1],marks:fin(),vars:{i,m},hl:[i-1],note:`MAKEHEAP: i = ${i}. Nodes ${Math.floor(n/2)+1} to ${n} are leaves, so start at ⌊n/2⌋ = ${Math.floor(n/2)} and go down to 1.`});sift(i,2)}
  push({line:[3],marks:fin(),note:`A is now a heap: every node is at least as large as its children, and A[1] = ${a[0]} is the maximum. MAKEHEAP used ${cmp} comparisons.`});
  for(let j=n;j>=2;j--){
    [a[0],a[j-1]]=[a[j-1],a[0]];sw++;
    push({line:[4,5],marks:{...fin(),0:'swap',[j-1]:'swap'},ptr:{0:'1',[j-1]:'j'},vars:{j,m},hl:[0,j-1],note:`j = ${j}: interchange A[1] and A[${j}]. The maximum ${a[j-1]} goes to its final place.`});
    m=j-1;
    if(m>=2)sift(1,6);
  }
  m=0;push({line:[7],marks:allMark(n,'sorted'),note:`Done: ${cmp} comparisons and ${sw} interchanges. Heapsort is Θ(n log n) in every case and sorts in place.`});
  return F;
}};

const mkHeap=arr=>{const a=arr.slice(),n=a.length;const sd=i=>{for(;;){let c=2*i+1;if(c>=n)return;if(c+1<n&&a[c+1]>a[c])c++;if(a[i]<a[c]){[a[i],a[c]]=[a[c],a[i]];i=c}else return}};for(let i=(n>>1)-1;i>=0;i--)sd(i);return a};
function heapTree(el,f,st){
  const n=f.arr.length,m=f.m,d=Math.floor(Math.log2(n)),W=Math.max(380,2**d*58),H=(d+1)*62+14;
  const X=i=>{const lv=Math.floor(Math.log2(i+1)),pos=i+1-2**lv;return (pos+.5)*W/2**lv},Y=i=>22+Math.floor(Math.log2(i+1))*62;
  const hl=new Set(f.hl||[]);
  let s=`<svg class="dg hp" viewBox="0 0 ${W} ${H}" width="100%" style="max-width:${Math.max(460,Math.round(W*1.15))}px" role="img" aria-label="Heap as a binary tree">`;
  for(let i=1;i<n;i++){const p=(i-1)>>1;s+=`<line class="te${i>=m?' out':''}${hl.has(i)&&hl.has(p)?' on':''}" x1="${X(p)}" y1="${Y(p)}" x2="${X(i)}" y2="${Y(i)}"/>`}
  for(let i=0;i<n;i++){const c=f.marks[i]||'';s+=`<g class="tn hpn ${c}${i>=m?' out':''}"><circle cx="${X(i)}" cy="${Y(i)}" r="16"/><text x="${X(i)}" y="${Y(i)}" dominant-baseline="central" text-anchor="middle">${f.arr[i]}</text><text class="hpi" x="${X(i)}" y="${Y(i)+27}" text-anchor="middle">${i+1}</text></g>`}
  s+='</svg>';
  el.innerHTML=`<div class="tree-cap mono">The same array as a binary tree: node i has children 2i and 2i + 1. ${m>0&&m<n?`Nodes ${m+1} to ${n} are sorted and no longer in the heap.`:''}</div><div class="hp-wrap">${s}</div>`;
}

function binTree(el,f,st){
  const n=st.arr.length;
  if(el._n!==n){
    el._n=n;const nodes=[];
    (function b(lo,hi,d,p){if(lo>hi)return;const m=(lo+hi)>>1;nodes.push({m,d,p});b(lo,m-1,d+1,m);b(m+1,hi,d+1,m);})(0,n-1,0,-1);
    el._nodes=nodes;el._h=Math.max(...nodes.map(z=>z.d));
  }
  const nodes=el._nodes,H=el._h,W=n*34+24,Ht=H*46+52;
  const X=i=>18+i*34,Y=d=>22+d*46;
  const vis=new Set(f.visited||[]);
  let s=`<svg class="dg" viewBox="0 0 ${W} ${Ht}" width="100%" style="max-width:${Math.round(W*1.25)}px" role="img" aria-label="Binary search decision tree">`;
  nodes.forEach(nd=>{if(nd.p>=0){const p=nodes.find(z=>z.m===nd.p);s+=`<line class="te ${vis.has(nd.m)&&vis.has(nd.p)?'on':''}" x1="${X(nd.p)}" y1="${Y(p.d)}" x2="${X(nd.m)}" y2="${Y(nd.d)}"/>`;}});
  nodes.forEach(nd=>{s+=`<g class="tn ${vis.has(nd.m)?'vis':''} ${f.cur===nd.m?'cur':''}"><circle cx="${X(nd.m)}" cy="${Y(nd.d)}" r="14"/><text x="${X(nd.m)}" y="${Y(nd.d)}" dominant-baseline="central" text-anchor="middle">${nd.m+1}</text></g>`;});
  s+='</svg>';
  const maxc=Math.floor(Math.log2(n))+1;
  el.innerHTML=`<div class="tree-cap mono">Decision tree for n = ${n}. Each node is a mid position. Height = ⌊log₂ ${n}⌋ = ${maxc-1}, so at most ⌊log₂ ${n}⌋ + 1 = ${maxc} comparisons.</div><div class="tree-wrap">${s}</div>`;
}


const SV={
"linear":{name:"Linear Search",tag:"Algorithm 1.1",pseudo:[[0, "j ← 1"], [0, "while (j < n) and (x ≠ A[j])"], [1, "j ← j + 1"], [0, "end while"], [0, "if x = A[j] then return j else return 0"]],gen:genLinear,presets:[{l:"x first",f:s=>{s.x=s.arr[0];}},{l:"x middle",f:s=>{s.x=s.arr[(s.arr.length>>1)-1];}},{l:"x last",f:s=>{s.x=s.arr[s.arr.length-1];}},{l:"x absent",f:s=>{s.x=absent(s.arr);}}],...{"arr": [14, 7, 23, 3, 42, 19, 8, 31, 26, 11], "x": 42, "needsX": true, "maxLen": 14, "legend": [["cmp", "comparing with x"], ["found", "x found"], ["dim", "not found"]]}},
"binary":{name:"Binary Search",tag:"Algorithm 1.2",pseudo:[[0, "low ← 1; high ← n; j ← 0"], [0, "while (low ≤ high) and (j = 0)"], [1, "mid ← ⌊(low + high)/2⌋"], [1, "if x = A[mid] then j ← mid"], [1, "else if x < A[mid] then high ← mid − 1"], [1, "else low ← mid + 1"], [0, "end while"], [0, "return j"]],gen:genBinary,extra:binTree,presets:[{l:"Best case",f:s=>{s.x=s.arr[(s.arr.length-1)>>1];}},{l:"Random hit",f:s=>{s.x=s.arr[rnd(0,s.arr.length-1)];}},{l:"Worst case (absent)",f:s=>{s.x=worstAbsent(s.arr);}}],...{"arr": [3, 8, 12, 17, 21, 26, 30, 35, 41, 47, 52, 60], "x": 41, "needsX": true, "sortedInput": true, "maxLen": 14, "legend": [["cmp", "mid being compared"], ["found", "x found"], ["dim", "discarded"]]}},
"merge":{name:"Merge",tag:"Algorithm 1.3",pseudo:[[0, "Comment: B[p..r] is an auxiliary array."], [0, "s ← p; t ← q + 1; k ← p"], [0, "while s ≤ q and t ≤ r"], [1, "if A[s] ≤ A[t] then"], [2, "B[k] ← A[s]"], [2, "s ← s + 1"], [1, "else"], [2, "B[k] ← A[t]"], [2, "t ← t + 1"], [1, "end if"], [1, "k ← k + 1"], [0, "end while"], [0, "if s = q + 1 then B[k..r] ← A[t..r]"], [0, "else B[k..r] ← A[s..q]"], [0, "end if"], [0, "A[p..r] ← B[p..r]"]],gen:genMerge,presets:[{l:"Random",f:s=>{const v=randArr(8,1,60);const l=[],r=[];v.forEach(z=>((l.length<4&&(r.length>=4||Math.random()<.5))?l:r).push(z));s.arr=[...asc(l),...asc(r)];s.q=l.length;}},{l:"Fewest comparisons",f:s=>{const v=asc(randArr(8,1,60));s.arr=v;s.q=4;}},{l:"Most comparisons",f:s=>{const v=asc(randArr(8,1,60));s.arr=[v[0],v[2],v[4],v[6],v[1],v[3],v[5],v[7]];s.q=4;}}],...{"arr": [2, 5, 8, 11, 1, 4, 6, 9], "q": 4, "merge": true, "maxLen": 14, "legend": [["runL", "left run A[p..q]"], ["runR", "right run A[q+1..r]"], ["cmp", "being compared"], ["swap", "just written to B"], ["dim", "already taken"]]}},
"bottomup":{name:"Bottom-Up Merge Sort",tag:"Algorithm 1.6",pseudo:[[0, "t ← 1"], [0, "while t < n"], [1, "s ← t; t ← 2s; i ← 0"], [1, "while i + t ≤ n"], [2, "merge(A, i + 1, i + s, i + t)"], [2, "i ← i + t"], [1, "end while"], [1, "if i + s < n then merge(A, i + 1, i + s, n)"], [0, "end while"]],gen:genBottomUp,presets:[{l:"Random",f:s=>{s.arr=randArr(s.arr.length,3,95);}},{l:"Sorted",f:s=>{s.arr=asc(s.arr);}},{l:"Reversed",f:s=>{s.arr=desc(s.arr);}},{l:"n = 11 (not a power of 2)",f:s=>{s.arr=randArr(11,3,95);}}],...{"arr": [38, 27, 43, 3, 9, 82, 10, 55], "maxLen": 14, "legend": [["runL", "left run"], ["runR", "right run"], ["sorted", "merged in this pass"]]}},
"selection":{name:"Selection Sort",tag:"Algorithm 1.4",pseudo:[[0, "for i ← 1 to n − 1"], [1, "k ← i"], [1, "for j ← i + 1 to n   {find the ith smallest}"], [2, "if A[j] < A[k] then k ← j"], [1, "end for"], [1, "if k ≠ i then interchange A[i] and A[k]"], [0, "end for"]],gen:genSelection,presets:[{l:"Random",f:s=>{s.arr=randArr(s.arr.length,3,95);}},{l:"Sorted",f:s=>{s.arr=asc(s.arr);}},{l:"Reversed",f:s=>{s.arr=desc(s.arr);}}],...{"arr": [38, 27, 43, 3, 9, 82, 10, 55], "maxLen": 14, "legend": [["sorted", "final position"], ["min", "current minimum k"], ["cmp", "comparing A[j]"], ["swap", "interchanged"]]}},
"insertion":{name:"Insertion Sort",tag:"Algorithm 1.5",pseudo:[[0, "for i ← 2 to n"], [1, "x ← A[i]"], [1, "j ← i − 1"], [1, "while (j > 0) and (A[j] > x)"], [2, "A[j+1] ← A[j]"], [2, "j ← j − 1"], [1, "end while"], [1, "A[j+1] ← x"], [0, "end for"]],gen:genInsertion,presets:[{l:"Random",f:s=>{s.arr=randArr(s.arr.length,3,95);}},{l:"Sorted (best)",f:s=>{s.arr=asc(s.arr);}},{l:"Reversed (worst)",f:s=>{s.arr=desc(s.arr);}}],...{"arr": [38, 27, 43, 3, 9, 82, 10, 55], "maxLen": 14, "legend": [["sorted", "sorted part"], ["hole", "gap where x goes"], ["cmp", "comparing with x"], ["swap", "just shifted right"], ["key", "x placed"]]}},
"siftdown":{name:"SIFT-DOWN",tag:"Alsuwaiyel ch. 4",pseudo:[[0, "procedure SIFT-DOWN(H[1..m], i)"], [1, "done ← false"], [1, "if 2i > m then exit   {i is a leaf}"], [1, "repeat"], [2, "i ← 2i"], [2, "if i + 1 ≤ m and H[i + 1] > H[i] then i ← i + 1"], [2, "if H[⌊i/2⌋] < H[i] then interchange H[i] and H[⌊i/2⌋]"], [2, "else done ← true"], [2, "end if"], [1, "until 2i > m or done"]],gen:genHeapMode("sift"),extra:heapTree,arr:[3,17,15,10,9,8,12,4,6],maxLen:15,presets:[{l:"Root too small",f:s=>{const h=mkHeap(randArr(s.arr.length,3,95));h[0]=Math.floor(Math.random()*Math.min(...h.slice(1)));s.arr=h}},{l:"Stops halfway",f:s=>{const h=mkHeap(randArr(s.arr.length,3,95));const v=h.slice(1).sort((x,y)=>x-y);h[0]=v[Math.floor(v.length*0.6)];s.arr=h}},{l:"Already a heap",f:s=>{s.arr=mkHeap(randArr(s.arr.length,3,95))}}],legend:[["key","node being sifted down"],["cmp","children compared"],["swap","interchanged"]]},
"makeheap":{name:"MAKEHEAP",tag:"Alsuwaiyel ch. 4",pseudo:[[0, "for i ← ⌊n/2⌋ downto 1"], [1, "SIFT-DOWN(A[1..n], i)"], [0, "end for"], [0, "procedure SIFT-DOWN(H[1..m], i)"], [1, "done ← false"], [1, "if 2i > m then exit   {i is a leaf}"], [1, "repeat"], [2, "i ← 2i"], [2, "if i + 1 ≤ m and H[i + 1] > H[i] then i ← i + 1"], [2, "if H[⌊i/2⌋] < H[i] then interchange H[i] and H[⌊i/2⌋]"], [2, "else done ← true"], [2, "end if"], [1, "until 2i > m or done"]],gen:genHeapMode("make"),extra:heapTree,arr:[4,9,12,3,17,8,15,6,10],maxLen:15,presets:sortP("Sorted","Reversed (already a heap)"),legend:[["key","node being sifted down"],["cmp","children compared"],["swap","interchanged"]]},
"heap":{name:"HEAPSORT",tag:"Alsuwaiyel ch. 4",pseudo:[[0, "for i ← ⌊n/2⌋ downto 1   {MAKEHEAP}"], [1, "SIFT-DOWN(A[1..n], i)"], [0, "end for"], [0, "for j ← n downto 2"], [1, "interchange A[1] and A[j]"], [1, "SIFT-DOWN(A[1..j − 1], 1)"], [0, "end for"], [0, "procedure SIFT-DOWN(H[1..m], i)"], [1, "done ← false"], [1, "if 2i > m then exit   {i is a leaf}"], [1, "repeat"], [2, "i ← 2i"], [2, "if i + 1 ≤ m and H[i + 1] > H[i] then i ← i + 1"], [2, "if H[⌊i/2⌋] < H[i] then interchange H[i] and H[⌊i/2⌋]"], [2, "else done ← true"], [2, "end if"], [1, "until 2i > m or done"]],gen:genHeapMode("sort"),extra:heapTree,arr:[4,9,12,3,17,8,15,6,10],maxLen:14,presets:sortP("Sorted","Reversed"),legend:[["key","node being sifted down"],["cmp","children compared"],["swap","interchanged"],["sorted","final position"]]},
"bubble":{name:"Bubble Sort",tag:"Algorithm 1.17",pseudo:[[0, "i ← 1; sorted ← false"], [0, "while i ≤ n − 1 and not sorted"], [1, "sorted ← true"], [1, "for j ← n down to i + 1"], [2, "if A[j] < A[j−1] then"], [3, "interchange A[j] and A[j−1]"], [3, "sorted ← false"], [2, "end if"], [1, "end for"], [1, "i ← i + 1"], [0, "end while"]],gen:genBubble,presets:[{l:"Random",f:s=>{s.arr=randArr(s.arr.length,3,95);}},{l:"Sorted (best)",f:s=>{s.arr=asc(s.arr);}},{l:"Reversed (worst)",f:s=>{s.arr=desc(s.arr);}}],...{"arr": [38, 27, 43, 3, 9, 82, 10, 55], "maxLen": 14, "legend": [["sorted", "final position"], ["cmp", "comparing A[j] and A[j−1]"], ["swap", "interchanged"]]}},
"radix":{name:"Radix Sort",tag:"Algorithm 4.5",pseudo:[[0, "for j ← 1 to k"], [1, "Prepare 10 empty lists L0, L1, …, L9."], [1, "while L is not empty"], [2, "a ← next element in L. Delete a from L."], [2, "i ← jth digit in a. Append a to list Li."], [1, "end while"], [1, "L ← L0"], [1, "for i ← 1 to 9"], [2, "L ← L, Li   {append list Li to L}"], [1, "end for"], [0, "end for"], [0, "return L"]],gen:genRadix,presets:[{l:"Random 3-digit",f:s=>{s.arr=randArr(8,1,999);}},{l:"Random 2-digit",f:s=>{s.arr=randArr(8,1,99);}}],...{"arr": [170, 45, 75, 90, 802, 24, 2, 66], "maxLen": 10, "maxVal": 9999, "legend": [["", "Underlined digit = the digit used in this pass"], ["", "Filled chip = the element a being placed"]]}},
"quick":{name:"Quick Sort",tag:"Algorithms 5.5 and 5.6",pseudo:[[0, "procedure quicksort(A, low, high)"], [1, "if low < high then"], [2, "split(A[low..high], w)   {w = new position of A[low]}"], [2, "quicksort(A, low, w − 1)"], [2, "quicksort(A, w + 1, high)"], [1, "end if"], [0, "procedure split(A[low..high])"], [1, "i ← low; x ← A[low]"], [1, "for j ← low + 1 to high"], [2, "if A[j] ≤ x then"], [3, "i ← i + 1"], [3, "if i ≠ j then interchange A[i] and A[j]"], [2, "end if"], [1, "end for"], [1, "interchange A[low] and A[i]"], [1, "w ← i; return A and w"]],gen:genQuick,presets:[{l:"Random",f:s=>{s.arr=randArr(s.arr.length,3,95);}},{l:"Sorted (worst)",f:s=>{s.arr=asc(s.arr);}},{l:"Reversed (worst)",f:s=>{s.arr=desc(s.arr);}}],...{"arr": [38, 27, 43, 3, 9, 82, 10, 55], "maxLen": 14, "legend": [["pivot", "pivot x"], ["le", "zone ≤ x"], ["cmp", "comparing A[j]"], ["swap", "interchanged"], ["found", "pivot placed"], ["sorted", "final position"], ["dim", "outside this range"]]}},
};

function svBoard(f){
  if(f.radix)return renderRadix(f);
  const arr=f.arr,max=Math.max(...arr.filter(v=>v!=null),1),eg=f.edge||{};
  const P2=l=>'▲<br>'+l.split(',').map(esc).join('<br>');
  const edgeCell=(lab,idx)=>`<div class="cell edge"><div class="val"></div><div class="bar" style="height:28px"></div><div class="idx">${idx}</div><div class="ptr">${P2(lab)}</div></div>`;
  let h='<div class="cells">';
  if(eg.left)h+=edgeCell(eg.left,0);
  arr.forEach((v,i)=>{const hole=v==null,c=f.marks[i]||'';const bh=hole?28:16+Math.round(v/max*100);
    h+=`<div class="cell ${hole?'hole':''} ${c}"><div class="val">${hole?'':v}</div><div class="bar" style="height:${bh}px"></div><div class="idx">${i+1}</div><div class="ptr">${f.ptr[i]?P2(f.ptr[i]):''}</div></div>`});
  if(eg.right)h+=edgeCell(eg.right,arr.length+1);
  h+='</div>';
  if(f.aux){h+='<div class="aux-lab">B (auxiliary array)</div><div class="cells aux">';
    f.aux.forEach((v,i)=>{h+=`<div class="cell abox ${f.auxMarks[i]||''}"><div class="box">${v==null?'':v}</div><div class="idx">${i+1}</div><div class="ptr">${f.auxPtr[i]?'▲ '+esc(f.auxPtr[i]):''}</div></div>`});h+='</div>'}
  return h}
function renderRadix(f){const k=f.k,hj=f.hj;
  const fm=v=>{const s=String(v).padStart(k,'0'),lead=k-String(v).length;return s.split('').map((d,ix)=>`<span class="dg${k-ix===hj?' hi':''}${ix<lead?' lz':''}">${d}</span>`).join('')};
  let h='<div class="rx"><div class="rx-row"><b class="rx-lab">L</b><div class="rx-list">'+(f.list.length?f.list.map(v=>`<span class="nchip">${fm(v)}</span>`).join(''):'<span class="rx-empty">empty</span>')+'</div></div>';
  h+=`<div class="rx-cur">${f.cur!=null?`<b>a</b> ← <span class="nchip on">${fm(f.cur)}</span> digit ${f.j} = ${f.curDigit}`:''}</div>`;
  h+='<div class="rx-buckets">'+f.buckets.map((b,i)=>`<div class="rx-b${f.cur!=null&&f.curDigit===i?' on':''}"><div class="rx-h">L${i}</div>${b.map(v=>`<span class="nchip">${fm(v)}</span>`).join('')}</div>`).join('')+'</div></div>';
  return h}
const parseNums=(s,lo,hi)=>{const t=s.split(/[\s,;]+/).filter(Boolean).map(Number);return(!t.length||t.some(v=>!Number.isInteger(v)||v<lo||v>hi))?null:t};
const LEG={cmp:"cmp",found:"found",dim:"dim",runL:"runL",runR:"runR",swap:"swap",sorted:"sorted",min:"min",hole:"hole",key:"key",pivot:"pivot",le:"le"};

W["sortviz"]=host=>{
  const cfg=SV[host.dataset.algo];if(!cfg)throw new Error("no algo "+host.dataset.algo);
  const st={arr:cfg.arr.slice(),x:cfg.x,q:cfg.q,frames:[],i:0,timer:null,speed:1};
  const maxVal=cfg.maxVal||99,maxLen=cfg.maxLen||12;
  host.innerHTML=`<div class="lab-head"><span class="mono">${esc(cfg.tag)} · ${esc(cfg.name)}</span><div class="toolbar" style="margin:0">${cfg.presets.map((p,i)=>`<button class="chip" type="button" data-pr="${i}">${esc(p.l)}</button>`).join("")}</div></div>
   <div class="sv-in"><label>${cfg.merge?"A (two runs, split by |)":"A"}<input class="in-a" spellcheck="false" aria-label="Array values"></label>${cfg.needsX?'<label class="sx">x<input class="in-x" type="number" aria-label="Search value x"></label>':""}<button class="chip red" type="button" data-a="apply">Run</button><span class="hint" role="status"></span></div>
   <div class="lab-body sv-body"><div class="sv-stage"><div class="sv-chips"></div><div class="board"></div><div class="sv-extra"></div></div>
   <div class="algo sv-code"><div class="algo-h"><span class="mono">Pseudocode</span>${esc(cfg.name)}</div><ol class="code">${cfg.pseudo.map(([ind,t],i)=>`<li data-n="${i+1}">${"  ".repeat(ind)}${esc(t)}</li>`).join("")}</ol></div></div>
   <div class="say" aria-live="polite"></div>
   <div class="player"><button class="chip" type="button" data-a="reset" aria-label="Reset">⟲</button><button class="chip" type="button" data-a="back">← Back</button><button class="chip red" type="button" data-a="play">▶ Play</button><button class="chip" type="button" data-a="next">Step →</button><input type="range" min="0" value="0" aria-label="Step"><select class="sel sv-speed" aria-label="Speed"><option value="0.5">0.5×</option><option value="1" selected>1×</option><option value="2">2×</option><option value="4">4×</option></select><span class="mono cnt"></span></div>
   <div class="sv-legend">${(cfg.legend||[]).map(([c,l])=>`<span>${c?`<i class="sw ${c}"></i>`:""}${esc(l)}</span>`).join("")}</div>`;
  const q=s=>host.querySelector(s),inA=q(".in-a"),inX=q(".in-x"),hint=q(".hint"),rg=q('input[type=range]'),pb=q('[data-a=play]');
  const chips=q(".sv-chips"),board=q(".board"),say=q(".say"),extra=q(".sv-extra"),cnt=q(".cnt"),lines=[...host.querySelectorAll(".sv-code li")];
  const sync=()=>{inA.value=cfg.merge?st.arr.slice(0,st.q).join(", ")+" | "+st.arr.slice(st.q).join(", "):st.arr.join(", ");if(inX)inX.value=st.x};
  const render=()=>{const f=st.frames[st.i];
    chips.innerHTML=Object.entries(f.vars||{}).map(([k,v])=>`<span class="vchip"><i>${esc(k)}</i>${esc(v)}</span>`).join("")+Object.entries(f.stats||{}).map(([k,v])=>`<span class="vchip stat"><i>${esc(k)}</i>${esc(v)}</span>`).join("");
    board.innerHTML=svBoard(f);say.innerHTML=`<span class="mono">Step ${st.i+1}</span>${esc(f.note||"")}`;
    lines.forEach(l=>l.classList.toggle("hl",(f.line||[]).includes(+l.dataset.n)));
    if(cfg.extra)cfg.extra(extra,f,st);
    rg.max=st.frames.length-1;rg.value=st.i;cnt.textContent=`${st.i+1} / ${st.frames.length}`};
  const stop=()=>{clearTimeout(st.timer);st.timer=null;pb.textContent="▶ Play"};
  const tick=()=>{clearTimeout(st.timer);st.timer=setTimeout(()=>{if(st.i<st.frames.length-1){st.i++;render();tick()}else stop()},(reduce?1600:900)/st.speed)};
  const play=()=>{if(st.timer){stop();return}if(st.i>=st.frames.length-1){st.i=0;render()}pb.textContent="❚❚ Pause";tick()};
  const run=()=>{stop();st.frames=cfg.gen(st);st.i=0;sync();hint.textContent="";render()};
  const apply=()=>{let ok=true,msg=`Enter 2 to ${maxLen} whole numbers from 0 to ${maxVal}, separated by commas.`;
    if(cfg.merge){const parts=inA.value.split("|");
      if(parts.length===2){const l=parseNums(parts[0],0,maxVal),r=parseNums(parts[1],0,maxVal);if(!l||!r||l.length+r.length>maxLen)ok=false;else{st.arr=[...asc(l),...asc(r)];st.q=l.length}}
      else{const t=parseNums(inA.value,0,maxVal);if(!t||t.length<2||t.length>maxLen)ok=false;else{const h=t.length>>1;st.arr=[...asc(t.slice(0,h)),...asc(t.slice(h))];st.q=h}}
      if(!ok)msg="Enter two groups split by |, for example 2, 5, 8 | 1, 4, 6. Each group is sorted for you."}
    else{const t=parseNums(inA.value,0,maxVal);if(!t||t.length<2||t.length>maxLen)ok=false;else st.arr=cfg.sortedInput?asc(t):t}
    if(ok&&inX){const v=Number(inX.value);if(inX.value===""||!Number.isFinite(v)){ok=false;msg="Enter a number for x."}else st.x=v}
    if(!ok){hint.textContent=msg;return}run()};
  host.addEventListener("click",e=>{const b=e.target.closest("button");if(!b)return;
    if(b.dataset.pr!=null){cfg.presets[+b.dataset.pr].f(st);run();return}
    const a=b.dataset.a;if(a==="apply")apply();else if(a==="play")play();
    else if(a==="next"){stop();if(st.i<st.frames.length-1){st.i++;render()}}
    else if(a==="back"){stop();if(st.i>0){st.i--;render()}}
    else if(a==="reset"){stop();st.i=0;render()}});
  host.addEventListener("keydown",e=>{if(e.key==="Enter"&&e.target.tagName==="INPUT"&&e.target.type!=="range")apply()});
  rg.addEventListener("input",()=>{stop();st.i=+rg.value;render()});
  q(".sv-speed").addEventListener("change",e=>{st.speed=+e.target.value;if(st.timer)tick()});
  run()};
}
