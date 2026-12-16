const lab=(x,i,p,k,hl)=>{x.save();x.setLineDash([]);x.fillStyle=hl?'#e08a1e':'#2f6fb5';x.beginPath();x.arc(p[0]*k,p[1]*k,10,0,7);x.fill();x.fillStyle='#fff';x.font='bold 13px system-ui,sans-serif';x.textAlign='center';x.textBaseline='middle';x.fillText(i+1,p[0]*k,p[1]*k+1);x.restore()};
function brush(x,st){const n0=st.length,p=n0<3?st:st.map((q,i)=>i&&i<n0-1?[(st[i-1][0]+q[0]*2+st[i+1][0])/4,(st[i-1][1]+q[1]*2+st[i+1][1])/4]:q),n=p.length;
  if(n<2){x.beginPath();x.arc(p[0][0],p[0][1],6,0,7);x.fill();return}
  const L=[],R=[];p.forEach((q,i)=>{const a=p[Math.max(0,i-1)],b=p[Math.min(n-1,i+1)],dx=b[0]-a[0],dy=b[1]-a[1],d=Math.hypot(dx,dy)||1,w=2+7*Math.sqrt(Math.sin(Math.PI*(.08+.84*i/(n-1))));L.push([q[0]-dy/d*w,q[1]+dx/d*w]);R.push([q[0]+dy/d*w,q[1]-dx/d*w])});
  x.beginPath();L.forEach((q,i)=>i?x.lineTo(q[0],q[1]):x.moveTo(q[0],q[1]));R.reverse().forEach(q=>x.lineTo(q[0],q[1]));x.closePath();x.fill();
  [p[0],p[n-1]].forEach(q=>{x.beginPath();x.arc(q[0],q[1],4.5,0,7);x.fill()})}
function pad(cv){const x=cv.getContext('2d'),o={s:[],tm:[],lock:0};let c=null;const C={ok:'#2a9d4a',dir:'#e08a1e',pos:'#e08a1e',order:'#d9a21e',shape:'#d33'};
  const pt=e=>{const r=cv.getBoundingClientRect();return[(e.clientX-r.left)*320/r.width,(e.clientY-r.top)*320/r.height]};
  o.show=det=>{if(det!==undefined)o.det=det;det=o.det;x.clearRect(0,0,320,320);x.setLineDash([]);x.lineWidth=1;x.strokeStyle='#8885';x.beginPath();x.moveTo(160,0);x.lineTo(160,320);x.moveTo(0,160);x.lineTo(320,160);x.stroke();
    if(o.showRef&&o.ref){const k=320/109;x.lineCap='round';x.setLineDash([8,6]);o.ref.forEach((s,i)=>{const h=o.hl&&o.hl.includes(i);x.strokeStyle=h?'#e08a1e':'#4a90e2aa';x.lineWidth=h?8:5;x.beginPath();s.forEach(([a,b],j)=>j?x.lineTo(a*k,b*k):x.moveTo(a*k,b*k));x.stroke();lab(x,i,s[0],k,h)});x.setLineDash([])}
    const ink=getComputedStyle(cv).color;o.s.forEach((s,i)=>{x.fillStyle=det&&det.length?C[det[i]]||ink:ink;brush(x,s)})};
  o.clear=()=>{o.s.length=0;o.tm.length=0;o.det=null;o.show()};
  cv.onpointerdown=e=>{if(o.lock||(S.pen&&e.pointerType=='touch'))return;o.ptr=e.pointerType;if(o.down)o.down();o.tm.push({d:performance.now()});cv.setPointerCapture(e.pointerId);c=[pt(e)];o.s.push(c);o.show()};
  cv.onpointermove=e=>{if(c){const es=e.getCoalescedEvents?e.getCoalescedEvents():[];(es.length?es:[e]).forEach(q=>c.push(pt(q)));o.show()}};
  cv.onpointerup=e=>{if(c){c.push(pt(e));c=null;o.tm[o.tm.length-1].e=performance.now();o.show();if(o.cb)o.cb()}};
  cv.onpointercancel=cv.onpointerup;o.show();return o}
function anim(cv,ref,pd){const x=cv.getContext('2d'),k=cv.width/109,id=cv._a=(cv._a||0)+1,Ls=ref.map(s=>s.reduce((a,p,i)=>i?a+Math.hypot(p[0]-s[i-1][0],p[1]-s[i-1][1]):0,0)),du=Ls.map(l=>Math.max(450,l*16)),T0=performance.now();
  const part=(s,f)=>{const L=[0];for(let j=1;j<s.length;j++)L.push(L[j-1]+Math.hypot(s[j][0]-s[j-1][0],s[j][1]-s[j-1][1]));const T=L.at(-1)*f,o=[s[0]];for(let j=1;j<s.length;j++){if(L[j]<=T)o.push(s[j]);else{const r=(T-L[j-1])/(L[j]-L[j-1]||1);o.push([s[j-1][0]+(s[j][0]-s[j-1][0])*r,s[j-1][1]+(s[j][1]-s[j-1][1])*r]);break}}return o};
  const fr=ts=>{if(cv._a!=id||!cv.isConnected)return;let t=ts-T0,n=0;if(pd)pd.show();x.lineCap='round';x.lineJoin='round';x.setLineDash([]);
    for(let i=0;i<ref.length;i++){const f=Math.min(1,Math.max(0,t/du[i]));t-=du[i]+250;if(f<=0)break;const q=part(ref[i],f);x.strokeStyle='#4a90e2';x.lineWidth=6;x.beginPath();q.forEach(([a,b],j)=>j?x.lineTo(a*k,b*k):x.moveTo(a*k,b*k));x.stroke();lab(x,i,ref[i][0],k,0);n=i+(f<1?0:1)}
    if(t<0||n<ref.length)requestAnimationFrame(fr)};requestAnimationFrame(fr)}
