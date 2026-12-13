// Pixel Ayla: cache isolado por escopo, atualizacao imediata e fallback offline.
const PREFIX='pixel-ayla-puzzle:'+self.registration.scope+':';
const CACHE=PREFIX+'v3-loginfix1';
const ROOT=new URL('./',self.registration.scope);
const INDEX=new URL('index.html',ROOT).href;
const SDK=new URL('pixel-sdk.js',ROOT).href;
const VERSIONED=new URL('pixel-sdk.js?v=2.2.1-loginfix1',ROOT).href;
const ASSETS=['./index.html','./manifest.webmanifest','./pixel-sdk.js','./pixel-sdk.js?v=2.2.1-loginfix1','./ayla-menu-sprite.png','./menuWide.webp','./menuTall.webp','./icons/icon-192.png','./icons/icon-512.png','./icons/maskable-512.png','./icons/apple-touch-icon.png'].map(p=>new URL(p,ROOT).href);
self.addEventListener('install',event=>event.waitUntil((async()=>{
 const c=await caches.open(CACHE);
 await c.addAll(ASSETS.map(url=>new Request(url,{cache:'reload'})));
 await self.skipWaiting();
})()));
self.addEventListener('activate',event=>event.waitUntil((async()=>{
 for(const k of await caches.keys())if(k.startsWith(PREFIX)&&k!==CACHE)await caches.delete(k);
 await self.clients.claim();
})()));
async function networkFirst(request,key){
 const c=await caches.open(CACHE);
 try{const res=await fetch(request,{cache:'no-cache'});if(res.ok){try{await c.put(key,res.clone())}catch(e){}return res;}return (await c.match(key))||res;}
 catch(e){const old=await c.match(key);if(old)return old;throw e;}
}
self.addEventListener('fetch',event=>{
 const r=event.request,u=new URL(r.url);
 if(r.method!=='GET'||u.origin!==ROOT.origin||!u.pathname.startsWith(ROOT.pathname))return;
 if(r.mode==='navigate'&&(u.pathname===ROOT.pathname||u.pathname===new URL(INDEX).pathname)){event.respondWith(networkFirst(r,INDEX));return;}
 if(u.href===SDK||u.href===VERSIONED){event.respondWith(networkFirst(r,u.href));return;}
 if(!ASSETS.includes(u.href))return;
 event.respondWith((async()=>{const c=await caches.open(CACHE);return (await c.match(r))||fetch(r)})());
});
