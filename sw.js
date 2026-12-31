const V='castelo-v60';
const CDN=['https://cdnjs.cloudflare.com/ajax/libs/jszip/3.10.1/jszip.min.js','https://cdnjs.cloudflare.com/ajax/libs/pdf.js/3.11.174/pdf.min.js','https://cdnjs.cloudflare.com/ajax/libs/pdf.js/3.11.174/pdf.worker.min.js'];
self.addEventListener('install',e=>{
  e.waitUntil((async()=>{
    const c=await caches.open(V);
    await c.addAll(['./','./index.html','./manifest.webmanifest','./castelo-icon-192.png','./castelo-icon-512.png']).catch(()=>{});
    await Promise.all(CDN.map(u=>fetch(u,{mode:'no-cors'}).then(r=>c.put(u,r)).catch(()=>{})));
    self.skipWaiting();
  })());
});
self.addEventListener('activate',e=>{e.waitUntil((async()=>{for(const k of await caches.keys())if(k!==V)await caches.delete(k);await self.clients.claim()})())});
self.addEventListener('fetch',e=>{
  const q=e.request;if(q.method!=='GET')return;
  e.respondWith((async()=>{
    const c=await caches.open(V),hit=await c.match(q,{ignoreSearch:q.mode==='navigate'});
    const rede=fetch(q).then(r=>{if(r&&(r.ok||r.type==='opaque'))c.put(q,r.clone());return r}).catch(()=>null);
    if(hit){e.waitUntil(rede);return hit}
    const r=await rede;
    return r||(q.mode==='navigate'?await c.match('./index.html'):Response.error());
  })());
});
