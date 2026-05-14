// ============================================================
//  JoLearn — Service Worker
//  Strategy:
//    • App shell (HTML/CSS/JS/icons) → Cache First, network fallback
//    • Audio (.wav) → Cache First, network fallback, silent fail offline
//    • Google Fonts → Stale-While-Revalidate
//    • Everything else → Network First, cache fallback
// ============================================================

const CACHE_VERSION  = 'jolearn-v2';
const FONT_CACHE     = 'jolearn-fonts-v2';
const AUDIO_CACHE    = 'jolearn-audio-v2';

// ── App Shell — always precached on install ───────────────
const SHELL_ASSETS = [
  './',
  './index.html',
  './css/style.css',
  './js/i18n.js',
  './js/theme.js',
  './js/data.js',
  './js/audio.js',
  './js/game.js',
  './js/section-read.js',
  './js/section-circle.js',
  './js/section-match.js',
  './js/sections.js',
  './manifest.json',
  './icons/icon-192x192.png',
  './icons/icon-512x512.png',
];

// ── Audio assets — precached on install ──────────────────
const AUDIO_ASSETS = [
  // Arabic letters
  'Audio/Arabic/Letters/alif.wav',
  'Audio/Arabic/Letters/ayn.wav',
  'Audio/Arabic/Letters/ba.wav',
  'Audio/Arabic/Letters/daad.wav',
  'Audio/Arabic/Letters/daal.wav',
  'Audio/Arabic/Letters/fa.wav',
  'Audio/Arabic/Letters/ghayn.wav',
  'Audio/Arabic/Letters/ha.wav',
  'Audio/Arabic/Letters/hha.wav',
  'Audio/Arabic/Letters/jiim.wav',
  'Audio/Arabic/Letters/kaf.wav',
  'Audio/Arabic/Letters/kha.wav',
  'Audio/Arabic/Letters/lam.wav',
  'Audio/Arabic/Letters/miim.wav',
  'Audio/Arabic/Letters/nuun.wav',
  'Audio/Arabic/Letters/qaf.wav',
  'Audio/Arabic/Letters/ra.wav',
  'Audio/Arabic/Letters/saad.wav',
  'Audio/Arabic/Letters/shiin.wav',
  'Audio/Arabic/Letters/siin.wav',
  'Audio/Arabic/Letters/ta.wav',
  'Audio/Arabic/Letters/taa.wav',
  'Audio/Arabic/Letters/tha.wav',
  'Audio/Arabic/Letters/thaa.wav',
  'Audio/Arabic/Letters/thaal.wav',
  'Audio/Arabic/Letters/waw.wav',
  'Audio/Arabic/Letters/ya.wav',
  'Audio/Arabic/Letters/zay.wav',
  // English letters
  'Audio/English/Letters/A.wav',
  'Audio/English/Letters/B.wav',
  'Audio/English/Letters/C.wav',
  'Audio/English/Letters/D.wav',
  'Audio/English/Letters/E.wav',
  'Audio/English/Letters/F.wav',
  'Audio/English/Letters/G.wav',
  'Audio/English/Letters/H.wav',
  'Audio/English/Letters/I.wav',
  'Audio/English/Letters/J.wav',
  'Audio/English/Letters/K.wav',
  'Audio/English/Letters/L.wav',
  'Audio/English/Letters/M.wav',
  'Audio/English/Letters/N.wav',
  'Audio/English/Letters/O.wav',
  'Audio/English/Letters/P.wav',
  'Audio/English/Letters/Q.wav',
  'Audio/English/Letters/R.wav',
  'Audio/English/Letters/S.wav',
  'Audio/English/Letters/T.wav',
  'Audio/English/Letters/U.wav',
  'Audio/English/Letters/V.wav',
  'Audio/English/Letters/W.wav',
  'Audio/English/Letters/X.wav',
  'Audio/English/Letters/Y.wav',
  'Audio/English/Letters/Z.wav',
  // Numbers
  'Audio/Math/Numbers/number_0.wav',
  'Audio/Math/Numbers/number_1.wav',
  'Audio/Math/Numbers/number_2.wav',
  'Audio/Math/Numbers/number_3.wav',
  'Audio/Math/Numbers/number_4.wav',
  'Audio/Math/Numbers/number_5.wav',
  'Audio/Math/Numbers/number_6.wav',
  'Audio/Math/Numbers/number_7.wav',
  'Audio/Math/Numbers/number_8.wav',
  'Audio/Math/Numbers/number_9.wav',
  'Audio/Math/Numbers/number_10.wav',
  // SFX
  'Audio/SFX/click.wav',
  'Audio/SFX/complete.wav',
  'Audio/SFX/correct.wav',
  'Audio/SFX/incorrect.wav',
];

// ─────────────────────────────────────────────────────────
//  INSTALL — precache shell + audio
// ─────────────────────────────────────────────────────────
self.addEventListener('install', event => {
  event.waitUntil(
    Promise.all([
      // Shell cache
      caches.open(CACHE_VERSION).then(cache => {
        console.log('[SW] Precaching app shell');
        return cache.addAll(SHELL_ASSETS);
      }),
      // Audio cache — use individual try-catch so missing files don't block
      caches.open(AUDIO_CACHE).then(async cache => {
        console.log('[SW] Precaching audio assets');
        const results = await Promise.allSettled(
          AUDIO_ASSETS.map(url =>
            fetch(url).then(res => {
              // Only cache non-empty responses (skip placeholder 0-byte files)
              if (res.ok && res.headers.get('content-length') !== '0') {
                return cache.put(url, res);
              }
            }).catch(() => { /* skip missing */ })
          )
        );
        const ok = results.filter(r => r.status === 'fulfilled').length;
        console.log(`[SW] Audio cache: ${ok}/${AUDIO_ASSETS.length} assets cached`);
      })
    ]).then(() => self.skipWaiting())
  );
});

// ─────────────────────────────────────────────────────────
//  ACTIVATE — delete old caches
// ─────────────────────────────────────────────────────────
self.addEventListener('activate', event => {
  const KNOWN_CACHES = [CACHE_VERSION, FONT_CACHE, AUDIO_CACHE];
  event.waitUntil(
    caches.keys().then(keys =>
      Promise.all(
        keys
          .filter(k => !KNOWN_CACHES.includes(k))
          .map(k => { console.log('[SW] Deleting old cache:', k); return caches.delete(k); })
      )
    ).then(() => self.clients.claim())
  );
});

// ─────────────────────────────────────────────────────────
//  FETCH — routing logic
// ─────────────────────────────────────────────────────────
self.addEventListener('fetch', event => {
  const url = new URL(event.request.url);

  // ── Google Fonts → Stale-While-Revalidate ────────────
  if (url.hostname === 'fonts.googleapis.com' || url.hostname === 'fonts.gstatic.com') {
    event.respondWith(staleWhileRevalidate(event.request, FONT_CACHE));
    return;
  }

  // ── Audio files → Cache First, silent fail ───────────
  if (url.pathname.includes('/Audio/') && url.pathname.endsWith('.wav')) {
    event.respondWith(cacheFirstAudio(event.request));
    return;
  }

  // ── App shell & static assets → Cache First ──────────
  if (
    url.pathname.endsWith('.html') ||
    url.pathname.endsWith('.css')  ||
    url.pathname.endsWith('.js')   ||
    url.pathname.endsWith('.png')  ||
    url.pathname.endsWith('.json') ||
    url.pathname === '/' ||
    url.pathname.endsWith('/')
  ) {
    event.respondWith(cacheFirst(event.request, CACHE_VERSION));
    return;
  }

  // ── Everything else → Network First ──────────────────
  event.respondWith(networkFirst(event.request, CACHE_VERSION));
});

// ─────────────────────────────────────────────────────────
//  Strategy helpers
// ─────────────────────────────────────────────────────────

/** Cache First: serve from cache, fall back to network and update cache */
async function cacheFirst(request, cacheName) {
  const cache    = await caches.open(cacheName);
  const cached   = await cache.match(request);
  if (cached) return cached;

  try {
    const response = await fetch(request);
    if (response.ok) cache.put(request, response.clone());
    return response;
  } catch {
    // Offline and not cached — return minimal offline response
    return new Response('<h1>JoLearn is offline</h1><p>Please reconnect to load the app.</p>', {
      headers: { 'Content-Type': 'text/html' }
    });
  }
}

/** Cache First for audio — silently return empty 200 if missing offline */
async function cacheFirstAudio(request) {
  const cache  = await caches.open(AUDIO_CACHE);
  const cached = await cache.match(request);
  if (cached) return cached;

  try {
    const response = await fetch(request);
    if (response.ok) {
      cache.put(request, response.clone());
    }
    return response;
  } catch {
    // Offline + not cached → return empty audio (game uses synth fallback)
    return new Response(new ArrayBuffer(0), {
      status: 200,
      headers: { 'Content-Type': 'audio/wav' }
    });
  }
}

/** Stale-While-Revalidate: serve cache immediately, update in background */
async function staleWhileRevalidate(request, cacheName) {
  const cache      = await caches.open(cacheName);
  const cached     = await cache.match(request);
  const networkFetch = fetch(request).then(response => {
    if (response.ok) cache.put(request, response.clone());
    return response;
  }).catch(() => null);

  return cached || await networkFetch || new Response('', { status: 503 });
}

/** Network First: try network, fall back to cache */
async function networkFirst(request, cacheName) {
  const cache = await caches.open(cacheName);
  try {
    const response = await fetch(request);
    if (response.ok) cache.put(request, response.clone());
    return response;
  } catch {
    const cached = await cache.match(request);
    return cached || new Response('', { status: 503 });
  }
}

// ─────────────────────────────────────────────────────────
//  MESSAGE — handle skip-waiting from client
// ─────────────────────────────────────────────────────────
self.addEventListener('message', event => {
  if (event.data?.type === 'SKIP_WAITING') {
    self.skipWaiting();
  }
});
