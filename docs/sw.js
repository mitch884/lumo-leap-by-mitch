// Keeps the game playable offline. Change VERSION whenever a file changes.
const VERSION='lumo-febe9ef6b0';
const FILES=[
 "./",
 "fonts/lilita-one-latin-400-normal.woff2",
 "fonts/nunito-latin-700-normal.woff2",
 "fonts/nunito-latin-900-normal.woff2",
 "icons/icon-180.png",
 "icons/icon-192.png",
 "icons/icon-512.png",
 "manifest.webmanifest",
 "vendor/addons/environments/RoomEnvironment.js",
 "vendor/addons/postprocessing/EffectComposer.js",
 "vendor/addons/postprocessing/MaskPass.js",
 "vendor/addons/postprocessing/OutputPass.js",
 "vendor/addons/postprocessing/Pass.js",
 "vendor/addons/postprocessing/RenderPass.js",
 "vendor/addons/postprocessing/ShaderPass.js",
 "vendor/addons/postprocessing/UnrealBloomPass.js",
 "vendor/addons/shaders/CopyShader.js",
 "vendor/addons/shaders/LuminosityHighPassShader.js",
 "vendor/addons/shaders/OutputShader.js",
 "vendor/addons/utils/BufferGeometryUtils.js",
 "vendor/supabase.js",
 "vendor/three.module.min.js"
];
self.addEventListener('install',e=>e.waitUntil(caches.open(VERSION).then(c=>c.addAll(FILES.map(f=>new Request(f,{cache:'reload'})))).then(()=>self.skipWaiting())));
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(n=>n.startsWith('lumo-')&&n!==VERSION).map(n=>caches.delete(n)))).then(()=>self.clients.claim())));
self.addEventListener('fetch',e=>{
  if(e.request.method!=='GET'||new URL(e.request.url).origin!==location.origin)return;
  if(e.request.mode==='navigate')e.respondWith(fetch(e.request).then(r=>{if(r.ok){const k=r.clone();e.waitUntil(caches.open(VERSION).then(c=>c.put('./',k)))}return r}).catch(()=>caches.match('./')));
  else e.respondWith(caches.open(VERSION).then(c=>c.match(e.request)).then(r=>r||fetch(e.request)));
});
