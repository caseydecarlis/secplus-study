// Keeps the whole app on the phone. VERSION changes with every release.
const VERSION='secplus-f5cb7aa6a5';
const FILES=['./','index.html','js/version.js','js/update.js','css/style.css','js/d3.js','js/d2.js','js/d4.js','js/d1d5.js','js/text1.js','js/text3.js','js/text2.js','js/text4.js','js/text5.js','js/more.js','js/about.js','js/cases.js','js/sorts.js','js/drill.js','js/exams.js','js/fig.js','js/fig1.js','js/fig3.js','js/fig2.js','js/fig4.js','js/fig5.js','js/games.js','js/app.js','app.webmanifest','icon-180.png','icon-192.png','icon-512.png'];
addEventListener('install',e=>e.waitUntil(caches.open(VERSION).then(c=>Promise.all(FILES.map(async f=>{const r=await fetch(f+'?v='+VERSION,{cache:'reload'});if(!r.ok)throw Error(f);await c.put(f,r)}))).then(()=>skipWaiting())));
addEventListener('activate',e=>e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x.startsWith('secplus-')&&x!==VERSION).map(x=>caches.delete(x)))).then(()=>clients.claim())));
addEventListener('fetch',e=>{if(e.request.method==='GET'&&new URL(e.request.url).origin===location.origin)e.respondWith(caches.open(VERSION).then(c=>c.match(e.request,{ignoreSearch:true})).then(r=>r||fetch(e.request)))});
