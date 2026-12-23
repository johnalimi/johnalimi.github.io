/* Game Room service worker: shows push notifications (friend invites and requests). No caching. */
self.addEventListener('install',()=>self.skipWaiting());
self.addEventListener('activate',e=>e.waitUntil(self.clients.claim()));
self.addEventListener('push',e=>{let d={};try{d=e.data.json()}catch{d={title:'Game Room',body:e.data?e.data.text():''}}
  e.waitUntil(self.registration.showNotification(d.title||'Game Room',{body:d.body||'',icon:'/icon-512.png',badge:'/icon-180.png',tag:d.tag||'gr',renotify:true,data:{url:d.url||'/'}}))});
self.addEventListener('notificationclick',e=>{e.notification.close();const url=(e.notification.data&&e.notification.data.url)||'/';
  e.waitUntil(clients.matchAll({type:'window',includeUncontrolled:true}).then(cs=>{
    const hub=cs.find(c=>{try{const u=new URL(c.url);return u.origin===location.origin&&(u.pathname==='/'||u.pathname==='/index.html')}catch{return false}});
    if(hub){hub.postMessage({t:'open',url});return hub.focus()}
    return clients.openWindow(url)}))});
