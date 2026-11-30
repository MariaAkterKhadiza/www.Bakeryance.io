const C="bakeryance-v5",F=["index.html","menu.html","product.html","about.html","how-to-order.html","contact.html","checkout.html","style.css","app.js","logo.png"];
self.addEventListener("install",e=>e.waitUntil(caches.open(C).then(c=>c.addAll(F))));
self.addEventListener("fetch",e=>{if(e.request.method!=="GET")return;e.respondWith(fetch(e.request).catch(()=>caches.match(e.request)))});
