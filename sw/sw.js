// Service worker. Vite indsætter version og filliste ved bygning (se vite.config.ts).
const CACHE = 'cocktailskolen-' + __VERSION__;
const FILER = __FILER__;
// Appen kan ligge i en undermappe, fx /cocktailskolen/ på GitHub Pages.
const ROD = self.registration.scope;

self.addEventListener('install', (e) => {
  e.waitUntil(
    caches.open(CACHE).then((c) => c.addAll(FILER.map((f) => new Request(f, { cache: 'reload' })))),
  );
});

self.addEventListener('activate', (e) => {
  e.waitUntil(
    (async () => {
      for (const navn of await caches.keys()) {
        if (navn.startsWith('cocktailskolen-') && navn !== CACHE) await caches.delete(navn);
      }
      await self.clients.claim();
    })(),
  );
});

// Den nye version tager først over, når brugeren trykker "Opdatér".
self.addEventListener('message', (e) => {
  if (e.data === 'opdater') self.skipWaiting();
});

self.addEventListener('fetch', (e) => {
  const url = new URL(e.request.url);
  // Tekst delt fra en anden app (share_target i manifestet). Den bliver på telefonen og hentes af "Hent fra Claude".
  if (e.request.method === 'POST' && url.origin === self.location.origin && url.href === new URL('del', ROD).href) {
    e.respondWith(
      (async () => {
        const f = await e.request.formData();
        const tekst = ['title', 'text', 'url'].map((n) => f.get(n)).filter((v) => typeof v === 'string' && v).join('\n');
        await (await caches.open('delt-tekst')).put(new URL('delt', ROD), new Response(tekst));
        return Response.redirect(new URL('#/claude/hent?delt=1', ROD), 303);
      })(),
    );
    return;
  }
  if (e.request.method !== 'GET' || !url.href.startsWith(ROD)) return;
  e.respondWith(
    (async () => {
      const cache = await caches.open(CACHE);
      const noegle = e.request.mode === 'navigate' ? ROD : e.request;
      return (await cache.match(noegle)) ?? fetch(e.request);
    })(),
  );
});
