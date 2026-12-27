const config={"version":"e9084b94618d0f","precache":["/index.html","/assets/index-Cd9YVidI.js"],"optional":["/apple-touch-icon.png","/DeepSeek-LICENSE.txt","/icon-192.png","/icon-512.png","/manifest.webmanifest","/mask-512.png","/assets/base-BwE7C5AO.js","/assets/browser-CB81quri.js","/assets/browser-cDWdJPM8.js","/assets/Connectors-0S5Xga0q.js","/assets/Connectors-2BLYiqmy.css","/assets/dist-BUHcCtBw.js","/assets/esm-BODxfetG.js","/assets/esm-CCtVVArn.js","/assets/esm-DV9w1NhQ.js","/assets/esm-tHeJV-gZ.js","/assets/export-CqlNPRYK.js","/assets/Feishu-BAJLxNLV.js","/assets/index-BNl3a2lf.css","/assets/mark-CW_uVTh5.js","/assets/Markdown-uQNZO3ot.js","/assets/native-OFokQlES.js","/assets/pdf-aRTlPIr3.js","/assets/pdf.worker.min-Dr1KORA9.js","/assets/pdf.worker.min-SsA2sucw.js","/assets/read-wPGiLa1g.js","/assets/UpdateSheet-ClSkdIz9.css","/assets/UpdateSheet-S4cLdbPa.js","/assets/web-CbRjwQ6j.js","/assets/web-CPZjV6TW.js","/assets/web-gj92mxwk.js","/assets/web-lO8ldoi4.js"]};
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
          const address = name === '/index.html' ? href + '?v=' + config.version : href
          const response = await fetch(address, {
            cache: name === '/index.html' ? 'no-cache' : 'force-cache',
            credentials: 'omit',
          })
          if (!response.ok || new URL(response.url).origin !== rootURL.origin)
            throw Error('Could not save required app asset')
          if (
            name === '/index.html' &&
            !(await response.clone().text()).includes(
              'name="harness-build" content="' + config.version + '"',
            )
          )
            throw Error('Office page and worker belong to different releases')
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
