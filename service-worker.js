/**
 * Service Worker for Community Resources Finder
 *
 * Always asks the network first, so visitors see corrected listings as soon as
 * they are published. The saved copy is only used when there is no connection.
 * Map tiles are not saved: OpenStreetMap's tile policy does not allow it.
 */

const CACHE_NAME = 'community-resources-v3';
// Relative paths, so the cache works when the site is served from a
// sub-folder such as /Find-a-Community-Resource-at-the-Library/.
const STATIC_ASSETS = [
    './',
    './index.html',
    './script.js',
    './styles.css',
    './manifest.json',
    './lib/leaflet.js',
    './lib/leaflet.css',
    './lib/qrcode.js',
    './lib/work-sans.css',
    './lib/images/marker-icon.png',
    './lib/images/marker-icon-2x.png',
    './lib/images/marker-shadow.png',
    './assets/images/logo.png'
];

// Install event - save a copy for offline use
self.addEventListener('install', event => {
    event.waitUntil(
        caches.open(CACHE_NAME)
            .then(cache => cache.addAll(STATIC_ASSETS.map(url => new Request(url, { cache: 'reload' }))))
            .then(() => self.skipWaiting())
    );
});

// Activate event - clean up old caches
self.addEventListener('activate', event => {
    event.waitUntil(
        caches.keys()
            .then(cacheNames => {
                return Promise.all(
                    cacheNames
                        .filter(cacheName => cacheName !== CACHE_NAME)
                        .map(cacheName => caches.delete(cacheName))
                );
            })
            .then(() => self.clients.claim())
    );
});

// Fetch event - network first, saved copy when offline
self.addEventListener('fetch', event => {
    const request = event.request;
    if (request.method !== 'GET' || new URL(request.url).origin !== self.location.origin) {
        return;
    }

    event.respondWith(
        fetch(request, { cache: 'no-cache' })
            .then(response => {
                if (response.ok) {
                    const copy = response.clone();
                    event.waitUntil(caches.open(CACHE_NAME).then(cache => cache.put(request, copy)));
                }
                return response;
            })
            .catch(() => caches.match(request).then(saved => {
                if (saved) return saved;
                return request.mode === 'navigate' ? caches.match('./index.html') : Response.error();
            }))
    );
});
