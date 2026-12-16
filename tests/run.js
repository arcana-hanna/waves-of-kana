// Checker regression tests. Run: node tests/run.js
// Uses public/strokes.json (built in CI) if present, else tests/synthetic-strokes.json.
// Also replays every file in tests/fixtures/ (exports from the in-app "Export feedback" button).
const fs=require('fs'),vm=require('vm'),path=require('path');
const root=path.join(__dirname,'..'),pub=path.join(root,'public');
const real=path.join(pub,'strokes.json'),ST=JSON.parse(fs.readFileSync(fs.existsSync(real)?real:path.join(__dirname,'synthetic-strokes.json'),'utf8'));
const ctx=vm.createContext({Math,Object,Array,JSON,console});
vm.runInContext(fs.readFileSync(path.join(pub,'js/checker.js'),'utf8')+';this.check=check;this.mkD=mkD;this.liveStroke=liveStroke;',ctx);
ctx.__st=ST;vm.runInContext('ST=__st;CAND=null',ctx);
let seed=7;const rnd=()=>(seed=(seed*16807)%2147483647)/2147483647;
const K=320/109,dense=(s,n=30)=>{const o=[];for(let i=0;i<s.length-1;i++)for(let k=0;k<n;k++){const t=k/n;o.push([s[i][0]+(s[i+1][0]-s[i][0])*t,s[i][1]+(s[i+1][1]-s[i][1])*t])}o.push(s.at(-1));return o};
const draw=(c,{k=1,dx=0,dy=0,j=0}={})=>ST[c].map(s=>dense(s).map(p=>[(p[0]*k+dx)*K+(rnd()-.5)*j,(p[1]*k+dy)*K+(rnd()-.5)*j]));
const kana=Object.keys(ST).filter(c=>c>='\u3041'&&c<='\u30ff'),PAIRS=[['シ','ツ'],['ソ','ン'],['ぬ','め'],['わ','れ'],['ね','れ'],['る','ろ'],['は','ほ'],['い','り'],['さ','ち'],['き','さ'],['め','ね'],['ク','ケ'],['ウ','ワ'],['コ','ユ'],['ノ','ソ'],['い','こ'],['こ','り']];
let failed=0;const rows=[];
for(const lv of [0,1,2]){
  const D=ctx.mkD({lv}),run=(u,c)=>ctx.check(u,ST[c],D,1,c).v,pass=v=>v!='bad';
  const T={perfect:[1,0],scaled:[1,0],jitter:[.97,0],tap:[.97,0],split:[.9,0],reversed:[.7,1],wrongChar:[lv==0?.7:.8,1]};
  const res=Object.fromEntries(Object.keys(T).map(k=>[k,[0,0]]));
  const add=(k,ok)=>{res[k][1]++;if(ok)res[k][0]++};
  for(const c of kana){
    add('perfect',pass(run(draw(c),c)));
    add('scaled',pass(run(draw(c,{k:.55,dx:25,dy:18}),c)));
    add('jitter',pass(run(draw(c,{k:.8,dx:8,dy:6,j:4}),c)));
    add('tap',pass(run([...draw(c,{j:2}),[[250,250],[250,251]]],c)));
    const u=draw(c,{j:1}),i=u.map(s=>s.length).indexOf(Math.max(...u.map(s=>s.length))),h=u[i].length>>1;
    add('split',pass(run([...u.slice(0,i),u[i].slice(0,h),u[i].slice(h+1),...u.slice(i+1)],c)));
    const r=draw(c);r[0]=r[0].slice().reverse();add('reversed',run(r,c)!='ok');
  }
  for(const [a,b] of PAIRS)for(const [x,y] of [[a,b],[b,a]])if(ST[x]&&ST[y])add('wrongChar',run(draw(y),x)=='bad');
  for(const [k,[ok,n]] of Object.entries(res)){if(!n)continue;const rate=ok/n,min=T[k][0],bad=rate<min;if(bad)failed++;rows.push(`${bad?'FAIL':'ok  '} lv${lv} ${k.padEnd(9)} ${ok}/${n} (min ${Math.round(min*100)}%)`)}
}
// recorded feedback fixtures
let fx=0,fxBad=0;
for(const f of fs.readdirSync(path.join(__dirname,'fixtures')).filter(f=>f.endsWith('.json'))){
  const j=JSON.parse(fs.readFileSync(path.join(__dirname,'fixtures',f),'utf8'));
  for(const r of j.records||j){if(!r.truth||!ST[r.ch])continue;fx++;
    const D=ctx.mkD({lv:r.lvl??0}),v=ctx.check(r.strokes,ST[r.ch],D,r.ord?1:0,r.ch).v;
    if((r.truth=='pass')!=(v!='bad')){fxBad++;rows.push(`FAIL fixture ${f} ${r.ch}: labelled ${r.truth}, checker says ${v}`)}}}
console.log(rows.join('\n'));
console.log(`\n${kana.length} kana, ${fx} labelled fixtures, ${failed+fxBad} failing checks`);
process.exit(failed+fxBad?1:0);
