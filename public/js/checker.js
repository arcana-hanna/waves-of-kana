// ---- handwriting checker
let ST={};
function mkD(S){const o={tol:.18,pt:.22,idle:0,okMs:2000,failMs:2000,n:16,hmax:.3,alt:.8,alt2:.6,ccok:.08,cwrong:.14,slow:3000,...S.d},f=[1.2,1,.85][S.lv??0]??1,m=f>1?.92:f<1?1.06:1;['tol','pt','hmax','ccok','cwrong'].forEach(k=>{if(!(S.d&&k in S.d))o[k]*=f});['alt','alt2'].forEach(k=>{if(!(S.d&&k in S.d))o[k]*=m});return o}
function nz(ss){const a=ss.flat(),xs=a.map(p=>p[0]),ys=a.map(p=>p[1]),x0=Math.min(...xs),x1=Math.max(...xs),y0=Math.min(...ys),y1=Math.max(...ys),s=Math.max(x1-x0,y1-y0)||1,cx=(x0+x1)/2,cy=(y0+y1)/2;return ss.map(t=>t.map(p=>[(p[0]-cx)/s,(p[1]-cy)/s]))}
function rs(p,N=16){const L=[0];for(let i=1;i<p.length;i++)L.push(L[i-1]+Math.hypot(p[i][0]-p[i-1][0],p[i][1]-p[i-1][1]));const T=L.at(-1),o=[];let j=1;for(let k=0;k<N;k++){const d=T*k/(N-1);while(j<p.length-1&&L[j]<d)j++;const f=(d-L[j-1])/(L[j]-L[j-1]||1),a=p[j-1],b=p[j];o.push([a[0]+(b[0]-a[0])*f,a[1]+(b[1]-a[1])*f])}return o}
const dist=(a,b)=>a.reduce((s,p,i)=>s+Math.hypot(p[0]-b[i][0],p[1]-b[i][1]),0)/a.length;
const LB={dir:'goes the wrong way',shape:'has the wrong shape',pos:'has the right shape but sits too far from its place',order:'is right but belongs at a different step'};
const VAR={'そ':[1,2],'さ':[2,3],'ち':[1,2],'ら':[1,2]};
const pts=ss=>{const L=ss.map(s=>s.reduce((a,p,i)=>i?a+Math.hypot(p[0]-s[i-1][0],p[1]-s[i-1][1]):0,0)),T=L.reduce((a,b)=>a+b,0)||1;return ss.flatMap((s,i)=>rs(s,Math.max(3,Math.round(64*L[i]/T))))};
const RC={},rcOf=c=>RC[c]||(RC[c]=pts(nz(ST[c])));
const cd=(A,B)=>{const a=A.map(()=>9),b=B.map(()=>9);A.forEach((p,i)=>B.forEach((q,j)=>{const d=(p[0]-q[0])**2+(p[1]-q[1])**2;if(d<a[i])a[i]=d;if(d<b[j])b[j]=d}));return(a.reduce((s,v)=>s+Math.sqrt(v),0)/A.length+b.reduce((s,v)=>s+Math.sqrt(v),0)/B.length)/2};
const EQ={},eqc=(a,b)=>{const k=a+b;return k in EQ?EQ[k]:(EQ[k]=cd(rcOf(a),rcOf(b))<.045)};
let CAND;const cand=()=>CAND||(CAND=Object.keys(ST).filter(k=>k>='\u3041'&&k<='\u30fc'));
function check0(user,ref,d,ord,ch){
  if(!ref)return{ok:true,v:'ok',det:[],msg:'No stroke data loaded, so this one is not checked.'};
  if(!user.length)return{ok:false,v:'bad',det:[],msg:'Draw the character first.'};
  const nU=user.length,nR=ref.length,kana=!!(ch&&ch>='\u3041'&&ch<='\u30fc'&&ST[ch]),Pu=pts(nz(user)),ct=kana?cd(Pu,rcOf(ch)):0;
  const lookalike=m=>{if(!kana)return null;let b=9,a=null;for(const k of cand()){if(k==ch||eqc(ch,k))continue;const c=cd(Pu,rcOf(k));if(c<b){b=c;a=k}}return b<ct*m&&ct>.05?a:null};
  const altMsg=a=>`<b>This looks more like ${a} than ${ch}.</b>`;
  if(nU!==nR){const a=lookalike(d.alt);if(!a&&kana&&(VAR[ch]||[]).includes(nU)&&ct<=d.ccok)return{ok:true,v:'ok',det:[],ct,msg:`<b>✓ Nice!</b> <span class=s>Drawn in ${nU} strokes. The usual way uses ${nR}.</span>`};
    return{ok:false,v:'bad',det:[],ct,alt:a,msg:a?altMsg(a):`<b>Stroke count:</b> you drew ${nU}, but it has ${nR}. ${nU<nR?'Something is missing.':'Something is extra.'}`}}
  const U=nz(user).map(s=>rs(s,d.n)),R=nz(ref).map(s=>rs(s,d.n)),rv=a=>[...a].reverse();
  const cen=s=>[s.reduce((a,p)=>a+p[0],0)/s.length,s.reduce((a,p)=>a+p[1],0)/s.length],ext=s=>{const x=s.map(p=>p[0]),y=s.map(p=>p[1]);return Math.max(Math.max(...x)-Math.min(...x),Math.max(...y)-Math.min(...y))};
  const mv=(s,c,k)=>s.map(p=>[(p[0]-c[0])*k,(p[1]-c[1])*k]),mx=(a,b)=>Math.max(...a.map((p,i)=>Math.hypot(p[0]-b[i][0],p[1]-b[i][1])));
  const cls=(u,q)=>{const cu=cen(u),cq=cen(q),eu=ext(u),eq=ext(q),k=eu>.1&&eq>.1?Math.min(1.6,Math.max(.6,eq/eu)):1,a=mv(u,cu,k),b=mv(q,cq,1),off=Math.hypot(cu[0]-cq[0],cu[1]-cq[1]),sz=!(eu>.1&&eq>.1)||(eu/eq>.45&&eu/eq<2.2);
    if(sz&&dist(a,b)<=d.tol&&mx(a,b)<=d.hmax)return off<=d.pt?'ok':'pos';if(sz&&dist(a,rv(b))<=d.tol&&mx(a,rv(b))<=d.hmax)return'dir';return'shape'};
  const used=new Set(),det=[],mj=[];
  U.forEach((u,i)=>{let j=i;if(!ord){j=-1;let bd=9;R.forEach((q,k)=>{if(used.has(k))return;const e=Math.min(dist(u,q),dist(u,rv(q)));if(e<bd){bd=e;j=k}})}
    used.add(j);mj.push(j);let c=cls(u,R[j]);if(ord&&c!='ok'&&R.some((q,k)=>k!=i&&cls(u,q)=='ok'))c='order';det.push(c)});
  const bad=det.filter(x=>x!='ok').length,n=det.length,hard=det.filter(x=>x=='shape').length;
  let v=!bad?'ok':hard<=Math.floor(n/4)&&bad<=Math.ceil(n/2)?'near':'bad',alt=null;
  if(kana&&ct>d.cwrong&&v!='bad')v='bad';
  if(kana){alt=lookalike(v=='ok'?d.alt2:d.alt);if(alt)v='bad'}
  return{ok:v=='ok',v,det,ct,alt,hl:det.map((x,i)=>x!='ok'?mj[i]:-1).filter(x=>x>=0),msg:v=='ok'?'<b>✓ Nice!</b>':alt?altMsg(alt):`<b>${v=='near'?'Almost there, just a little off.':bad==n?'None of the strokes match.':bad==1?'One stroke is off.':bad+' of '+n+' strokes are off.'}</b><ul>${det.map((x,i)=>x=='ok'?'':`<li>Stroke ${i+1} ${LB[x]}.</li>`).join('')}</ul>`}}
const plen=q=>q.reduce((a,p,i)=>i?a+Math.hypot(p[0]-q[i-1][0],p[1]-q[i-1][1]):0,0),smooth=q=>q.length<4?q:q.map((p,i)=>i&&i<q.length-1?[(q[i-1][0]+p[0]*2+q[i+1][0])/4,(q[i-1][1]+p[1]*2+q[i+1][1])/4]:p);
function check(user,ref,d,ord,ch){
  // ignore accidental taps, smooth jitter, rejoin strokes the pen split in two
  let it=user.map((q,i)=>({s:q,src:[i]})).filter(o=>plen(o.s)>=5).map(o=>({s:smooth(o.s),src:o.src}));
  if(ref&&it.length>ref.length){const a=it.flatMap(o=>o.s),xs=a.map(p=>p[0]),ys=a.map(p=>p[1]),sz=Math.max(Math.max(...xs)-Math.min(...xs),Math.max(...ys)-Math.min(...ys))||1;
    while(it.length>ref.length){let bi=-1,bg=sz*.12;for(let i=0;i<it.length-1;i++){const e=it[i].s.at(-1),b=it[i+1].s[0],g=Math.hypot(e[0]-b[0],e[1]-b[1]);if(g<bg){bg=g;bi=i}}if(bi<0)break;it.splice(bi,2,{s:[...it[bi].s,...it[bi+1].s],src:[...it[bi].src,...it[bi+1].src]})}}
  const r=check0(it.map(o=>o.s),ref,d,ord,ch);
  if(r.det&&r.det.length==it.length){const full=Array(user.length).fill(undefined);it.forEach((o,i)=>o.src.forEach(j=>full[j]=r.det[i]));r.det=full}
  return r}
// live check of a single stroke (debug): shape and direction only, size and place ignored
function liveStroke(u,r,d){if(!u||u.length<2||plen(u)<5)return'ok';const A=rs(nz([u])[0],d.n),B=rs(nz([r])[0],d.n),t=d.tol*1.3;if(dist(A,B)<=t)return'ok';if(dist(A,[...B].reverse())<=t)return'dir';return'shape'}
