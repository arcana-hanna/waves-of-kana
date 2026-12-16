let PP={pre:'all',cnt:10,m:{write:1,type:1,dict:1,rec:0},re:1};
const tl=(pre,t,n,sub)=>`<button class="tile" ${n?'':'disabled'} onclick="PP={pre:'${pre}',cnt:10,m:{write:1,type:1,dict:1,rec:0},re:1};sel.clear();pstart()"><b>${t}</b><span class=s>${n?sub:'Nothing here yet'}</span></button>`;
function practice(){const dl=dueL(),nk=Object.keys(S.k).length,nw=Object.keys(S.w).length,nj=Object.keys(S.j).length,wk=new Set([...Object.entries(S.a).filter(([id,a])=>a[1]/(a[0]+a[1])>=.3&&(S.k[id]||S.w[id]||S.j[id])).map(x=>x[0]),...[S.k,S.w,S.j].flatMap(o=>Object.entries(o).filter(([,v])=>v.sh).map(x=>x[0]))]).size;
  h(`<h2>Practice</h2>${dl.length?`<section class=card><h3>Refresher</h3><p class=s>${dl.length} thing${dl.length>1?'s are':' is'} ready to revisit.</p><button class=big onclick=rstart()>Start refresher</button></section>`:''}
  <h3 class=sh>Quick rounds of 10 questions</h3><div class=tg2>${tl('kana','Kana',nk,nk+' kana to draw and type')}${tl('words','Words',nw,nw+(nw==1?' word':' words')+' to write and recall')}${tl('kanji','Kanji',nj,nj+' kanji to write and read')}${tl('weak','Weak spots',wk,wk+' you miss most')}</div>
  <button class="tile wide" onclick="PP={pre:'all',cnt:10,m:{write:1,type:1,dict:1,rec:0},re:1};sel.clear();pstart()"><b>Mixed</b><span class=s>A bit of everything you know</span></button>${(()=>{const n=mixups().length;return`<button class="tile wide" ${n?'':'disabled'} onclick=lookStart()><b>Look-alikes</b><span class=s>${n?n+' pairs to tell apart (シ/ツ, ぬ/め…)':'Learn a few more kana first'}</span></button>`})()}
  <section class=card><h3>Wave race</h3><p class=s>Practice against the clock: type the romaji before the waves reach the shore.</p><button class=big onclick="PP.pre='all';sel.clear();pstart(1)">Start wave race</button></section>
  <button class=tile style="width:100%;text-align:center" onclick=custom()><b>Custom practice</b><span class=s>Choose exactly what to practice, and how</span></button>`);tab('practice')}
function custom(){const dl=dueL(),rv=`<section class=card><h3>Review</h3>${dl.length?`<button class=big onclick=rstart()>Review now (${Math.min(12,dl.length)} of ${dl.length} due)</button>`:'<p class=s style="margin:0">Nothing is due right now.</p>'}</section>`,ch=(l,on,f)=>`<button class=chip aria-pressed="${!!on}" onclick="${f}">${l}</button>`,
  pre=[['all','All known'],['hira','Hiragana'],['kata','Katakana'],['words','Words'],['kanji','Kanji'],['due','Due today'],['weak','Weak spots'],['look','Look-alikes'],['small','Dakuten and small']];
  h(`<div class=top><button class=x aria-label=Back onclick=practice()>←</button><h2 style="margin:0">Custom practice</h2></div>
  <section class=card><h3>What to practice</h3><div class=chips>${pre.map(([v,l])=>ch(l,!sel.size&&PP.pre==v,`PP.pre='${v}';sel.clear();custom()`)).join('')}</div>
  <details><summary>Or pick specific items${sel.size?' ('+sel.size+')':''}</summary><div class=pr>${[...Object.keys(S.k),...Object.keys(S.w),...Object.keys(S.j)].map(c=>`<button class="k ${sel.has(c)?'on':''}" onclick="sel.has('${c}')?sel.delete('${c}'):sel.add('${c}');this.classList.toggle('on')">${c}</button>`).join('')}</div><button onclick="sel.clear();custom()">Clear choice</button></details></section>
  <section class=card><h3>How many questions</h3><div class=chips>${[10,20,50,0].map(n=>ch(n||'All',PP.cnt==n,`PP.cnt=${n};custom()`)).join('')}</div></section>
  <section class=card><h3>Question types</h3><div class=chips>${[['write','Draw it'],['type','Type romaji'],['dict','Listen and write'],['rec','Tap the answer']].map(([m,l])=>ch(l,PP.m[m],`PP.m.${m}=PP.m.${m}?0:1;custom()`)).join('')}</div></section>
  <section class=card><label class=sw><span>Repeat mistakes until correct</span><input type=checkbox ${PP.re?'checked':''} onchange="PP.re=+this.checked"></label></section>
  <div class=stk><button class=big onclick=pstart()>Start</button></div>`)}
function pstart(g){const K=Object.keys(S.k).map(id=>['kana',id]),Wd=Object.keys(S.w).map(id=>['word',id]),J=Object.keys(S.j).map(id=>['kanji',id]),all=[...K,...Wd,...J],sd=x=>bag(x[0])[x[1]],pre=PP.pre;
  const F={all:()=>all,hira:()=>K.filter(x=>x[1]<'ァ'),kata:()=>K.filter(x=>x[1]>='ァ'),words:()=>Wd,kanji:()=>J,kana:()=>K,due:()=>all.filter(x=>sd(x).d<=day()),weak:()=>all.filter(x=>{const a=S.a[x[1]];return sd(x).sh||a&&a[1]/(a[0]+a[1])>=.3}),look:()=>K.filter(x=>'シツソンノぬめわれねるろ'.includes(x[1])),small:()=>K.filter(x=>x[1].normalize('NFD').length>1||'ゃゅょっャュョッ'.includes(x[1]))};
  const p=sel.size?all.filter(x=>sel.has(x[1])):F[pre]();if(!p.length)return alert('Nothing to practice in that selection yet.');
  const on=Object.keys(PP.m).filter(m=>PP.m[m]),n=PP.cnt||p.length;if(!on.length)on.push('write');
  PS={on:1,re:!!PP.re,ok:0,tot:0,miss:{},fix:new Set};
  if(g){PS.on=0;const gi=p.filter(x=>x[0]!='kana'||!RO[x[1]].includes(' '));if(!gi.length)return alert('Learn a few more kana first.');return game(gi)}
  let l=[];while(l.length<n)l.push(...shuf(p.slice()));
  Q=l.slice(0,n).map(([ty,id])=>{let a=on.filter(m=>m!='dict'||ty=='word');if(!a.length)a=['write'];let m=a[Math.random()*a.length|0];if(m=='type'&&ty=='kana'&&RO[id].includes(' '))m='write';if(ty=='kanji'&&m=='rec')m='type';return{ty,id,m,pr:1}});qi=0;next()}
function pdone(t,ok){sta(t.id,ok);PS.tot++;if(ok){PS.ok++;PS.fix.delete(t.id)}else{const c=PS.miss[t.id]=(PS.miss[t.id]||0)+1;PS.fix.add(t.id);if(PS.re&&c<3)Q.splice(Math.min(qi+3,Q.length),0,{...t});else PS.fix.delete(t.id)}save()}
function psum(){const m=Object.keys(PS.miss);PS.on=0;h(`<h2>Done</h2>${rew()}${m.length?`<p>Missed: ${m.join(' ')}</p><button class=big onclick="sel=new Set(${JSON.stringify(m)});custom()">Practice my mistakes</button>`:''}<button onclick=practice()>Practice again</button><button onclick=home()>Home</button>`)}
function typeT(t){let v='',d=0;const t0=performance.now();const ans=t.ty=='kana'?RO[t.id]:rom(KR[t.id]||t.id);
  h(`<h1>${t.id}</h1><button onclick="say('${t.id}')">🔊</button><div class=ty id=ty>…</div><div id=m></div><div class=kb>${KB}<button id=ent class=big>Check</button></div>`);
  bindKB(k=>{if(d)return;v=k=='⌫'?v.slice(0,-1):v+k;$('#ty').textContent=v||'…'});
  $('#ent').onclick=()=>{if(d)return;d=1;const ok=nr(v)==nr(ans)||(t.id=='を'||t.id=='ヲ')&&nr(v)=='o';$('#m').innerHTML=ok?'Nice!':`It is <b>${ans}</b>`;$('#ty').style.color=ok?'#2a9d4a':'#d33';if(t.pr)pdone(t,ok);else if(!t.nw)grade(t,ok);else sx(ok);if(t.to)TO.r.push([t.ty,t.id,ok]);spd(t.id,performance.now()-t0);setTimeout(next,ok?600:1600)}}
function game(it){let lives=3,sc=0,cb=0,cur='',T=[],run=1,lt=0,sp=0,hit={},mis={};
  h(`<h2 style="margin:0">Wave race</h2><p class=s style="margin:0 0 6px">Type the romaji before the waves reach the shore.</p><div id=hud class=s></div><div class=fld id=fld></div><div class=ty id=ty>…</div><div class=kb>${KB}</div><button id=qt>Quit</button>`);
  const fl=$('#fld'),hud=()=>$('#hud').textContent=`${'❤'.repeat(Math.max(0,lives))||'—'} · ${sc} pts · combo ${cb}`;hud();
  const kill=(t,ok)=>{t.e.remove();T=T.filter(x=>x!=t);sta(t.id,ok);if(ok)hit[t.id]=1;else mis[t.id]=1};
  bindKB(k=>{cur=k=='⌫'?cur.slice(0,-1):cur+k;const c=nr(cur);
    if(!T.some(x=>x.a.startsWith(c))){cur='';cb=0}else{const t=T.find(x=>x.a==c);if(t&&!T.some(x=>x!=t&&x.a.startsWith(c)&&x.a.length>c.length)){kill(t,1);sc+=10+cb;cb++;cur=''}}
    $('#ty').textContent=cur||'…';hud()});
  const over=()=>{const nb=sc>(S.hs||0);if(nb)S.hs=sc;save();badges();const m=Object.keys(mis);h(`<h2>Wave race over</h2><h1>${sc}</h1><p class=s>${nb?'🏆 New best!':'Best: '+S.hs}</p><p>Missed: ${m.join(' ')||'none'}</p><button class=big onclick="sel=new Set(${JSON.stringify(m)});custom()">Practice my misses</button><button onclick=practice()>Back</button>`)};
  const loop=ts=>{if(!run)return;const dt=Math.min((ts-lt)/1000,.1);lt=ts;sp-=dt;
    if(sp<=0){const[ty,id]=it[Math.random()*it.length|0],e=document.createElement('div');e.className='t';e.textContent=id;e.style.left=12+Math.random()*70+'%';fl.append(e);T.push({id,ty,e,y:0,a:nr(ty=='kana'?RO[id]:rom(KR[id]||id))});sp=Math.max(1.3,3.2-sc/150)}
    T.slice().forEach(t=>{t.y+=dt*(5+sc/50);t.e.style.top=t.y+'%';if(t.y>=90){kill(t,0);lives--;cb=0;hud()}});
    if(lives<=0){run=0;return over()}requestAnimationFrame(loop)};
  $('#qt').onclick=()=>{run=0;practice()};requestAnimationFrame(ts=>{lt=ts;loop(ts)})}
