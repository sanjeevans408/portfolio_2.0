// Only the public portfolio and its build assets are cached. Never intercept
// form submissions, API responses, external demos or certificate providers.
const prefix = "nexus-portfolio-";
const cacheName = prefix + "__BUILD__";
const urls = [/* PRECACHE */].map(path => new URL(path, self.location.origin).href);

self.addEventListener("install", event => {
  event.waitUntil(caches.open(cacheName).then(cache => cache.addAll(urls)));
});

self.addEventListener("activate", event => {
  event.waitUntil((async () => {
    for (const key of await caches.keys()) {
      if (key.startsWith(prefix) && key !== cacheName) await caches.delete(key);
    }
    await self.clients.claim();
  })());
});

self.addEventListener("fetch", event => {
  const request = event.request;
  // Section links such as /#certificates all navigate to the cached home page.
  const url = request.url.split("#", 1)[0];
  if (request.method !== "GET" || !urls.includes(url)) return;
  event.respondWith((async () => {
    const cache = await caches.open(cacheName);
    // Module and font requests can carry a different Origin header than
    // install-time fetches. These exact, same-origin files are public.
    return await cache.match(url, { ignoreVary: true }) ?? fetch(request);
  })());
});
