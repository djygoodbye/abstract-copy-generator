const CACHE_NAME = 'abstract-copy-pwa-v3';
const STATIC_ASSETS = [
  './',
  './index.html',
  './styles.css',
  './app.js',
  './manifest.webmanifest',
  './icon.svg',
  './icon-192.png',
  './icon-512.png',
  './assets/card-avatar.jpg'
];

self.addEventListener('install', event => {
  // 逐个缓存：本机开发时可能没有公开头像等文件，缺一个也不影响离线本体
  event.waitUntil(
    caches.open(CACHE_NAME).then(cache => Promise.all(
      STATIC_ASSETS.map(url => cache.add(url).catch(() => null))
    ))
  );
});

self.addEventListener('message', event => {
  if (event.data && event.data.type === 'SKIP_WAITING') self.skipWaiting();
});

self.addEventListener('activate', event => {
  event.waitUntil(
    caches.keys().then(keys => Promise.all(
      keys.filter(key => key !== CACHE_NAME).map(key => caches.delete(key))
    ))
  );
  self.clients.claim();
});

function saveToCache(request, response) {
  if (!response || !response.ok) return response;
  const copy = response.clone();
  caches.open(CACHE_NAME).then(cache => cache.put(request, copy)).catch(() => {});
  return response;
}

self.addEventListener('fetch', event => {
  const request = event.request;
  if (request.method !== 'GET') return;
  const url = new URL(request.url);
  if (url.origin !== self.location.origin || url.pathname.includes('/api/')) return;

  const isStaticAsset = /\.(png|jpe?g|svg|ico|webmanifest)$/i.test(url.pathname);
  if (isStaticAsset) {
    // 图片和图标：缓存优先
    event.respondWith(
      caches.match(request).then(cached => cached || fetch(request)
        .then(response => saveToCache(request, response))
        .catch(() => cached))
    );
    return;
  }

  // 页面、脚本、样式：联网优先，保证更新能及时生效；断网时回退缓存
  event.respondWith(
    fetch(request)
      .then(response => saveToCache(request, response))
      .catch(async () => {
        const cached = await caches.match(request);
        if (cached) return cached;
        if (request.mode === 'navigate') {
          const shell = await caches.match('./index.html');
          if (shell) return shell;
        }
        return new Response('当前离线，且没有可用的缓存版本。', {
          status: 503,
          headers: { 'Content-Type': 'text/plain; charset=utf-8' }
        });
      })
  );
});
