// MantaAlam team app service worker: shows a notification for each new booking.
self.addEventListener("install", function () { self.skipWaiting(); });
self.addEventListener("activate", function (e) { e.waitUntil(self.clients.claim()); });
self.addEventListener("push", function (e) {
  var d = {};
  try { d = e.data ? e.data.json() : {}; } catch (x) { d = { title: "حجز جديد 🐢", body: e.data ? e.data.text() : "" }; }
  var title = d.title || "حجز جديد 🐢";
  e.waitUntil(Promise.all([
    self.registration.showNotification(title, {
      body: d.body || "افتح التطبيق عشان تشوف التفاصيل",
      icon: "/icon-v3-192.png",
      badge: "/badge-v3.png",
      tag: "booking-" + (d.id || Date.now()),
      renotify: true,
      silent: false,
      requireInteraction: true,
      vibrate: [300, 120, 300, 120, 600],
      data: { id: d.id || 0 },
      lang: "ar", dir: "rtl",
    }),
    self.clients.matchAll({ type: "window" }).then(function (cs) {
      cs.forEach(function (c) { c.postMessage({ type: "booking", id: d.id }); });
    }),
  ]));
});
self.addEventListener("notificationclick", function (e) {
  e.notification.close();
  var id = e.notification.data && e.notification.data.id;
  var url = "/" + (id ? "#b=" + id : "");
  e.waitUntil(self.clients.matchAll({ type: "window", includeUncontrolled: true }).then(function (cs) {
    for (var i = 0; i < cs.length; i++) {
      if ("focus" in cs[i]) { cs[i].navigate(url).catch(function () {}); return cs[i].focus(); }
    }
    return self.clients.openWindow(url);
  }));
});
