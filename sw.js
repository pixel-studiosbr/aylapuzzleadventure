// Cache isolado por caminho do PWA; não interfere nos outros jogos Pixel.
const PREFIX='pixel-ayla-puzzle:'+self.registration.scope+':';
const CACHE=PREFIX+'v2-release';
const ROOT=new URL('./',self.registration.scope);
const ASSETS=["./index.html", "./manifest.webmanifest", "./pixel-sdk.js", "./ayla-menu-sprite.png", "./menuWide.webp", "./menuTall.webp", "./icons/icon-192.png", "./icons/icon-512.png", "./icons/maskable-512.png", "./icons/apple-touch-icon.png"].map(p=>new URL(p,ROOT).href);
const INDEX=new URL('index.html',ROOT).href;
self.addEventListener('install',event=>{event.waitUntil((async()=>{const c=await caches.open(CACHE);await c.addAll(ASSETS.map(url=>new Request(url,{cache:'reload'})));})());});
self.addEventListener('activate',event=>{event.waitUntil((async()=>{for(const k of await caches.keys())if(k.startsWith(PREFIX)&&k!==CACHE)await caches.delete(k);await self.clients.claim();})());});
self.addEventListener('fetch',event=>{const r=event.request,u=new URL(r.url);if(r.method!=='GET'||u.origin!==ROOT.origin||!u.pathname.startsWith(ROOT.pathname))return;
 if(r.mode==='navigate'&&(u.pathname===ROOT.pathname||u.pathname===new URL(INDEX).pathname)){event.respondWith((async()=>{const c=await caches.open(CACHE);return (await c.match(INDEX))||fetch(r);})());return;}
 if(!ASSETS.includes(u.href))return;
 event.respondWith((async()=>{const c=await caches.open(CACHE);return (await c.match(r))||fetch(r);})());
});
