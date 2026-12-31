/* ENFOQUE 2027 · v2.2.0 · Desarrollado por MLF · Secretaría Académica DCFyCCCO */
const CACHE='enfoque-2.2.0';
const BASE=['./','index.html','manifest.webmanifest','icon-192.png','icon-512.png','apple-touch-icon.png'];
// se instala y toma el control enseguida: la gente no tiene que tocar nada para actualizar
self.addEventListener('install',()=>self.skipWaiting());
self.addEventListener('activate',e=>{ e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(n=>/^enfoque-/i.test(n)&&n!==CACHE).map(n=>caches.delete(n)))).then(()=>self.clients.claim()));
  caches.open(CACHE).then(c=>Promise.allSettled(BASE.map(u=>c.add(new Request(u,{cache:'reload'}))))); });
self.addEventListener('message',e=>{ if(e.data==='skip') self.skipWaiting(); });
self.addEventListener('fetch',e=>{
  const r=e.request; if(r.method!=='GET') return; const u=new URL(r.url);
  const propio=u.origin===location.origin, letra=/fonts\.(googleapis|gstatic)\.com$/.test(u.hostname); if(!propio&&!letra) return;
  const guardar=x=>{ if(x&&(x.ok||x.type==='opaque')){ const c=x.clone(); caches.open(CACHE).then(k=>k.put(r,c)); } return x; };
  // la app: primero internet (para tener siempre la última), y si no hay señal, lo guardado
  if(propio) e.respondWith(fetch(r).then(guardar).catch(()=>caches.match(r,{ignoreSearch:true}).then(m=>m||(r.mode==='navigate'?caches.match('index.html'):Response.error()))));
  else e.respondWith(caches.match(r).then(m=>m||fetch(r).then(guardar)));
});
