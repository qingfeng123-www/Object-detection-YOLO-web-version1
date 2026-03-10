/*! coi-serviceworker — makes this page Cross-Origin Isolated for SharedArrayBuffer
 *  Required for onnxruntime-web multi-threaded WASM on GitHub Pages
 *  (GitHub Pages does not send COOP/COEP headers)
 *
 *  Based on https://github.com/gzuidhof/coi-serviceworker (MIT)
 */
if (typeof window === 'undefined') {
  // ── Running inside the Service Worker context ──
  self.addEventListener('install', () => self.skipWaiting());
  self.addEventListener('activate', (event) => event.waitUntil(self.clients.claim()));

  self.addEventListener('fetch', (event) => {
    // Skip "only-if-cached" requests that are not same-origin — they will fail anyway
    if (event.request.cache === 'only-if-cached' && event.request.mode !== 'same-origin') {
      return;
    }
    event.respondWith(
      fetch(event.request)
        .then((response) => {
          // Clone headers and inject the isolation headers
          const headers = new Headers(response.headers);
          headers.set('Cross-Origin-Opener-Policy', 'same-origin');
          headers.set('Cross-Origin-Embedder-Policy', 'require-corp');
          headers.set('Cross-Origin-Resource-Policy', 'cross-origin');
          return new Response(response.body, {
            status: response.status,
            statusText: response.statusText,
            headers,
          });
        })
        .catch((err) => console.error('[coi-sw] fetch error:', err)),
    );
  });
} else {
  // ── Running in the main page context ──
  // If already isolated (e.g. dev server sends the headers), do nothing.
  if (!self.crossOriginIsolated) {
    const RELOAD_KEY = 'coi_sw_reloaded';
    const alreadyReloaded = sessionStorage.getItem(RELOAD_KEY);

    if (!alreadyReloaded) {
      // Register *this very file* as the service worker
      navigator.serviceWorker
        .register(document.currentScript.src)
        .then((registration) => {
          // If a new SW was installed, mark and reload so it takes effect
          if (registration.installing || registration.waiting) {
            sessionStorage.setItem(RELOAD_KEY, '1');
            window.location.reload();
          } else if (registration.active) {
            // SW already active from a previous visit — reload once to get headers
            sessionStorage.setItem(RELOAD_KEY, '1');
            window.location.reload();
          }
        })
        .catch((err) => {
          console.warn('[coi-sw] Service Worker registration failed:', err);
        });
    } else {
      // We already reloaded once; clear the flag so future hard-refreshes work
      sessionStorage.removeItem(RELOAD_KEY);
      console.warn(
        '[coi-sw] Could not establish cross-origin isolation. ' +
        'Multi-threaded WASM inference may be unavailable.',
      );
    }
  }
}
