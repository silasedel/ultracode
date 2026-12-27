// This page has no offline version: removes the worker and the stored files that a later version left here.
self.addEventListener('install', () => self.skipWaiting());
self.addEventListener('activate', e => e.waitUntil((async () => { const base = self.registration.scope; for (const n of await caches.keys()) { const c = await caches.open(n); for (const q of await c.keys()) if (q.url.startsWith(base)) await c.delete(q); } await self.registration.unregister(); })()));
