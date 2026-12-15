// 앱 설치(홈 화면에 앱처럼 추가)용 서비스 워커.
// 아무것도 저장(캐시)하지 않고 항상 인터넷에서 새로 받아요. 그래서 업데이트가 늦게 반영되는 일은 없어요.
self.addEventListener('install',()=>self.skipWaiting());
self.addEventListener('activate',e=>e.waitUntil(self.clients.claim()));
self.addEventListener('fetch',e=>{if(e.request.mode==='navigate')e.respondWith(fetch(e.request))});
