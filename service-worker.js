const CACHE_NAME = 'playhub-v1';
const OFFLINE_URL = '/offline.html';
const CORE_ASSETS = [
  '/', '/index.html', '/online.html', '/offline.html',
  '/index.css', '/online.css', '/offline.css',
  '/index.js', '/online.js', '/offline.js',
  '/pwa-install.js', '/manifest.json'
];

self.addEventListener('install', (event) => {
  event.waitUntil((async () => {
    const cache = await caches.open(CACHE_NAME);
    await cache.addAll(CORE_ASSETS);
    await self.skipWaiting();
  })());
});

self.addEventListener('activate', (event) => {
  event.waitUntil((async () => {
    const keys = await caches.keys();
    await Promise.all(keys.filter(k => k !== CACHE_NAME).map(k => caches.delete(k)));
    await self.clients.claim();
  })());
});

// Network-first for pages and JSON; cache-first for icons/images
self.addEventListener('fetch', (event) => {
  const { request } = event;
  const url = new URL(request.url);

  if (request.method !== 'GET') return;

  if (url.pathname.endsWith('.json') || url.pathname.endsWith('.html') || url.pathname === '/' ) {
    event.respondWith(networkFirst(request));
    return;
  }
  if (request.destination === 'image' || url.pathname.startsWith('/offlineicon/') ) {
    event.respondWith(cacheFirst(request));
    return;
  }
  event.respondWith(networkFirst(request));
});

async function networkFirst(request){
  const cache = await caches.open(CACHE_NAME);
  try {
    const fresh = await fetch(request);
    if (fresh && fresh.ok) cache.put(request, fresh.clone());
    return fresh;
  } catch {
    const cached = await cache.match(request);
    if (cached) return cached;
    if (request.mode === 'navigate') return cache.match(OFFLINE_URL);
    throw new Error('Network error and no cache');
  }
}
async function cacheFirst(request){
  const cache = await caches.open(CACHE_NAME);
  const cached = await cache.match(request);
  if (cached) return cached;
  const fresh = await fetch(request);
  if (fresh && fresh.ok) cache.put(request, fresh.clone());
  return fresh;
}

