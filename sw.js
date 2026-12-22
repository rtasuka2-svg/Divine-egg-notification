
self.addEventListener('install', event => {
  self.skipWaiting();
});

self.addEventListener('activate', event => {
  event.waitUntil(self.clients.claim());
});

// Menerima push dari server
self.addEventListener('push', event => {
  let data = {
    title: 'Divine Egg Alert',
    body: 'Divine Egg terdeteksi!'
  };

  try {
    if (event.data) {
      data = { ...data, ...event.data.json() };
    }
  } catch (_) {}

  event.waitUntil(
    self.registration.showNotification(data.title, {
      body: data.body,
      icon: './icon-192.png'
    })
  );
});

self.addEventListener('notificationclick', event => {
  event.notification.close();
  event.waitUntil(clients.openWindow('./'));
});

// Pesan dari halaman website untuk notifikasi tes
self.addEventListener('message', event => {
  if (event.data === 'TEST_NOTIFICATION') {
    event.waitUntil(
      self.registration.showNotification('Divine Egg Notification', {
        body: 'Notifikasi tes berhasil!',
        tag: 'divine-test'
      })
    );
  }
});
