// FP-10 Unlocked moved to https://fishersghoststudios.com/fp10-unlocked/.
// Installed copies check this file for updates. This version deletes the old offline copy,
// removes itself, and reloads open windows so they reach the redirect page.
self.addEventListener("install", () => self.skipWaiting());
self.addEventListener("activate", (e) => e.waitUntil((async () => {
  for (const key of await caches.keys()) await caches.delete(key);
  await self.registration.unregister();
  for (const client of await self.clients.matchAll({ type: "window" })) client.navigate(client.url);
})()));
