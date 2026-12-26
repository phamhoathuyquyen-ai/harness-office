const config={"version":"6d1dc0b2656e58","precache":["/index.html","/assets/index-NzeDRvkN.js"],"optional":["/apple-touch-icon.png","/DeepSeek-LICENSE.txt","/icon-192.png","/icon-512.png","/manifest.webmanifest","/mask-512.png","/assets/base-BWU1s3et.js","/assets/browser-cDWdJPM8.js","/assets/dist-BUHcCtBw.js","/assets/esm-BrL50mAO.js","/assets/esm-CICHkUMO.js","/assets/esm-CO9EzVxj.js","/assets/esm-eLhc2yF0.js","/assets/export-CcGrmoeH.js","/assets/index-CfuT2dxY.css","/assets/Markdown-B5R_uaIP.js","/assets/native-83_vbbfk.js","/assets/pdf-aRTlPIr3.js","/assets/pdf.worker.min-Dr1KORA9.js","/assets/pdf.worker.min-SsA2sucw.js","/assets/read-zR_Lg4yg.js","/assets/web-CMzrC2t6.js","/assets/web-DcydCbrW.js","/assets/web-Dva0_1r9.js","/assets/web-wVb3_5WI.js"]};
// Per-project cache. Do not fetch any optional features until they are used.
const rootURL = new URL(self.registration.scope)
const prefix = 'harness:' + rootURL.pathname + ':'
const cacheName = prefix + config.version
const fileURL = (name) => new URL(name.replace(/^\/+/, ''), rootURL).href
self.addEventListener('install', (event) =>
  event.waitUntil(
    (async () => {
      const cache = await caches.open(cacheName)
      await Promise.all(
        config.precache.map(async (name) => {
          const href = fileURL(name)
          const response = await fetch(href, {
            cache: name === '/index.html' ? 'no-cache' : 'force-cache',
            credentials: 'omit',
          })
          if (!response.ok || new URL(response.url).origin !== rootURL.origin)
            throw Error('Could not save required app asset')
          await cache.put(href, response)
        }),
      )
      await self.skipWaiting()
    })(),
  ),
)
self.addEventListener('activate', (event) =>
  event.waitUntil(
    (async () => {
      for (const name of await caches.keys())
        if (name.startsWith(prefix) && name !== cacheName) await caches.delete(name)
      await self.clients.claim()
    })(),
  ),
)
self.addEventListener('fetch', (event) => {
  const request = event.request
  const u = new URL(request.url)
  if (
    request.method !== 'GET' ||
    u.origin !== rootURL.origin ||
    !u.pathname.startsWith(rootURL.pathname)
  )
    return
  const rel = u.pathname.slice(rootURL.pathname.length)
  const isPage = ['', 'index.html', 'm/', 'm/index.html'].includes(rel)
  const path = isPage ? '/index.html' : '/' + rel
  if (
    !config.precache.includes(path) &&
    !config.optional.includes(path) &&
    !/^\/cmaps\/[\w.-]+\.bcmap$/.test(path)
  )
    return
  if (isPage && u.searchParams.has('reload')) return
  const key = fileURL(path)
  event.respondWith(
    (async () => {
      const cache = await caches.open(cacheName)
      const cached = await cache.match(key)
      if (cached) return cached
      const response = await fetch(request)
      if (response.ok && response.status === 200 && response.type === 'basic') {
        try {
          await cache.put(key, response.clone())
        } catch {
          /* Storage quota is optional. */
        }
      }
      return response
    })(),
  )
})
