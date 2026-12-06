const CACHE_NAME = "zabkapanel-pwa-v4";

const APP_SHELL = [
  "./",
  "./index.html",
  "./manifest.webmanifest",
  "./icons/icon-192.png",
  "./icons/icon-512.png",
  "./icons/apple-touch-icon.png"
];

self.addEventListener("install", event => {
  event.waitUntil(
    caches.open(CACHE_NAME)
      .then(cache => cache.addAll(APP_SHELL))
      .then(() => self.skipWaiting())
  );
});

self.addEventListener("activate", event => {
  event.waitUntil(
    caches.keys()
      .then(keys => Promise.all(
        keys.filter(key => key !== CACHE_NAME)
          .map(key => caches.delete(key))
      ))
      .then(() => self.clients.claim())
  );
});

self.addEventListener("fetch", event => {
  const request = event.request;
  const url = new URL(request.url);

  if (request.method !== "GET" || url.origin !== self.location.origin) return;

  if (request.mode === "navigate") {
    event.respondWith(
      fetch(request).then(response => {
        const copy = response.clone();
        caches.open(CACHE_NAME).then(cache =>
          cache.put("./index.html", copy)
        );
        return response;
      }).catch(() => caches.match("./index.html"))
    );
    return;
  }

  event.respondWith(
    caches.match(request).then(cached =>
      cached || fetch(request).then(response => {
        if (response.ok) {
          const copy = response.clone();
          caches.open(CACHE_NAME).then(cache =>
            cache.put(request, copy)
          );
        }
        return response;
      })
    )
  );
});

/* ODBIERANIE POWIADOMIEN PUSH */
self.addEventListener("push", event => {
  let payload = {};

  try {
    payload = event.data ? event.data.json() : {};
  } catch {
    payload = {
      body: event.data ? event.data.text() : ""
    };
  }

  const title = payload.title || "ŻabkaPanel";

  const options = {
    body: payload.message || payload.body || "Masz nowe powiadomienie.",
    icon: "./icons/icon-192.png",
    badge: "./icons/icon-192.png",
    data: {
      url: payload.data?.url || payload.url || "./"
    },
    tag: payload.tag || payload.notification_id || undefined,
    renotify: false
  };

  event.waitUntil(
    self.registration.showNotification(title, options)
  );
});

/* OTWIERANIE APLIKACJI PO KLIKNIĘCIU POWIADOMIENIA */
self.addEventListener("notificationclick", event => {
  event.notification.close();

  const targetUrl = new URL(
    event.notification.data?.url || "./",
    self.registration.scope
  ).href;

  const appScope = new URL(self.registration.scope);
  const resolvedTarget = new URL(targetUrl);

  if (
    resolvedTarget.origin !== appScope.origin ||
    !resolvedTarget.href.startsWith(appScope.href)
  ) {
    resolvedTarget.href = appScope.href;
  }

  event.waitUntil((async () => {
    const windows = await self.clients.matchAll({
      type: "window",
      includeUncontrolled: true
    });

    for (const client of windows) {
      if (
        client.url.startsWith(appScope.href) &&
        "focus" in client
      ) {
        await client.focus();

        if ("navigate" in client) {
          await client.navigate(resolvedTarget.href);
        }

        return;
      }
    }

    if (self.clients.openWindow) {
      await self.clients.openWindow(resolvedTarget.href);
    }
  })());
});
