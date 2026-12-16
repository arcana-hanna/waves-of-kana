function writeT(t){const ch=t.ty=='kana'?[t.id]:[...t.id],n=ch.length,strict=n==1,res=Array(n).fill(null);let cur=0,bad=0,fin=0,shaky=0,t0=performance.now(),romOn=t.ty=='word'&&!!t.nw;
  const base=t.m=='dict'?'Listen, then write the word':t.ty=='kana'?RO[t.id]:t.ty=='kanji'?MEAN[t.id]+' ('+KR[t.id]+')':(romOn?rom(t.id)+' · ':'')+MEAN[t.id];
  h(`<h2 id=pr>${base}</h2><div class=row2><button onclick="say('${t.id}')">🔊 Listen</button><button id=hn class=tg aria-pressed=false>💡 Hint</button></div>${n>1?`<div class=wlw><button class=sc id=sl aria-label="Scroll left">◀</button><div class=wl id=wl>${ch.map((c,i)=>`<button class=wb data-i=${i}><canvas width=104 height=104></canvas><i></i></button>`).join('')}</div><button class=sc id=sr aria-label="Scroll right">▶</button></div>`:''}<div class=cw><canvas id=c width=320 height=320></canvas><button id=ov class=ov hidden><span>Tap to try again</span></button></div><div id=m class=fb></div><div id=bt><button id=un>↶ Undo</button><button id=cl>Clear</button><button id=go>Check ✓</button></div>`);
  const M=$('#m'),P0=pad($('#c')),lvA=[];P=P0;
  const upd=()=>{if(n<2)return;[...$('#wl').children].forEach((b,i)=>{const r=res[i];b.className='wb'+(r?' '+r.v:'')+(i==cur&&!fin?' cur':'');b.lastChild.textContent=r?{ok:'✓',near:'~',bad:'!'}[r.v]:'';if(r)mini(b.firstChild,r.s);else b.firstChild.getContext('2d').clearRect(0,0,104,104)});try{$('#wl').children[cur].scrollIntoView({inline:'center',block:'nearest',behavior:'smooth'})}catch(e){}};
  const setRef=()=>{P.ref=ST[ch[cur]];P.showRef=0;P.lock=0;P.hl=null;t0=performance.now();$('#hn').setAttribute('aria-pressed',false);lvA.length=0;P.clear();upd()};
  const done=()=>{clrT();{const it=bag(t.ty)[t.id];if(it){if(shaky)it.sh=1;else delete it.sh}}if(t.ty=='kana'&&!bad&&S.k[t.id])S.k[t.id].wr=1;if(t.to)TO.r.push([t.ty,t.id,!bad]);if(t.nw){const v=bag(t.ty)[t.id];v.b=bad?0:1}if(t.pr)pdone(t,!bad);else grade(t,!bad);next()};
  const fbx=(rec,r)=>{if(!rec)return 0;fbPanel(rec,r,M,done,()=>{bad=0});return 1};
  const nxt=()=>{const b=document.createElement('button');b.className='chip';b.textContent='Next';b.onclick=done;M.append(b)};
  const wd=()=>{const bc=res.filter(r=>r.v=='bad').length,nr=res.filter(r=>r.v=='near').length;
    if(!bc){fin=1;P.lock=1;upd();M.innerHTML=`<b>✓ Word correct!</b> ${nr?'<span class=s>A few characters were slightly off. Tap a box to see why.</span> ':''}`;nxt();later(done,D().okMs+(nr?1500:0))}
    else{bad++;M.innerHTML=`<b>Almost.</b> ${bc} character${bc>1?'s need':' needs'} another try. Tap a red box to redraw it.`;cur=res.findIndex(r=>r&&r.v=='bad');setRef()}};
  const commit=()=>{clrT();if(P.lock||!P.s.length)return;const r=check(P.s,ST[ch[cur]],D(),S.ord,ch[cur]),now=performance.now(),sl=Math.max(P.tm[0].d-t0,...P.tm.slice(1).map((q,i)=>q.d-(P.tm[i].e||q.d)))>D().slow;
    spd(ch[cur],now-t0);if(r.v!='ok'||sl)shaky=1;if(r.alt)noteCf(ch[cur],r.alt);const rec=S.dbgfb&&strict?mkRec(ch[cur],P,r,now-t0,bad,lvA):null;
    if(strict){P.lock=1;
      if(r.v=='ok'){P.showRef=1;P.show(r.det);M.innerHTML='<b>✓ You did it right!</b> <span class=s>The blue dashes show the reference.</span> ';fbx(rec,r)||(nxt(),later(done,D().okMs))}
      else if(r.v=='near'){P.showRef=1;P.hl=r.hl;P.show(r.det);M.innerHTML=r.msg+'<span class=s>The reference is shown, with the strokes to watch in orange. It will come back until it is smooth.</span> ';fbx(rec,r)||(nxt(),later(done,D().okMs+2500))}
      else{bad++;P.show(null);later(()=>{P.show(r.det);M.innerHTML=r.msg;$('#ov').hidden=false;fbx(rec,r)},D().failMs)}return}
    res[cur]={s:P.s.map(q=>q.slice()),v:r.v,msg:r.msg};M.innerHTML=r.v=='ok'?'':`<b>Character ${cur+1}:</b> ${r.msg}`;
    const nx=res.findIndex(q=>!q);if(nx>=0){cur=nx;setRef()}else wd()};
  P.down=clrT;P.cb=()=>{clrT();if(S.live&&P.ref&&!P.lock){const i=P.s.length-1,rf=P.ref[i];if(rf){lvA[i]=liveStroke(P.s[i],rf,D());P.show(lvA.slice());M.textContent=lvA[i]=='ok'?'':'Stroke '+(i+1)+' '+LB[lvA[i]]}}if(P.ref&&P.s.length>=P.ref.length)later(commit,700);else if(D().idle&&P.s.length)later(commit,D().idle)};
  $('#hn').onclick=e=>{if(t.ty=='word'&&!romOn){romOn=1;$('#pr').innerHTML=base+'<br><small>'+rom(t.id)+'</small>';return}P.showRef=!P.showRef;e.currentTarget.setAttribute('aria-pressed',!!P.showRef);P.show()};
  $('#un').onclick=()=>{if(!P.lock){P.s.pop();P.tm.pop();lvA.length=Math.min(lvA.length,P.s.length);P.show(lvA.length?lvA.slice():null)}};$('#cl').onclick=()=>{if(!P.lock){lvA.length=0;P.clear()}};$('#go').onclick=commit;
  $('#ov').onclick=()=>{P.lock=0;P.showRef=bad>=2?1:0;P.hl=null;t0=performance.now();lvA.length=0;P.clear();$('#ov').hidden=true;M.textContent=bad>=2?'The guide stays on to help you.':'';$('#hn').setAttribute('aria-pressed',!!P.showRef)};
  if(n>1){$('#sl').onclick=()=>$('#wl').scrollBy({left:-140,behavior:'smooth'});$('#sr').onclick=()=>$('#wl').scrollBy({left:140,behavior:'smooth'});
    $('#wl').onclick=e=>{const b=e.target.closest('.wb');if(!b||fin)return;const i=+b.dataset.i,q=res[i];
      if(q){M.innerHTML=`<b>Character ${i+1}:</b> ${q.msg}<br><button class=chip id=rd>Redraw it</button>`;$('#rd').onclick=()=>{res[i]=null;cur=i;M.textContent='';setRef()}}else{cur=i;setRef()}}}
  setRef();if(t.m=='dict')say(t.id)}
