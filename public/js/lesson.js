function lesson(i){const len=S.len||'std',p=lp(i,len),dl=dueL().length,g=(a,l)=>a.length?`<h3>${l}</h3><div class=chips>${a.map(x=>`<span class=gl>${x}</span>`).join('')}</div>`:'';
  h(`<div class=top><button class=x aria-label=Back onclick=home()>←</button><h2 style="margin:0">${i>=0?'Lesson':'Kanji lesson'}</h2></div>
  <section class=card><h3>Session length</h3><div class=chips>${[['short','Short · about 5 min'],['std','Standard · about 15 min'],['long','Long · extra words and a story']].map(([v,l])=>`<button class=chip aria-pressed="${len==v}" onclick="S.len='${v}';save();lesson(${i})">${l}</button>`).join('')}</div></section>
  <section class=card>${g(p.kana,'New kana')}${g([...p.w,...p.w2],'Words')}${g(p.j,'Kanji')}${p.sty?`<h3>Story</h3><p style="margin:0">“${p.sty.t}”</p>`:''}</section>
  ${dl&&len!='short'?`<label class=sw><span>Start with a short refresher (${Math.min(dl,len=='long'?4:3)} due)</span><input type=checkbox ${S.wu===0?'':'checked'} onchange="S.wu=this.checked?1:0;save()"></label>`:''}
  <button class=big onclick="lstart(${i})">Start</button><button class=big style="background:var(--sf);color:var(--ink);border-color:var(--ln)" onclick="toStart(${i})">I already know this: test me</button>`)}
function lstart(i){PS.on=0;const len=S.len||'std',p=lp(i,len),q=[],K=p.kana,wa=[...p.w,...p.w2],mk=(ty,id,m,e)=>({ty,id,m,nw:1,...e}),tp=c=>RO[c].includes(' ')?'write':'type',mv=w=>mk('word',w,'mean',{v:Math.random()<.5}),gate=(name,ts)=>q.push({ty:'gate',name,ts});
  if(S.wu!==0&&len!='short')dueL().slice(0,len=='long'?4:3).forEach(x=>q.push(rq1(x)));
  K.forEach(c=>q.push(mk('kana',c,'meet'),mk('kana',c,'write')));if(K.length)gate('Writing the kana',K.map(c=>mk('kana',c,'write')));
  K.forEach(c=>q.push(mk('kana',c,tp(c))));if(K.length&&(wa.length||p.j.length))gate('Reading the kana',K.map(c=>mk('kana',c,tp(c))));
  wa.forEach(w=>q.push(mk('word',w,'meet'),mk('word',w,'write')));
  if(len!='short'&&wa.length){gate('Writing the words',wa.map(w=>mk('word',w,'write')));wa.forEach(w=>q.push(mv(w)));gate('Word meanings',wa.map(mv))}
  p.j.forEach(k=>q.push(mk('kanji',k,'meet'),mk('kanji',k,'write'),mk('kanji',k,'type')));
  if(len!='short')shuf([...K.map(c=>({ty:'kana',id:c,m:tp(c)})),...wa.map(w=>({ty:'word',id:w,m:'mean',v:Math.random()<.5})),...p.j.map(k=>({ty:'kanji',id:k,m:'type'}))]).forEach(x=>q.push(x));
  if(p.sty){q.push({ty:'story',id:p.sty.id});p.sty.n.forEach(w=>{const j=p.sty.l.findIndex(l=>pl(l[0]).includes(w));if(j>=0)q.push({ty:'cloze',sid:p.sty.id,li:j,id:w,nw:1})});q.push(...quizQ(p.sty.id))}
  Q=q;qi=0;next()}
function gate(t){h(`<h2>${t.name}: done ✓</h2><p class=s>Feeling confident? Continue. Not sure yet? One more round helps it stick. Both are fine.</p><button class=big onclick=next()>Continue →</button><button class=big id=gr style="background:var(--sf);color:var(--ink);border-color:var(--ln)">One more round</button>`);$('#gr').onclick=()=>{Q.splice(qi,0,...shuf(t.ts.map(x=>({...x}))),t);next()}}
