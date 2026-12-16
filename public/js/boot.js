if('serviceWorker'in navigator)navigator.serviceWorker.register('sw.js');
Promise.all([fetch('strokes.json').then(r=>r.json()).then(j=>ST=j).catch(()=>{}),fetch('kanji.json').then(r=>r.json()).then(j=>{KJ=j;j.forEach(x=>{KR[x.k]=x.r;MEAN[x.k]=x.m})}).catch(()=>{})]).finally(()=>{Object.entries(S.j).forEach(([k,v])=>{if(!KR[k]&&v.r){KR[k]=v.r;MEAN[k]=v.m}});applyUI();if(S.set)mkMu(1);home()});
