// Pixel Ayla: cache isolado por escopo, atualizacao imediata e fallback offline.
const PREFIX='pixel-ayla-puzzle:'+self.registration.scope+':';
const CACHE=PREFIX+'v7-musicas1';
const ROOT=new URL('./',self.registration.scope);
const INDEX=new URL('index.html',ROOT).href;
const SDK=new URL('pixel-sdk.js',ROOT).href;
const VERSIONED=new URL('pixel-sdk.js?v=2.2.1-loginfix1',ROOT).href;
const ASSETS=['./index.html','./manifest.webmanifest','./pixel-sdk.js','./pixel-sdk.js?v=2.2.1-loginfix1','./ayla-menu-sprite.png','./menuWide.webp','./menuTall.webp','./icons/icon-192.png','./icons/icon-512.png','./icons/maskable-512.png','./icons/apple-touch-icon.png'].map(p=>new URL(p,ROOT).href);
const MUSIC=['./music/wooden-floor.mp3', './music/bossa-and-joy.mp3', './music/supermart.mp3', './music/easy-peasy.mp3', './music/beach-town.mp3', './music/lying-on-mat.mp3', './music/my-farm.mp3'].map(p=>new URL(p,ROOT).href);
self.addEventListener('install',event=>event.waitUntil((async()=>{
 const c=await caches.open(CACHE);
 await c.addAll(ASSETS.map(url=>new Request(url,{cache:'reload'})));
 await Promise.allSettled(MUSIC.map(url=>c.add(new Request(url,{cache:'reload'}))));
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
async function musicResponse(r){
 const c=await caches.open(CACHE),cached=await c.match(r.url),range=r.headers.get('range');
 if(cached){
  if(!range)return cached;
  const match=/^bytes=(\d*)-(\d*)$/i.exec(range);
  if(match&&(match[1]||match[2])){
   const bytes=await cached.arrayBuffer(),total=bytes.byteLength;
   let start=match[1]?Number(match[1]):Math.max(0,total-Number(match[2]));
   let end=match[1]&&match[2]?Math.min(total-1,Number(match[2])):total-1;
   if(start>=total||end<start)return new Response(null,{status:416,headers:{'Content-Range':'bytes */'+total}});
   return new Response(bytes.slice(start,end+1),{status:206,headers:{'Content-Type':'audio/mpeg','Accept-Ranges':'bytes','Content-Range':`bytes ${start}-${end}/${total}`,'Content-Length':String(end-start+1)}});
  }
 }
 const res=await fetch(r);
 if(res.ok&&res.status===200&&!range){try{await c.put(r.url,res.clone())}catch(e){}}
 return res;
}
self.addEventListener('fetch',event=>{
 const r=event.request,u=new URL(r.url);
 if(r.method!=='GET'||u.origin!==ROOT.origin||!u.pathname.startsWith(ROOT.pathname))return;
 if(r.mode==='navigate'&&(u.pathname===ROOT.pathname||u.pathname===new URL(INDEX).pathname)){event.respondWith(networkFirst(r,INDEX));return;}
 if(u.href===SDK||u.href===VERSIONED){event.respondWith(networkFirst(r,u.href));return;}
 if(MUSIC.includes(u.href)){event.respondWith(musicResponse(r));return;}
 if(!ASSETS.includes(u.href))return;
 event.respondWith((async()=>{const c=await caches.open(CACHE);return (await c.match(r))||fetch(r)})());
});
