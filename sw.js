const CACHE_NAME = 'jcad-academy-v25';
const APP_FILES = ['./', './index.html', './style.css?v=20261213-offline-session', './supabase-config.js?v=20261213-offline-session', './app.js?v=20261213-offline-session'];
const OFFLINE_ORIGINS = ['https://cdn.jsdelivr.net', 'https://cjrtnc.leaningtech.com', 'https://browsercode.io'];

async function serveRangeRequest(request) {
    const fullRequest = new Request(request.url, { mode: 'cors', credentials: 'omit' });
    const cache = await caches.open(CACHE_NAME);
    let fullResponse = await cache.match(fullRequest);

    if (!fullResponse) {
        fullResponse = await fetch(fullRequest);
        if (!fullResponse.ok) throw new Error('The requested resource could not be downloaded.');
        await cache.put(fullRequest, fullResponse.clone());
    }

    const fullBytes = await fullResponse.arrayBuffer();
    const rangeMatch = request.headers.get('range').match(/^bytes=(\d*)-(\d*)$/);
    if (!rangeMatch) throw new Error('Unsupported byte range.');

    let start = rangeMatch[1] ? Number(rangeMatch[1]) : null;
    let end = rangeMatch[2] ? Number(rangeMatch[2]) : null;

    if (start === null) {
        const suffixLength = end;
        start = Math.max(fullBytes.byteLength - suffixLength, 0);
        end = fullBytes.byteLength - 1;
    } else if (end === null) {
        end = fullBytes.byteLength - 1;
    }

    start = Math.min(start, fullBytes.byteLength - 1);
    end = Math.min(end, fullBytes.byteLength - 1);

    const headers = new Headers(fullResponse.headers);
    headers.set('Content-Range', `bytes ${start}-${end}/${fullBytes.byteLength}`);
    headers.set('Content-Length', String(end - start + 1));
    headers.set('Accept-Ranges', 'bytes');

    return new Response(fullBytes.slice(start, end + 1), {
        status: 206,
        statusText: 'Partial Content',
        headers
    });
}

self.addEventListener('install', event => {
    event.waitUntil(
        caches.open(CACHE_NAME)
            .then(cache => cache.addAll(APP_FILES))
            .then(() => self.skipWaiting())
    );
});

self.addEventListener('activate', event => {
    event.waitUntil(
        caches.keys()
            .then(keys => Promise.all(keys.filter(key => key.startsWith('jcad-academy-') && key !== CACHE_NAME).map(key => caches.delete(key))))
            .then(() => self.clients.claim())
    );
});

self.addEventListener('fetch', event => {
    const requestUrl = new URL(event.request.url);
    if (event.request.method !== 'GET') return;

    const isAppRequest = requestUrl.origin === self.location.origin;
    const isOfflineRuntimeRequest = OFFLINE_ORIGINS.includes(requestUrl.origin);
    if (!isAppRequest && !isOfflineRuntimeRequest) return;

    if (event.request.headers.has('range')) {
        event.respondWith(serveRangeRequest(event.request));
        return;
    }

    event.respondWith(
        caches.match(event.request).then(cached => cached || fetch(event.request).then(response => {
            const copy = response.clone();
            caches.open(CACHE_NAME).then(cache => cache.put(event.request, copy).catch(() => {}));
            return response;
        }).catch(() => isAppRequest ? caches.match('./index.html') : undefined))
    );
});
