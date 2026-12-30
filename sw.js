const CACHE='fitness-challenge-v10';
const FILES=['./','./index.html','./manifest.webmanifest','./icon-192.png','./icon-512.png','./challenge-background.jpg'];
self.addEventListener('install',event=>{
  self.skipWaiting();
  event.waitUntil(caches.open(CACHE).then(cache=>cache.addAll(FILES)));
});
self.addEventListener('activate',event=>event.waitUntil((async()=>{
  const keys=await caches.keys();
  await Promise.all(keys.filter(key=>key.startsWith('fitness-challenge-')&&key!==CACHE).map(key=>caches.delete(key)));
  await self.clients.claim();
})()));
self.addEventListener('fetch',event=>{
  const request=event.request;
  const url=new URL(request.url);
  if(url.origin!==location.origin||request.method!=='GET')return;
  if(url.pathname.startsWith('/api/')){
    event.respondWith(fetch(request));
    return;
  }
  // Always check the network for the app HTML so new deployments are not hidden by stale Safari caches.
  if(request.mode==='navigate'||url.pathname.endsWith('/index.html')||url.pathname==='/'){
    event.respondWith(fetch(request,{cache:'no-store'}).then(response=>{
      if(response.ok){const copy=response.clone();caches.open(CACHE).then(cache=>cache.put('./index.html',copy));}
      return response;
    }).catch(()=>caches.match('./index.html')));
    return;
  }
  event.respondWith(caches.match(request).then(cached=>cached||fetch(request).then(response=>{
    if(response.ok){const copy=response.clone();caches.open(CACHE).then(cache=>cache.put(request,copy));}
    return response;
  })));
});
