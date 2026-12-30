/* ouvre la page gardée dans le téléphone, puis cherche une version plus récente pour la prochaine ouverture */
const C='cardio-329';
self.addEventListener('install',e=>{e.waitUntil(caches.open(C).then(c=>c.add('./')));self.skipWaiting()});
self.addEventListener('activate',e=>e.waitUntil(clients.claim()));
self.addEventListener('fetch',e=>{
 const u=new URL(e.request.url);if(e.request.method!=='GET'||u.origin!==location.origin)return;
 const cle=e.request.mode==='navigate'?'./':e.request,neuf=fetch(e.request.mode==='navigate'?new Request('./',{cache:'no-cache'}):e.request).then(async r=>{if(r.ok)await (await caches.open(C)).put(cle,r.clone());return r});
 e.respondWith(caches.match(cle).then(r=>{if(r){e.waitUntil(neuf.catch(()=>{}));return r}return neuf}));
});
