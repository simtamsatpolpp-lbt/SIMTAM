/* Service worker minimal agar SIMTAM dapat dipasang (Install) di HP / desktop.
 * Sengaja TANPA cache: semua permintaan langsung ke jaringan, sehingga versi aplikasi terbaru dari GitHub
 * selalu terbuka dan tidak ada risiko tampilan lama tersangkut. Mode offline tetap ditangani aplikasi
 * lewat LocalStorage seperti sebelumnya. */
self.addEventListener('install', function () { self.skipWaiting(); });
self.addEventListener('activate', function (e) { e.waitUntil(self.clients.claim()); });
self.addEventListener('fetch', function () { /* biarkan browser memuat dari jaringan */ });
