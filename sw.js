const cacheName="dsh-mobile-73a141ed5dc9fd", precache=["/apple-touch-icon.png","/DeepSeek-LICENSE.txt","/icon-192.png","/icon-512.png","/index.html","/manifest.webmanifest","/mask-512.png","/assets/base-BXM-mczM.js","/assets/browser-cDWdJPM8.js","/assets/Chat-BpxLw3vm.js","/assets/dist-BUHcCtBw.js","/assets/esm--J1CRJgi.js","/assets/esm-BYFEC9GQ.js","/assets/esm-RIi1YszP.js","/assets/esm-txluWXPw.js","/assets/export-VhkGeOG5.js","/assets/index-Cpg63dWR.css","/assets/index-DJ0lQxg9.js","/assets/motion-iYAj7TbH.js","/assets/native-CH9WKFZa.js","/assets/pdf-aRTlPIr3.js","/assets/pdf.worker.min-DbMN-4N3.js","/assets/pdf.worker.min-Dr1KORA9.mjs","/assets/react-Bqe06gFq.js","/assets/read-DjTGRPFz.js","/assets/rolldown-runtime-BLXQ4ufn.js","/assets/web-C2W0Tcgn.js","/assets/web-C8ODVFrR.js","/assets/web-DIOMuJiZ.js","/assets/web-X711cgHK.js"];
// Scope cached app files to the project. Never cache credentials, API requests or downloads.
const rootURL = new URL(self.registration.scope)
const cachePrefix = 'harness:' + rootURL.pathname + ':'
const appCache = cachePrefix + cacheName
const resolveApp = name => new URL(name.replace(/^\/+/,''), rootURL).href
self.addEventListener('install', event => {
  event.waitUntil(caches.open(appCache).then(cache=>cache.addAll(precache.map(resolveApp))))
})
self.addEventListener('activate', event => event.waitUntil((async()=>{
  for (const name of await caches.keys()){
    if(name.startsWith(cachePrefix)&&name!==appCache)await caches.delete(name)
  }
  await self.clients.claim()
})()))
self.addEventListener('fetch', event=>{
  const request=event.request
  const u=new URL(request.url)
  if(request.method!=='GET'||u.origin!==rootURL.origin||!u.pathname.startsWith(rootURL.pathname))return
  const path='/'+(u.pathname.slice(rootURL.pathname.length)||'index.html')
  if(/^\/cmaps\/[\w.-]+\.bcmap$/.test(path)){
    event.respondWith(caches.open(appCache).then(async cache=>{
      const cached=await cache.match(resolveApp(path))
      if(cached)return cached
      const result=await fetch(request)
      if(result.ok)await cache.put(resolveApp(path),result.clone())
      return result
    }))
    return
  }
  if(!precache.includes(path))return
  event.respondWith(caches.open(appCache).then(async cache=>(await cache.match(resolveApp(path)))||fetch(request)))
})
