// Many static hosts deliver .mobileconfig as a generic binary download.
// Only the two installation directories use a profile worker. The office app
// keeps its own offline cache and no credential data enters this worker.
;(() => {
  const scriptURL = document.currentScript.src
  function enableProfile() {
    const link = document.querySelector('#ios-file, a.primary[href$=".mobileconfig"]')
    if (
      !link ||
      !('serviceWorker' in navigator) ||
      !/\/(download|iphone)\/$/.test(location.pathname)
    )
      return
    const script = new URL('profile-file.js', scriptURL)
    // Change the worker URL only when the file handler or profile changes.
    // Re-registering an unchanged URL can reuse an earlier handler.
    const revision = new URL(scriptURL).searchParams.get('v')
    if (revision && /^[a-f0-9]{14}$/.test(revision)) script.searchParams.set('v', revision)
    const apply = () => {
      if (navigator.serviceWorker.controller?.scriptURL === script.href) {
        link.href = new URL('Harness-iPhone.mobileconfig', location.href).href
        link.dataset.delivery = 'profile'
      }
    }
    navigator.serviceWorker.addEventListener('controllerchange', apply)
    navigator.serviceWorker
      .register(script.href, { scope: './', updateViaCache: 'none' })
      .then(apply)
      .catch(() => {
        // The direct file and the Safari home-screen instructions remain available.
      })
    apply()
  }
  if (document.readyState === 'loading')
    document.addEventListener('DOMContentLoaded', enableProfile, { once: true })
  else enableProfile()
})()
