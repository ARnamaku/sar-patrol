// Link lama tidak lagi memuat game: hapus salinan game yang dulu disimpan untuk main offline, lalu lepaskan diri.
// Progres pemain (localStorage dan kunci perangkat) tidak disentuh.
self.addEventListener('install',()=>self.skipWaiting());
self.addEventListener('activate',e=>e.waitUntil((async()=>{for(const k of await caches.keys())if(k.startsWith('sarpatrol'))await caches.delete(k);await self.clients.claim();
 await self.registration.unregister();})()));
