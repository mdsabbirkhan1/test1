// Service Worker for Tools Hub PWA
// Provides offline functionality, caching, and background sync

const CACHE_NAME = 'tools-hub-v1';
const STATIC_CACHE_NAME = 'tools-hub-static-v1';
const DYNAMIC_CACHE_NAME = 'tools-hub-dynamic-v1';

// Files to cache immediately
const STATIC_ASSETS = [
    '/',
    '/index.html',
    '/styles.css',
    '/js/app.js',
    '/js/tools.js',
    '/js/categories.js',
    '/manifest.json',
    // External resources
    'https://cdnjs.cloudflare.com/ajax/libs/font-awesome/6.5.1/css/all.min.css',
    'https://fonts.googleapis.com/css2?family=Inter:wght@300;400;500;600;700&display=swap'
];

// Files to cache dynamically
const DYNAMIC_ASSETS = [
    '/tools',
    '/favicon.ico'
];

// Install event - cache static assets
self.addEventListener('install', (event) => {
    console.log('Service Worker installing...');
    
    event.waitUntil(
        caches.open(STATIC_CACHE_NAME)
            .then((cache) => {
                console.log('Caching static assets...');
                return cache.addAll(STATIC_ASSETS);
            })
            .then(() => {
                console.log('Static assets cached successfully');
                return self.skipWaiting();
            })
            .catch((error) => {
                console.error('Failed to cache static assets:', error);
            })
    );
});

// Activate event - clean up old caches
self.addEventListener('activate', (event) => {
    console.log('Service Worker activating...');
    
    event.waitUntil(
        caches.keys()
            .then((cacheNames) => {
                return Promise.all(
                    cacheNames.map((cacheName) => {
                        if (cacheName !== STATIC_CACHE_NAME && 
                            cacheName !== DYNAMIC_CACHE_NAME) {
                            console.log('Deleting old cache:', cacheName);
                            return caches.delete(cacheName);
                        }
                    })
                );
            })
            .then(() => {
                console.log('Service Worker activated');
                return self.clients.claim();
            })
    );
});

// Fetch event - serve from cache or network
self.addEventListener('fetch', (event) => {
    const { request } = event;
    const url = new URL(request.url);
    
    // Skip non-GET requests
    if (request.method !== 'GET') {
        return;
    }
    
    // Skip cross-origin requests (except for fonts and CDN resources)
    if (url.origin !== location.origin && 
        !url.hostname.includes('cdnjs.cloudflare.com') && 
        !url.hostname.includes('fonts.googleapis.com') &&
        !url.hostname.includes('fonts.gstatic.com')) {
        return;
    }
    
    event.respondWith(
        cacheFirst(request)
            .catch(() => networkFirst(request))
            .catch(() => fallbackResponse(request))
    );
});

// Cache first strategy - for static assets
async function cacheFirst(request) {
    const cachedResponse = await caches.match(request);
    
    if (cachedResponse) {
        // Update cache in background if needed
        updateCacheInBackground(request);
        return cachedResponse;
    }
    
    throw new Error('Not in cache');
}

// Network first strategy - for dynamic content
async function networkFirst(request) {
    try {
        const networkResponse = await fetch(request);
        
        // Cache successful responses
        if (networkResponse.ok) {
            const cache = await caches.open(DYNAMIC_CACHE_NAME);
            cache.put(request, networkResponse.clone());
        }
        
        return networkResponse;
    } catch (error) {
        // Try to serve from cache if network fails
        const cachedResponse = await caches.match(request);
        if (cachedResponse) {
            return cachedResponse;
        }
        
        throw error;
    }
}

// Update cache in background
async function updateCacheInBackground(request) {
    try {
        const networkResponse = await fetch(request);
        if (networkResponse.ok) {
            const cache = await caches.open(STATIC_CACHE_NAME);
            cache.put(request, networkResponse.clone());
        }
    } catch (error) {
        // Silently fail - we already have cached version
        console.log('Background cache update failed:', error);
    }
}

// Fallback response for offline scenarios
function fallbackResponse(request) {
    const url = new URL(request.url);
    
    // Fallback for HTML pages
    if (request.headers.get('accept').includes('text/html')) {
        return caches.match('/index.html');
    }
    
    // Fallback for images
    if (request.headers.get('accept').includes('image')) {
        return new Response(
            '<svg xmlns="http://www.w3.org/2000/svg" width="200" height="200" viewBox="0 0 200 200"><rect width="200" height="200" fill="#f1f5f9"/><text x="100" y="100" text-anchor="middle" fill="#64748b" font-family="Inter, sans-serif" font-size="14">Image not available</text></svg>',
            {
                headers: {
                    'Content-Type': 'image/svg+xml',
                    'Cache-Control': 'no-cache'
                }
            }
        );
    }
    
    // Generic fallback
    return new Response('Content not available offline', {
        status: 503,
        statusText: 'Service Unavailable',
        headers: {
            'Content-Type': 'text/plain'
        }
    });
}

// Background sync for tool usage tracking
self.addEventListener('sync', (event) => {
    if (event.tag === 'tool-usage-sync') {
        event.waitUntil(syncToolUsage());
    }
});

// Sync tool usage data when online
async function syncToolUsage() {
    try {
        // Get pending usage data from IndexedDB or localStorage
        const pendingUsage = await getPendingUsageData();
        
        if (pendingUsage && pendingUsage.length > 0) {
            // Send to analytics service (implement your own endpoint)
            // await sendUsageData(pendingUsage);
            
            // Clear pending data after successful sync
            await clearPendingUsageData();
        }
    } catch (error) {
        console.error('Failed to sync tool usage:', error);
    }
}

// Get pending usage data (placeholder implementation)
async function getPendingUsageData() {
    // Implement your own logic to get pending usage data
    return [];
}

// Clear pending usage data (placeholder implementation)
async function clearPendingUsageData() {
    // Implement your own logic to clear pending usage data
}

// Handle push notifications (for future use)
self.addEventListener('push', (event) => {
    if (!event.data) return;
    
    const options = {
        body: event.data.text(),
        icon: '/icons/icon-192x192.png',
        badge: '/icons/icon-96x96.png',
        vibrate: [200, 100, 200],
        data: {
            url: '/'
        },
        actions: [
            {
                action: 'open',
                title: 'Open App',
                icon: '/icons/icon-192x192.png'
            },
            {
                action: 'close',
                title: 'Close',
                icon: '/icons/icon-192x192.png'
            }
        ]
    };
    
    event.waitUntil(
        self.registration.showNotification('Tools Hub', options)
    );
});

// Handle notification clicks
self.addEventListener('notificationclick', (event) => {
    event.notification.close();
    
    if (event.action === 'open' || !event.action) {
        event.waitUntil(
            clients.openWindow(event.notification.data.url || '/')
        );
    }
});

// Handle app updates
self.addEventListener('message', (event) => {
    if (event.data && event.data.type === 'SKIP_WAITING') {
        self.skipWaiting();
    }
});

// Periodic background sync (for future use)
self.addEventListener('periodicsync', (event) => {
    if (event.tag === 'update-tools') {
        event.waitUntil(updateToolsCache());
    }
});

// Update tools cache periodically
async function updateToolsCache() {
    try {
        // Fetch latest tools data
        // const response = await fetch('/api/tools');
        // const tools = await response.json();
        
        // Update cache with new data
        // const cache = await caches.open(DYNAMIC_CACHE_NAME);
        // await cache.put('/api/tools', new Response(JSON.stringify(tools)));
        
        console.log('Tools cache updated');
    } catch (error) {
        console.error('Failed to update tools cache:', error);
    }
}

// Log service worker events
console.log('Service Worker script loaded');

// Handle unhandled promise rejections
self.addEventListener('unhandledrejection', (event) => {
    console.error('Unhandled promise rejection in Service Worker:', event.reason);
});

// Handle errors
self.addEventListener('error', (event) => {
    console.error('Service Worker error:', event.error);
});