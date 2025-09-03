const Cache_name = "tarefas";
const Cache_assets = [
    "index.html",
    "manifest.json",
    "script.js",
    "sw.js",
    "icons/icon-192.png",
    "icons/icon-512.png"
];

self.addEventListener('install', (event) => {
    event.waitUntil(
        caches.open(Cache_name).then((cache) => {
            console.log("Cache aberto");
            return cache.addAll(Cache_assets);
        })
    );
});

self.addEventListener('activate', (event) => {
    console.log('Service Worker: Ativado');
});

self.addEventListener('fetch', (event) => {
    event.respondWith(
        caches.match(event.request).then((response) => {
            return response || fetch(event.request);
        })
    );
});
