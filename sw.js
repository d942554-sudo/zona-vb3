const C='vb3-v5',F=['./','index.html','map.json','manifest.json','icon-192.png','icon-512.png','apple-touch-icon.png','maplibre-gl-csp.js','maplibre-gl-csp-worker.js','maplibre-gl.css','glyphs.json'];
self.addEventListener('install',e=>{e.waitUntil(caches.open(C).then(c=>c.addAll(F)));self.skipWaiting()});
self.addEventListener('activate',e=>{e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x!=C&&x!='vb3-tiles').map(x=>caches.delete(x)))).then(()=>self.clients.claim()))});
const fromCache=r=>caches.match(r,{ignoreSearch:true}).then(m=>m||(r.mode=='navigate'?caches.match('index.html'):undefined));
self.addEventListener('fetch',e=>{const r=e.request;if(r.method!='GET'||!/^https?:/.test(r.url))return;
 const u=new URL(r.url);if(u.origin!=location.origin){if(u.hostname=='tiles.openfreemap.org'&&/\.pbf$/.test(u.pathname))e.respondWith(caches.open('vb3-tiles').then(c=>c.match(r).then(m=>m||fetch(r).then(res=>{if(res.ok)c.put(r,res.clone());return res}))));return}
 e.respondWith(new Promise(ok=>{let done=false;const fin=x=>{if(!done&&x){done=true;ok(x)}};
  const t=setTimeout(()=>fromCache(r).then(fin),3500);
  fetch(r).then(res=>{clearTimeout(t);if(res&&(res.ok||res.type=='opaque')){const c=res.clone();caches.open(C).then(x=>x.put(r,c))}fin(res)})
   .catch(()=>{clearTimeout(t);fromCache(r).then(m=>{if(m)fin(m);else{done=true;ok(Response.error())}})})}))});
