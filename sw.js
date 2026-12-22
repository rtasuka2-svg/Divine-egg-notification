self.addEventListener('install',e=>self.skipWaiting());
self.addEventListener('activate',e=>e.waitUntil(self.clients.claim()));
// Push event handler is ready for a future authorized Web Push/FCM integration.
self.addEventListener('push',event=>{
 let data={title:'Divine Egg Alert',body:'Ada pembaruan event Steal an Egg!'};
 try{if(event.data)data={...data,...event.data.json()}}catch(_){}
 event.waitUntil(self.registration.showNotification(data.title,{body:data.body,icon:'./icon-192.png',badge:'./icon-192.png'}));
});
self.addEventListener('notificationclick',event=>{
 event.notification.close();
 event.waitUntil(clients.openWindow('./'));
});
