const config={"version":"b477cc05149d1f","precache":["/index.html","/assets/index-C0LOfuLe.js"],"optional":["/apple-touch-icon.png","/DeepSeek-LICENSE.txt","/icon-192.png","/icon-512.png","/manifest.webmanifest","/mask-512.png","/assets/base-B8dJYOdS.js","/assets/browser-cDWdJPM8.js","/assets/dist-BUHcCtBw.js","/assets/esm-CBPa-glu.js","/assets/esm-DC5kNEw4.js","/assets/esm-DmAzp4Oa.js","/assets/esm-Ds1jgj4V.js","/assets/export-M4u3PhJw.js","/assets/index-CfuT2dxY.css","/assets/Markdown-DpilizGh.js","/assets/native-BfdpjcMm.js","/assets/pdf-aRTlPIr3.js","/assets/pdf.worker.min-Dr1KORA9.js","/assets/pdf.worker.min-SsA2sucw.js","/assets/read-C_OdL7T7.js","/assets/web-4Qgv4vsP.js","/assets/web-C0t4xBgg.js","/assets/web-C0yyOuc8.js","/assets/web-CdONWVaX.js"]};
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
  // A known version can still start offline. A link for another release must
  // pass through to the network rather than getting this worker's old shell.
  if (isPage && u.searchParams.has('reload') && u.searchParams.get('reload') !== config.version)
    return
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
