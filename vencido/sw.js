const C="kairos-0.9.0-0816e1c2",L=["./","manifest.json","icone-180.png","icone-192.png","icone-512.png"];
addEventListener("install",e=>{skipWaiting();e.waitUntil(caches.open(C).then(c=>c.addAll(L)))});
addEventListener("activate",e=>e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x!==C&&x.startsWith("kairos-")).map(x=>caches.delete(x)))).then(()=>clients.claim())));
addEventListener("fetch",e=>{if(e.request.method!=="GET"||new URL(e.request.url).origin!==location.origin)return;
const g=()=>caches.match(e.request,{ignoreSearch:true}).then(r=>r||caches.match("./"));
e.respondWith(Promise.race([fetch(e.request).then(r=>{if(r.ok){const c=r.clone();e.waitUntil(caches.open(C).then(k=>k.put(e.request,c)))}return r.ok?r:g()}),new Promise((_,n)=>setTimeout(n,4e3))]).catch(async()=>await g()||Response.error()))});
