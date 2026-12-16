/* AL AMEEN EDU HELP — service worker (PWA). Caches the app shell so the
   installed app opens fast and works offline for the shell; the app data
   itself still syncs through Firebase when online.
   v31: home-screen icons changed to the institution logo (AL's photo logo). */
const CACHE = 'aeh-v134';
const CORE = ['index.html', 'manifest.webmanifest', 'icon-192.png', 'icon-512.png', 'icon-512-maskable.png', 'app-v82.css', 'app-v83.css', 'app-v83.js', 'app-v84.css', 'app-v84.js', 'app-v85.css', 'app-v85.js', 'app-v86.css', 'app-v86.js', 'app-v87.css', 'app-v87.js', 'app-v88.css', 'app-v88.js', 'app-v89.css', 'app-v89.js', 'app-v90.css', 'app-v90.js', 'app-v91.css', 'app-v91.js', 'app-v92.css', 'app-v92.js', 'app-v93.css', 'app-v93.js', 'app-v94.css', 'app-v94.js', 'app-v95.css', 'app-v95.js', 'app-v96.css', 'app-v96.js', 'app-v97.css', 'app-v97.js', 'app-v98.css', 'app-v98.js', 'app-v99.css', 'app-v99.js', 'app-v100.css', 'app-v100.js', 'app-v107.css', 'app-v107.js', 'app-v119.css', 'app-v119.js', 'app-v130.css', 'app-v130.js', 'app-v133.css', 'app-v133.js', 'notes-manifest-v133.json', 'app-v134.css', 'app-v134.js', 'notes-manifest-v134.json', 'notes/class-x-mathematics-ch21-mean-proportional-construction-note-view.html', 'notes/class-x-mathematics-ch22-pythagoras-theorem-note-view.html', 'notes/class-x-mathematics-ch23-trigonometric-ratios-identities-note-view.html', 'notes/class-x-mathematics-ch24-complementary-angles-note-view.html', 'notes/class-x-mathematics-ch25-heights-distances-note-view.html', 'notes/class-x-mathematics-ch26-statistics-mean-median-ogive-mode-note-view.html', 'notes/class-ix-physical-science-ch4-poromanur-gothon-note-view.html', 'notes/class-ix-physical-science-ch5-karjyo-khomota-shakti-note-view.html', 'notes/class-ix-life-science-ch3-sharirbrittiyo-prakriya-note-view.html', 'notes/class-ix-life-science-ch4-jibbidya-manabkalyan-note-view.html', 'notes/class-ix-mathematics-ch3-lekhachitra-note-view.html', 'notes/class-ix-mathematics-ch4-sthananka-jyamiti-durotto-note-view.html', 'notes/class-ix-history-ch1-french-revolution-note-view.html', 'notes/class-ix-history-ch2-napoleonic-empire-nationalism-note-view.html', 'notes/class-ix-geography-ch1-earth-as-planet-note-view.html', 'notes/class-ix-geography-ch2-movements-of-earth-note-view.html', 'notes/class-ix-english-bliss-lesson2-all-about-a-dog-note-view.html', 'notes/class-ix-english-bliss-lesson3-autumn-note-view.html', 'notes/class-viii-science-ch1-part3-tap-detailed-note-view.html', 'notes/class-viii-science-ch1-part4-alo-detailed-note-view.html', 'notes/class-viii-mathematics-ch1-purbopath-punarabritti-detailed-note-view.html', 'notes/class-viii-mathematics-ch2-brittalekh-detailed-note-view.html', 'notes/class-viii-history-ch2-ancholik-shaktir-utthan-detailed-note-view.html', 'notes/class-viii-geography-ch2-asthit-prithibi-detailed-note-view.html', 'notes/class-vii-bengali-ch1-chhande-shudhu-kan-rakho-note-view.html', 'notes/class-vii-english-ch1-the-book-of-nature-note-view.html', 'notes/class-vii-mathematics-ch1-revision-of-previous-lessons-note-view.html', 'notes/class-vi-bengali-ch1-bhardupure-note-view.html', 'notes/class-vi-mathematics-ch1-purbopather-punoralochona-note-view.html', 'notes/class-v-mathematics-ch1-ager-pora-mone-kori-note-view.html', 'notes-manifest.json', 'notes/class-x-bengali-samas-note-view.html', 'notes/exam-upgrade-class-x-important-qa.html', 'notes/exam-upgrade-class-ix-important-qa.html', 'notes/exam-upgrade-class-viii-important-qa.html'];

self.addEventListener('install', (e) => {
  e.waitUntil(caches.open(CACHE).then((c) => c.addAll(CORE)).then(() => self.skipWaiting()));
});

self.addEventListener('activate', (e) => {
  e.waitUntil(
    caches.keys()
      .then((ks) => Promise.all(ks.filter((k) => k !== CACHE).map((k) => caches.delete(k))))
      .then(() => self.clients.claim())
  );
});

self.addEventListener('fetch', (e) => {
  if (e.request.method !== 'GET') return;
  const url = new URL(e.request.url);
  if (url.origin !== location.origin) return; // Firebase, YouTube etc. pass through
  const isPage = url.pathname.endsWith('index.html') || url.pathname.endsWith('/');
  if (isPage) {
    // Network first for the page itself, so new versions always arrive.
    e.respondWith(
      fetch(e.request)
        .then((r) => {
          const copy = r.clone();
          caches.open(CACHE).then((cc) => cc.put(e.request, copy));
          return r;
        })
        .catch(() => caches.match(e.request).then((r) => r || caches.match('index.html')))
    );
    return;
  }
  // Cache first for the shell assets (icons, manifest).
  e.respondWith(
    caches.match(e.request).then(
      (hit) =>
        hit ||
        fetch(e.request).then((r) => {
          const copy = r.clone();
          caches.open(CACHE).then((cc) => cc.put(e.request, copy));
          return r;
        })
    )
  );
});
