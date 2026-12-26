// This worker serves one user-requested local file with Apple's profile MIME type.
// Nothing is installed on load, and no other requests are intercepted.
const file = new URL('Harness-iPhone.mobileconfig', self.registration.scope)
self.addEventListener('install', (event) => event.waitUntil(self.skipWaiting()))
self.addEventListener('activate', (event) => event.waitUntil(self.clients.claim()))
self.addEventListener('fetch', (event) => {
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
