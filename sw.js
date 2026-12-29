// The photo cache this site used to offer is gone. Browsers that still have it clean up and let go.
self.addEventListener("install", () => self.skipWaiting());
self.addEventListener("activate", (e) =>
  e.waitUntil(
    (async () => {
      for (const k of await caches.keys()) if (k.startsWith("fa-media-")) await caches.delete(k);
      await self.registration.unregister();
    })()
  )
);
