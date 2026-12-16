const norm=s=>s.toLowerCase().replace(/\(.*?\)/g,'').replace(/^(to|a|an|the) /,'').replace(/[^a-z ]/g,'').trim();
const lev=(a,b)=>{const d=Array.from({length:a.length+1},(_,i)=>[i,...Array(b.length).fill(0)]);for(let j=1;j<=b.length;j++)d[0][j]=j;for(let i=1;i<=a.length;i++)for(let j=1;j<=b.length;j++)d[i][j]=Math.min(d[i-1][j]+1,d[i][j-1]+1,d[i-1][j-1]+(a[i-1]!=b[j-1]));return d[a.length][b.length]};
const mok=(v,m)=>{const x=norm(v);return !!x&&m.split(/[;,\/]/).some(a=>{a=norm(a);return a==x||(a.length>=5&&lev(a,x)<=1)})};
function meanT(t){let v='',d=0;const t0=performance.now();const m=MEAN[t.id];
  h(`<h1>${t.v?t.id:rom(t.id)}</h1><button onclick="say('${t.id}')">🔊</button><p class=s>Type the English meaning</p><div class=ty id=ty>…</div><div id=m></div><div class=kb>${KB}<div><button class=kk data-k="␣" style="max-width:none;flex:4">space</button></div><div><button id=dk>I don’t know</button><button id=ent class=big style="width:auto;flex:1;margin:4px">Check</button></div></div>`);
  const fin=ok=>{if(d)return;d=1;$('#ty').style.color=ok?'#2a9d4a':'#d33';$('#m').innerHTML=(ok?'✓ ':'')+`<b>${t.id}</b> = ${m}`;if(t.pr)pdone(t,ok);else if(!t.nw)grade(t,ok);else sx(ok);if(t.cu){if(ok){S.w[t.id]={b:3,d:day()+4};save()}else Q.splice(qi,0,{ty:'word',id:t.id,m:'meet',nw:1},{ty:'word',id:t.id,m:'write',nw:1},{ty:'word',id:t.id,m:'mean',v:false})}if(t.to)TO.r.push(['word',t.id,ok]);spd(t.id,performance.now()-t0);later(next,ok?900:2200)};
  bindKB(k=>{if(d)return;v=k=='⌫'?v.slice(0,-1):v+(k=='␣'?' ':k);$('#ty').textContent=v||'…'});
  $('#ent').onclick=()=>fin(mok(v,m));$('#dk').onclick=()=>fin(false)}
const GL={'は':'topic marker (read “wa”)','が':'subject marker','を':'object marker (read “o”)','に':'at, to','で':'at, by means of','へ':'toward (read “e”)','も':'also, too','の':'of, ’s','と':'and, with','です':'is, am (polite)','さん':'Mr, Ms (polite)'};let LXc;
function tk(t,raw){LXc=LXc||(()=>{const m={...GL,'、':'','。':''};W.forEach(([w,g])=>m[w]=g);Object.keys(KR).forEach(k=>{if(!m[KR[k]])m[KR[k]]=MEAN[k]});return m})();
  const K=kc(),pc=[],fr=[];
  t.replace(/ /g,'').split(/(\{[^}]*\})/).forEach(p=>{const m=p.match(/^\{([^|}]*)\|([^}]*)\}$/);
    if(m){const ch=[...m[1]].filter(c=>c>='\u4e00'),ok=ch.length&&ch.every(c=>K.has(c));[...m[2]].forEach((c,i)=>{pc.push(c);fr.push(ok?(i?'':`<ruby>${m[1]}<rt>${ch.some(c=>bx(c)<4)?m[2]:''}</rt></ruby>`):c)})}
    else[...p].forEach(c=>{pc.push(c);fr.push(c)})});
  const n=pc.length,b=Array(n+1).fill(1e9),pv=Array(n+1).fill(-1);b[0]=0;
  for(let i=0;i<n;i++)if(b[i]<1e9)for(let L=1;L<=9&&i+L<=n;L++)if(pc.slice(i,i+L).join('') in LXc&&b[i]+1<b[i+L]){b[i+L]=b[i]+1;pv[i+L]=i}
  if(b[n]>=1e9)return raw?[pl(t)]:rd(t);
  const o=[];for(let j=n;j>0;j=pv[j])o.unshift([pv[j],j]);if(raw)return o.map(([i,j])=>pc.slice(i,j).join(''));
  return o.map(([i,j])=>{const w=pc.slice(i,j).join(''),g=LXc[w];return g?`<span class=w data-w="${w}" data-g="${g.replace(/"/g,'&quot;')}">${fr.slice(i,j).join('')}</span>`:fr.slice(i,j).join('')}).join('')}
const IT=(()=>{const t={};ALL.filter(c=>c<'ァ'&&!'ゃゅょっ'.includes(c)).forEach(c=>{if(!(RO[c] in t))t[RO[c]]=c});for(const c of 'きしちにひみりぎじびぴ')for(const y of 'ゃゅょ')t[rom(c+y)]=c+y;return Object.assign(t,{si:'し',ti:'ち',tu:'つ',hu:'ふ',zi:'じ',di:'ぢ',du:'づ',sya:'しゃ',syu:'しゅ',syo:'しょ',tya:'ちゃ',tyu:'ちゅ',tyo:'ちょ',zya:'じゃ',zyu:'じゅ',zyo:'じょ',jya:'じゃ',jyu:'じゅ',jyo:'じょ'})})();
const ime=s=>{let o='',i=0;s=s.toLowerCase();while(i<s.length){let m=0;for(const L of[3,2,1]){const k=s.slice(i,i+L);if(k.length==L&&IT[k]){o+=IT[k];i+=L;m=1;break}}if(m)continue;const c=s[i];if(s[i+1]==c&&!'aiueon '.includes(c)){o+='っ'}else o+=c;i++}return o};
const sok=(tw,v)=>{const x=nr(v.replace(/[^a-z]/gi,'')),ws=tw.filter(w=>RO[w[0]]),a=ws.map(w=>({は:'wa',を:'o',へ:'e'}[w]||rom(w))).join(''),b=ws.map(w=>rom(w)).join('');return x==nr(a)||x==nr(b)};
const quizQ=id=>{const s=STORY.find(x=>x.id==id),pk=shuf(s.l.map((l,i)=>[l,i]).filter(([l])=>l[0]!='#'&&s.n.some(w=>pl(l[0]).includes(w)))).slice(0,3);return[...(s.q||[]).map(([q,a])=>({ty:'sq',sid:id,q,a:[].concat(a),nw:1})),...pk.map(([,i])=>({ty:'sq',sid:id,li:i,nw:1}))]};
const BIG='あいうえおつやゆよ',SMALL='ぁぃぅぇぉっゃゅょ',toK=c=>c>='ァ'&&c<='ヶ'?String.fromCharCode(c.charCodeAt(0)-96):c,clean=v=>v.replace(/[^\u3041-\u3096\u30a1-\u30fc]/g,'');
const JC=['あいうえお','かきくけこ','さしすせそ','たちつてと','なにぬねの','はひふへほ','まみむめも','や_ゆ_よ','らりるれろ','わ_を_ん'].map(x=>[...x]);
if(typeof addEventListener=='function'){const pop=document.createElement('div');pop.id='pop';document.body.append(pop);
  addEventListener('pointerdown',e=>{const b=e.target.closest&&e.target.closest('.jk,.kk');if(!b||b.classList.contains('fk')||b.classList.contains('ck'))return;if(navigator.vibrate)navigator.vibrate(8);const r=b.getBoundingClientRect();pop.textContent=b.textContent;pop.style.cssText=`display:grid;left:${r.left+r.width/2}px;top:${r.top}px`},true);
  ['pointerup','pointercancel','scroll'].forEach(t=>addEventListener(t,()=>{pop.style.display='none'},true))}
function ibox(chk,idk,rr){const ref={v:'',lock:0},st={k:0},kana=S.kbm!='r',box=$('#kbx'),ty=$('#ty');ref.kana=kana;
  const sh=()=>{ty.textContent=(kana?ref.v:ime(ref.v))||'…'},ch=c=>st.k?String.fromCharCode(c.charCodeAt(0)+96):c;
  const grid=()=>[0,1,2,3,4].map(r=>JC.map(c=>c[r]=='_'?'<i></i>':`<button class=jk data-k="${ch(c[r])}">${ch(c[r])}</button>`).join('')).join('');
  box.innerHTML=`<div class=kt><button class=tb data-k="ア" ${kana?'':'hidden'}>ア/あ</button><button class=tb id=sw>${kana?'Romaji keyboard':'Japanese keyboard'}</button><button class=tb id=dk>I don’t know</button></div>`+(kana?`<div class=jg id=jg>${grid()}</div><div class=jr>${['゛','゜','小','ー','、','。'].map(k=>`<button class="jk fk" data-k="${k}">${k}</button>`).join('')}<button class="jk fk" data-k="⌫">⌫</button><button id=ent class="jk ck">Check</button></div>`:`${KB}<div class="jr r2"><button class="kk fk" data-k="␣">space</button><button id=ent class="kk ck">Check</button></div>`);
  box.onpointerdown=e=>{const b=e.target.closest('[data-k]');if(!b||ref.lock)return;e.preventDefault();const k=b.dataset.k;
    if(!kana){ref.v=k=='⌫'?ref.v.slice(0,-1):ref.v+(k=='␣'?' ':k);sh();return}
    if(k=='ア'){st.k^=1;$('#jg').innerHTML=grid();return}
    const a=[...ref.v],l=a[a.length-1];
    if(k=='⌫')a.pop();else if(k=='␣')a.push('　');
    else if(k=='゛'||k=='゜'){if(l){const d=l.normalize('NFD'),m=k=='゛'?'\u3099':'\u309a',n=(d[0]+(d[1]==m?'':m)).normalize('NFC');if([...n].length==1)a[a.length-1]=n}}
    else if(k=='小'){if(l){const h=toK(l),i=BIG.indexOf(h),j=SMALL.indexOf(h),nh=i>=0?SMALL[i]:j>=0?BIG[j]:h;a[a.length-1]=l==h?nh:String.fromCharCode(nh.charCodeAt(0)+96)}}
    else a.push(k);
    ref.v=a.join('');sh()};
  $('#ent').onclick=()=>chk(ref);$('#dk').onclick=()=>idk(ref);$('#sw').onclick=()=>{S.kbm=kana?'r':'k';save();rr()};return ref}
function sentT(t){const s=STORY.find(x=>x.id==t.sid),cq=t.q!=null,ln=cq?null:s.l[t.li];let I;
  h(`<p class=s>From “${s.t}”: ${cq?'answer in Japanese':'write this in Japanese'}</p><h2>${cq?t.q:ln[1]}</h2><div class="ty jp" id=ty>…</div><div id=m class=fb></div><div id=kbx class=kb></div>`);
  const fin=ok=>{I.lock=1;sx(ok);$('#ty').style.color=ok?'#2a9d4a':'#d33';$('#m').innerHTML=(ok?'<b>✓ Correct.</b> ':'')+(cq?`Answer: <b class=jp>${t.a.join(' / ')}</b>`:`<div class=jp>${rd(ln[0])}</div>`);const b=document.createElement('button');b.className='chip';b.textContent='Next';b.onclick=next;$('#m').append(b)};
  I=ibox(r=>{if(I.lock)return;const x=nr(r.kana?rom(clean(r.v)):r.v.replace(/[^a-z]/gi,''));let ok;
    if(cq)ok=!!x&&t.a.some(a=>x.includes(nr(rom(a))));
    else{const tw=tk(ln[0],1);ok=r.kana?x==nr(tw.filter(w=>RO[w[0]]).map(w=>rom(w)).join('')):sok(tw,r.v)}fin(ok)},()=>{if(!I.lock)fin(false)},()=>sentT(t))}
function cloze(t){const s=STORY.find(x=>x.id==t.sid),l=s.l[t.li];let I;
  h(`<p class=s>From the story “${s.t}”: type the missing word in Japanese</p><div class=jp>${pl(l[0]).replace(t.id,'＿＿＿')}</div><p class=s>${l[1]}</p><div class="ty jp" id=ty>…</div><div id=m class=fb></div><div id=kbx class=kb></div>`);
  const fin=ok=>{I.lock=1;sx(ok);$('#ty').style.color=ok?'#2a9d4a':'#d33';$('#m').innerHTML=(ok?'Nice! ':`It is <b class=jp>${t.id}</b>. `)+rd(l[0]);later(next,ok?1500:2600)};
  I=ibox(r=>{if(!I.lock)fin(nr(r.kana?rom(clean(r.v)):r.v.replace(/[^a-z]/gi,''))==nr(rom(t.id)))},()=>{if(!I.lock)fin(false)},()=>cloze(t))}
function story(id,again){const s=STORY.find(x=>x.id==id);
  h(`<h2>${s.t}</h2>${s.n.length?`<p class=s>New words: ${s.n.map(w=>w+' ('+MEAN[w]+')').join(', ')}</p>`:''}${s.l.map(l=>l[0]=='#'?`<div class=scene role=img aria-label="${l[1]}"><span class=em>${SCN[s.id]||'🌊'}</span><small>${l[1]}</small></div>`:`<div class=jp>${tk(l[0])} <button onclick="say('${pl(l[0])}')">🔊</button></div><div class=en onclick="this.classList.toggle('show')"><i>Tap for English</i><span>${l[1]}</span></div>`).join('')}<p class=s>Tap any word for its meaning, or tap a line for the English.</p>${s.note?`<p class=s>${s.note}</p>`:''}<button class=big onclick="S.st['${id}']=1;save();${again?'home()':'next()'}">${again?'Back':'Done'}</button>${again?`<button class=big onclick="PS.on=0;Q=quizQ('${id}');qi=0;next()" style="background:var(--sf);color:var(--ink);border-color:var(--ln)">Quiz me on this story</button>`:''}<div id=tip class=tip hidden></div>`);
  A.onclick=e=>{const w=e.target.closest('.w');if(!w)return;document.querySelectorAll('.w.on').forEach(x=>x.classList.remove('on'));w.classList.add('on');const d=$('#tip');d.hidden=false;d.innerHTML=`<b>${w.dataset.w}</b> · ${rom(w.dataset.w)}<span>${w.dataset.g}</span><button onclick="say('${w.dataset.w}')">🔊 Listen</button>`}}

const spd=(id,ms)=>{const a=S.sp[id]=S.sp[id]||[];a.push(Math.round(ms));if(a.length>5)a.shift();save()};
const sta=(id,ok)=>{(S.a[id]=S.a[id]||[0,0])[ok?0:1]++;sx(ok)};
const nr=s=>s.toLowerCase().replace(/sy([auo])/g,'sh$1').replace(/ty([auo])/g,'ch$1').replace(/(?:zy|jy)([auo])/g,'j$1').replace(/si/g,'shi').replace(/ti/g,'chi').replace(/tu/g,'tsu').replace(/(?<![sc])hu/g,'fu').replace(/zi/g,'ji').replace(/ou|oo/g,'o').replace(/uu/g,'u').replace(/ei|ee/g,'e').replace(/aa/g,'a').replace(/ii/g,'i').replace(/nn/g,'n');
const KB=['qwertyuiop','asdfghjkl','zxcvbnm⌫'].map((r,i)=>`<div class=kr${i}>${[...r].map(k=>`<button class="kk${k=='⌫'?' fk':''}" data-k="${k}">${k}</button>`).join('')}</div>`).join('');
const bindKB=cb=>document.querySelectorAll('.kk').forEach(b=>b.onpointerdown=e=>{e.preventDefault();cb(b.dataset.k)});
