// This worker serves one user-requested local file with Apple's profile MIME type.
// Only the download page itself is revalidated. Keep all app data untouched.
const file = new URL('Harness-iPhone.mobileconfig', self.registration.scope)
const scope = new URL(self.registration.scope)
self.addEventListener('install', (event) => event.waitUntil(self.skipWaiting()))
self.addEventListener('activate', (event) => event.waitUntil(self.clients.claim()))
self.addEventListener('fetch', (event) => {
  const req = event.request
  if (req.method === 'GET' && req.mode === 'navigate' && scope.pathname.endsWith('/download/')) {
    const url = new URL(req.url)
    if (
      url.origin === scope.origin &&
      [scope.pathname, scope.pathname + 'index.html'].includes(url.pathname)
    ) {
      event.respondWith(
        fetch(req, { cache: 'no-cache' }).catch(() => fetch(req, { cache: 'force-cache' })),
      )
      return
    }
  }
  if (event.request.method !== 'GET' || event.request.url !== file.href) return
  event.respondWith(
    (async () => {
      const response = await fetch(file.href, {
        cache: 'no-store',
        credentials: 'omit',
        redirect: 'error',
      })
      if (!response.ok) return response
      const profile = await response.arrayBuffer()
      const hash = Array.from(new Uint8Array(await crypto.subtle.digest('SHA-256', profile)), (v) =>
        v.toString(16).padStart(2, '0'),
      ).join('')
      if (hash !== '29ad4bcae88f17d1845301490e78ce81153c55046094e0ce005b3d8aee429d38')
        return new Response(
          '安装文件已更新，请重新打开下载页，或在 Safari 从办公助手首页添加至主屏幕。',
          { status: 409, headers: { 'Content-Type': 'text/plain; charset=utf-8' } },
        )
      return new Response(profile, {
        headers: {
          'Content-Type': 'application/x-apple-aspen-config',
          'Content-Disposition': 'inline; filename="Harness-iPhone.mobileconfig"',
          'Cache-Control': 'no-store, no-transform',
          'X-Content-Type-Options': 'nosniff',
        },
      })
    })(),
  )
})
