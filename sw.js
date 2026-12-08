self.addEventListener('push',e=>{let d={};try{d=e.data.json()}catch{}e.waitUntil(self.registration.showNotification('당일 투약의뢰 신규 접수',{body:'접수시간: '+(d.time||'')+'\n보건실 접수함을 확인해 주세요.',icon:'../admin-icon-192.png',tag:d.id||undefined}));});
self.addEventListener('install', event => event.waitUntil(self.skipWaiting()));
self.addEventListener('activate', event => event.waitUntil(self.clients.claim()));
self.addEventListener('notificationclick', event => {
  event.notification.close();
  const target = new URL('../admin.html', self.location.href);
  event.waitUntil((async () => {
    const windows = await self.clients.matchAll({type:'window', includeUncontrolled:true});
    for (const client of windows) {
      const url = new URL(client.url);
      if (url.origin === target.origin && url.pathname === target.pathname) {
        try { await client.focus(); return; } catch (_) {}
      }
    }
    await self.clients.openWindow(target.href);
  })());
});
