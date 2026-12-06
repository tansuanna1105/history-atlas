/* 历史时空舆图 PWA Service Worker（V16.20）
   缓存策略（V16.17 设计，与任务书要求一致）：
   1. HTML（index.html）：network-first——保新鲜，防旧缓存锁死；网络失败回退缓存
   2. 内容哈希文件（phases_哈希.json.gz、wpol_哈希.json.gz、app_哈希.js、
      world_哈希.webp、cn_hires_哈希.webp）：cache-first——
      文件名含内容哈希（DATA_VER / app 构建哈希），内容一变文件名变，天然防陈旧
   3. 未哈希底图 world.webp / cn_hires.webp（旧版遗留路径）与图标/manifest：
      stale-while-revalidate——runtime 缓存，命中立即返回、后台刷新
   4. 其余 GET（未哈希 json 兜底等）：network-first 回退缓存
   sw.js 自身：不拦截、不缓存；注册端 updateViaCache:'none' 使更新检查绕过 HTTP 缓存
   直取网络（等效 no-cache——GitHub Pages 无法自定义响应头，此为标准替代做法）。
   预缓存清单末项为构建占位符（外置应用脚本 app_<哈希>.js），_build_web.py 注入实际文件名。 */
const CACHE = 'atlas-pwa-v16.36';
const PRECACHE = ['./', './index.html', './manifest.webmanifest', './pwa-192.png', './pwa-512.png', './app_b45ab42fd7.js'];

const cacheable = r => !!r && (r.ok || r.type === 'opaque');

self.addEventListener('install', e => {
  e.waitUntil(
    caches.open(CACHE).then(c => c.addAll(PRECACHE)).then(() => self.skipWaiting())
  );
});

self.addEventListener('activate', e => {
  e.waitUntil(
    caches.keys()
      .then(keys => Promise.all(keys.filter(k => k !== CACHE).map(k => caches.delete(k))))
      .then(() => self.clients.claim())
  );
});

async function cacheFirst(req) {
  const cache = await caches.open(CACHE);
  const hit = await cache.match(req);
  if (hit) return hit;
  const res = await fetch(req);
  if (cacheable(res)) cache.put(req, res.clone()).catch(() => {});
  return res;
}

async function networkFirst(req, fallbackUrl) {
  const cache = await caches.open(CACHE);
  try {
    const res = await fetch(req);
    if (cacheable(res)) cache.put(req, res.clone()).catch(() => {});
    return res;
  } catch (err) {
    const hit = await cache.match(req, { ignoreSearch: true });
    if (hit) return hit;
    if (fallbackUrl) {
      const fb = await cache.match(fallbackUrl);
      if (fb) return fb;
    }
    throw err;
  }
}

async function staleWhileRevalidate(req) {
  const cache = await caches.open(CACHE);
  const hit = await cache.match(req);
  const refresh = fetch(req).then(res => {
    if (cacheable(res)) cache.put(req, res.clone()).catch(() => {});
    return res;
  }).catch(() => null);
  if (hit) return hit;
  const res = await refresh;
  return res || Response.error();
}

self.addEventListener('fetch', e => {
  const req = e.request;
  if (req.method !== 'GET') return;
  const url = new URL(req.url);
  if (url.pathname.endsWith('/sw.js')) return;   /* sw.js 永不自我拦截 */
  const accept = req.headers.get('accept') || '';
  const isHtml = req.mode === 'navigate' || accept.includes('text/html');
  const isHashedData = /(?:phases|wpol)_[0-9a-f]{6,}\.json\.gz$|app_[0-9a-f]{6,}\.js$|(?:world|cn_hires)_[0-9a-f]{6,}\.webp$/.test(url.pathname);
  const isMedia = /\.(?:webp|png|ico|webmanifest)$/.test(url.pathname);
  if (isHtml) {
    e.respondWith(networkFirst(req, new URL('./index.html', url).href));
  } else if (isHashedData) {
    e.respondWith(cacheFirst(req));
  } else if (isMedia) {
    e.respondWith(staleWhileRevalidate(req));
  } else {
    e.respondWith(networkFirst(req));
  }
});
