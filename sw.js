const release = {"version":"49229437f9d82454","files":["app.webmanifest","apple-touch-icon.png","assets/index-BvSrYBX_.css","assets/index-CK0-LYxp.js","characters/student/confused.png","characters/student/deadpan.png","characters/student/idea.png","characters/student/normal.png","characters/student/notes.png","characters/student/proud.png","characters/student/question.png","characters/student/serious.png","characters/student/sheepish.png","characters/student/surprised.png","characters/student/thinking.png","characters/student/understood.png","characters/student/worried.png","characters/teacher/caution.png","characters/teacher/explain.png","characters/teacher/impressed.png","characters/teacher/normal.png","characters/teacher/playful.png","characters/teacher/question.png","characters/teacher/review.png","characters/teacher/satisfied.png","characters/teacher/serious.png","characters/teacher/sheepish.png","characters/teacher/smile.png","characters/teacher/surprised.png","characters/teacher/thinking.png","content/catalog.json","content/oauth-basics.json","content/sc-r7a-q3-misaki-sato-reader.json","icons/icon-180.png","icons/icon-192.png","icons/icon-512.png","icons/misaki-180.png","icons/misaki-192.png","icons/misaki-512.png","index.html","reader-icons/back.svg","reader-icons/choose.svg","reader-icons/complete.svg","reader-icons/continue.svg","reader-icons/export.svg","reader-icons/figures.svg","reader-icons/home.svg","reader-icons/last.svg","reader-icons/learn.svg","reader-icons/library.svg","reader-icons/note.svg","reader-icons/progress.svg","reader-icons/read.svg","reader-icons/register.svg","reader-icons/resume.svg","reader-icons/stages.svg","reader-icons/to-reader.svg","reader-icons/unread.svg"]};
const scope = new URL(self.registration.scope)
const cachePrefix = 'securityquest-pwa:' + scope.pathname + ':'
const cacheName = cachePrefix + release.version
const local = (path) => new URL(path, scope).href
const assets = new Set(release.files.map(local))
const index = local('index.html')

self.addEventListener('install', (event) => {
  event.waitUntil((async () => {
    const cache = await caches.open(cacheName)
    await cache.addAll([...assets].map((url) => new Request(url, {
      mode: 'same-origin', cache: 'reload', redirect: 'error',
    })))
  })())
})

self.addEventListener('activate', (event) => {
  event.waitUntil((async () => {
    const names = await caches.keys()
    await Promise.all(names.filter((name) => name.startsWith(cachePrefix) && name !== cacheName)
      .map((name) => caches.delete(name)))
    await self.clients.claim()
  })())
})

self.addEventListener('fetch', (event) => {
  const { method, url, mode } = event.request
  if (method !== 'GET') return
  const requestUrl = new URL(url)
  const appPage = mode === 'navigate' && requestUrl.origin === scope.origin &&
    (requestUrl.pathname === scope.pathname || requestUrl.pathname === new URL(index).pathname)
  const target = appPage ? index : url
  if (!assets.has(target)) return
  event.respondWith((async () => {
    const cache = await caches.open(cacheName)
    return (await cache.match(target)) ?? fetch(event.request)
  })())
})
