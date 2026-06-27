// ============================================================
//  JoLearn — Service Worker  v3
// ============================================================
const CACHE_VERSION = 'jolearn-v1.0.3';
const FONT_CACHE    = 'jolearn-fonts-v1.0.3';
const AUDIO_CACHE   = 'jolearn-audio-v1.0.3';

const SHELL_ASSETS = [
  './', './index.html', './css/style.css', './manifest.json',
  './js/i18n.js','./js/theme.js','./js/data.js','./js/audio.js',
  './js/game.js','./js/section-read.js','./js/section-circle.js',
  './js/section-match.js','./js/sections.js',
    './icons/icon-192x192.png', './icons/icon-512x512.png','./fonts/AlphaFridgeMagnets.ttf',
];

const AUDIO_ASSETS = [
  ...['alif','ayn','ba','daad','daal','fa','ghayn','ha','hha','jiim','kaf','kha',
      'lam','miim','nuun','qaf','ra','saad','shiin','siin','ta','taa','tha','thaa',
      'thaal','waw','ya','zay'].map(n=>`Audio/Arabic/Letters/${n}.wav`),
  ...['A','B','C','D','E','F','G','H','I','J','K','L','M','N','O','P','Q','R',
      'S','T','U','V','W','X','Y','Z'].map(l=>`Audio/English/Letters/${l}.wav`),
  ...[0,1,2,3,4,5,6,7,8,9,10].map(n=>`Audio/Math/Numbers/number_${n}.wav`),
  'Audio/SFX/click.wav','Audio/SFX/complete.wav',
  'Audio/SFX/correct.wav','Audio/SFX/incorrect.wav',
];

self.addEventListener('install', event => {
  event.waitUntil(Promise.all([
    caches.open(CACHE_VERSION).then(c => c.addAll(SHELL_ASSETS)),
    caches.open(AUDIO_CACHE).then(async c => {
      const results = await Promise.allSettled(
        AUDIO_ASSETS.map(url =>
          fetch(url).then(res => {
            if (res.ok && (res.headers.get('content-length')||'1') !== '0')
              return c.put(url, res);
          }).catch(()=>{})
        )
      );
      const ok = results.filter(r=>r.status==='fulfilled').length;
      console.log(`[SW] Audio cached: ${ok}/${AUDIO_ASSETS.length}`);
    })
  ]).then(()=>self.skipWaiting()));
});

self.addEventListener('activate', event => {
  const KNOWN = [CACHE_VERSION, FONT_CACHE, AUDIO_CACHE];
  event.waitUntil(
    caches.keys()
      .then(keys => Promise.all(keys.filter(k=>!KNOWN.includes(k)).map(k=>caches.delete(k))))
      .then(()=>self.clients.claim())
  );
});

self.addEventListener('fetch', event => {
  const url = new URL(event.request.url);

  // Google Fonts + cdnfonts → stale-while-revalidate
  if (url.hostname==='fonts.googleapis.com'||url.hostname==='fonts.gstatic.com'||url.hostname==='fonts.cdnfonts.com') {
    event.respondWith(staleWhileRevalidate(event.request, FONT_CACHE)); return;
  }
  // Audio → cache first, silent fail offline
  if (url.pathname.includes('/Audio/')&&url.pathname.endsWith('.wav')) {
    event.respondWith(cacheFirstAudio(event.request)); return;
  }
  // Shell → cache first
  if (['.html','.css','.js','.png','.json'].some(e=>url.pathname.endsWith(e))||url.pathname==='/'||url.pathname.endsWith('/')) {
    event.respondWith(cacheFirst(event.request, CACHE_VERSION)); return;
  }
  event.respondWith(networkFirst(event.request, CACHE_VERSION));
});

async function cacheFirst(req, name) {
  const c = await caches.open(name);
  const cached = await c.match(req);
  if (cached) return cached;
  try { const r=await fetch(req); if(r.ok)c.put(req,r.clone()); return r; }
  catch { return new Response('<h1>JoLearn is offline</h1>',{headers:{'Content-Type':'text/html'}}); }
}
async function cacheFirstAudio(req) {
  const c = await caches.open(AUDIO_CACHE);
  const cached = await c.match(req);
  if (cached) return cached;
  try { const r=await fetch(req); if(r.ok)c.put(req,r.clone()); return r; }
  catch { return new Response(new ArrayBuffer(0),{status:200,headers:{'Content-Type':'audio/wav'}}); }
}
async function staleWhileRevalidate(req, name) {
  const c = await caches.open(name);
  const cached = await c.match(req);
  const net = fetch(req).then(r=>{ if(r.ok)c.put(req,r.clone()); return r; }).catch(()=>null);
  return cached || await net || new Response('',{status:503});
}
async function networkFirst(req, name) {
  const c = await caches.open(name);
  try { const r=await fetch(req); if(r.ok)c.put(req,r.clone()); return r; }
  catch { return await c.match(req)||new Response('',{status:503}); }
}

self.addEventListener('message', event => {
  if (event.data?.type==='SKIP_WAITING') self.skipWaiting();
});
