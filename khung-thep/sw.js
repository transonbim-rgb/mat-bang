// Co mang thi lay ban moi, mat mang (hoac cho qua 4 giay) thi dung ban da luu tren may
const KHO='khung-thep-5f925b9ec8',TEP=['./','app.bin','icon-192.png'];
self.addEventListener('install',e=>e.waitUntil(caches.open(KHO).then(c=>c.addAll(TEP.map(t=>new Request(t,{cache:'reload'})))).then(()=>self.skipWaiting())));
// Kho dung chung cho ca ten mien github.io: chi don kho cua app nay
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x.startsWith('khung-thep-')&&x!==KHO).map(x=>caches.delete(x)))).then(()=>self.clients.claim())));
self.addEventListener('fetch',e=>{const u=new URL(e.request.url);if(e.request.method!=='GET'||u.origin!==location.origin)return;
  e.respondWith((async()=>{const c=await caches.open(KHO),cu=()=>c.match(e.request,{ignoreSearch:true});
    try{const r=await fetch(e.request,{cache:'no-cache',signal:AbortSignal.timeout?.(4000)});if(r.ok)return r;return await cu()||r}
    catch(x){const r=await cu();if(r)return r;return fetch(e.request)}})())});
