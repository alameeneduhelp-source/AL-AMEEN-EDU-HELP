/* AL AMEEN EDU HELP — service worker (PWA) + force-update guard.
   BEFORE PUBLISHING: set CACHE to the new version (live title version + 1)
   and add any new app-vNNN.js / notes files to CORE. Built on live v204
   on 2026-12-23 night, so this file says aeh-v334.
   Guard changes vs the old SW:
   1. Install no longer fails if one CORE file 404s (allSettled, not addAll)
      — one missing file used to block every future update forever.
   2. On activate after an UPDATE (old cache existed), every open/installed
      window is navigated to a fresh copy, so a resumed broken page
      (v194 login bug) cannot stay stuck. First install does not navigate.
   3. Page fetch uses cache:'no-store', so GitHub Pages' 10-minute HTTP
      cache can never serve the old index.html. */
const CACHE = 'aeh-v346';
const CORE = ['./app-v336.js',
'./app-v346.js','./app-v345.js','./app-v344.js','./app-v343.js','./app-v342.js','./app-v341.js','./app-v340.js','./app-v339.js','./app-v338.js','./app-v337.js','./app-v335.js','./app-v334.js','./app-v333.js','./app-v332.js','./app-v331.js','./app-v330.js','./app-v329.js','./app-v328.js','./app-v327.js','index.html', 'manifest.webmanifest', 'icon-192.png', 'icon-512.png', 'icon-512-maskable.png', 'app-v82.css', 'app-v83.css', 'app-v83.js', 'app-v84.css', 'app-v84.js', 'app-v85.css', 'app-v85.js', 'app-v86.css', 'app-v86.js', 'app-v87.css', 'app-v87.js', 'app-v88.css', 'app-v88.js', 'app-v89.css', 'app-v89.js', 'app-v90.css', 'app-v90.js', 'app-v91.css', 'app-v91.js', 'app-v92.css', 'app-v92.js', 'app-v93.css', 'app-v93.js', 'app-v94.css', 'app-v94.js', 'app-v95.css', 'app-v95.js', 'app-v96.css', 'app-v96.js', 'app-v97.css', 'app-v97.js', 'app-v98.css', 'app-v98.js', 'app-v99.css', 'app-v99.js', 'app-v100.css', 'app-v100.js', 'app-v107.css', 'app-v107.js', 'app-v119.css', 'app-v119.js', 'app-v130.css', 'app-v130.js', 'notes-manifest.json', 'notes/class-x-bengali-samas-note-view.html', 'notes/exam-upgrade-class-x-important-qa.html', 'notes/exam-upgrade-class-ix-important-qa.html', 'notes/exam-upgrade-class-viii-important-qa.html','app-v186.js','notes/class-x-mathematics-ch9-quadratic-surds-note-view.html','notes/class-x-mathematics-ch10-cyclic-quadrilateral-note-view.html','notes/class-x-mathematics-ch11-circumcircle-incircle-construction-note-view.html','notes/class-x-mathematics-ch12-sphere-note-view.html','notes/class-x-mathematics-ch13-variation-note-view.html','notes/class-x-mathematics-ch14-partnership-business-note-view.html','app-v187.js', 'app-v188.js','app-v189.js','app-v190.js','app-v191.js','notes/class-x-bengali-aay-aaro-bendhe-bendhe-thaki-detailed-note-view.html','notes/class-x-bengali-abhishek-detailed-note-view.html','notes/class-x-bengali-africa-detailed-note-view.html','notes/class-x-bengali-bangla-bhashay-bigyan-detailed-note-view.html','notes/class-x-bengali-hariye-jawa-kali-kolom-detailed-note-view.html','notes/class-x-bengali-koni-detailed-note-view.html','notes/class-x-bengali-nadir-bidroho-detailed-note-view.html','notes/class-x-bengali-oshukhi-ekjon-detailed-note-view.html','notes/class-x-bengali-ostrer-biruddhe-gaan-detailed-note-view.html','notes/class-x-bengali-proloyollas-detailed-note-view.html','notes/class-x-bengali-sindhutire-detailed-note-view.html','notes/class-x-bengali-sirajuddaula-detailed-note-view.html','notes/class-x-english-fathers-help-detailed-note-view.html','app-v192.js','app-v193.js','app-v194.js','app-v196.js','app-v197.js','class-x-mathematics-ch15-tangent-theorems-note-view.html','class-x-mathematics-ch16-right-circular-cone-note-view.html','class-x-mathematics-ch17-tangent-construction-note-view.html','class-x-mathematics-ch18-similarity-note-view.html','class-x-mathematics-ch19-solid-objects-real-life-problems-note-view.html','class-x-mathematics-ch20-trigonometry-angle-measurement-note-view.html','class-x-mathematics-ch21-mean-proportional-construction-note-view.html','class-x-mathematics-ch22-pythagoras-theorem-note-view.html','class-x-mathematics-ch23-trigonometric-ratios-identities-note-view.html','class-x-mathematics-ch24-complementary-angles-note-view.html','class-x-mathematics-ch25-heights-distances-note-view.html','class-x-mathematics-ch26-statistics-mean-median-ogive-mode-note-view.html','app-v200.js','app-v201.js','app-v202.js','notes/class-ix-english-bliss-lesson1-tales-of-bhola-grandpa-detailed-note-view.html','notes/class-viii-bengali-ch1-bojhaporha-detailed-note-view.html','notes/class-viii-bengali-ch10-dandao-detailed-note-view.html','notes/class-viii-bengali-ch11-chhonnchhara-detailed-note-view.html','notes/class-viii-bengali-ch12-pollisomaj-detailed-note-view.html','notes/class-viii-bengali-ch13-gachher-kotha-detailed-note-view.html','notes/class-viii-bengali-ch14-hawar-gaan-detailed-note-view.html','notes/class-viii-bengali-ch15-ki-kore-bujhbo-detailed-note-view.html','notes/class-viii-bengali-ch16-paraganr-du-prohor-detailed-note-view.html','notes/class-viii-bengali-ch2-odbhut-atitheyota-detailed-note-view.html','notes/class-viii-bengali-ch3-chandragupta-detailed-note-view.html','notes/class-viii-bengali-ch4-bonbhojoner-byapar-detailed-note-view.html','notes/class-viii-bengali-ch5-sobuj-jama-detailed-note-view.html','notes/class-viii-bengali-ch6-chithi-detailed-note-view.html','notes/class-viii-bengali-ch7-porobashi-detailed-note-view.html','notes/class-viii-bengali-ch8-pothcholti-detailed-note-view.html','notes/class-viii-bengali-ch9-ekti-chorui-pakhi-detailed-note-view.html','notes/class-viii-english-blossoms-lesson1-the-wind-cap-detailed-note-view.html','notes/class-viii-english-blossoms-lesson10-tales-of-childhood-detailed-note-view.html','notes/class-viii-english-blossoms-lesson11-midnight-express-detailed-note-view.html','notes/class-viii-english-blossoms-lesson12-someone-detailed-note-view.html','notes/class-viii-english-blossoms-lesson13-the-man-who-planted-trees-detailed-note-view.html','notes/class-viii-english-blossoms-lesson2-clouds-detailed-note-view.html','notes/class-viii-english-blossoms-lesson3-an-april-day-detailed-note-view.html','notes/class-viii-english-blossoms-lesson4-the-great-escape-detailed-note-view.html','notes/class-viii-english-blossoms-lesson5-princess-september-detailed-note-view.html','notes/class-viii-english-blossoms-lesson6-the-sea-detailed-note-view.html','notes/class-viii-english-blossoms-lesson7-a-kings-tale-detailed-note-view.html','notes/class-viii-english-blossoms-lesson8-the-happy-prince-detailed-note-view.html','notes/class-viii-english-blossoms-lesson9-summer-friends-detailed-note-view.html','app-v204.js','app-v206.js','app-v207.js','app-v208.js','app-v209.js','app-v210.js','app-v211.js', 'app-v212.js', 'app-v213.js','app-v217.js','app-v218.js', 'app-v219.js','app-v220.js','app-v221.js','app-v222.js', 'app-v225.js','app-v298.js','app-v294.js','app-v299.js',
  'app-v308.js?v=308','app-v310.js?v=310','app-v311.js?v=311','app-v312.js?v=312','app-v313.js?v=313','app-v314.js?v=314','app-v315.js?v=315','app-v316.js?v=316','app-v317.js?v=317','app-v318.js?v=318','app-v319.js?v=319','app-v320.js?v=320','app-v321.js?v=321','app-v322.js?v=322','app-v323.js?v=323','app-v324.js?v=324','app-v325.js?v=325','app-v326.js?v=326','app-v223.js','app-v224.js'];

self.addEventListener('install', (e) => {
  e.waitUntil(
    caches.open(CACHE)
      .then((c) => Promise.allSettled(CORE.map((u) => c.add(u))))
      .then(() => self.skipWaiting())
  );
});

self.addEventListener('activate', (e) => {
  e.waitUntil((async () => {
    const keys = await caches.keys();
    const hadOldCache = keys.some((k) => k !== CACHE);
    await Promise.all(keys.filter((k) => k !== CACHE).map((k) => caches.delete(k)));
    await self.clients.claim();
    if (hadOldCache) {
      /* v205: NEVER navigate/reload windows from the SW and NEVER show any
         update banner/popup. Tell the head guard instead: it applies the
         update silently — immediately on a fresh/untouched open, otherwise
         deferred until hidden/idle, with session+draft+place restored. */
      const wins = await self.clients.matchAll({ type: 'window', includeUncontrolled: true });
      const ver = (CACHE.match(/v(\d+)/) || [])[1] || '';
      wins.forEach((w) => { try { w.postMessage({ type: 'aeh-update', ver }); } catch (_) {} });
    }
  })());
});

self.addEventListener('fetch', (e) => {
  if (e.request.method !== 'GET') return;
  const url = new URL(e.request.url);
  if (url.origin !== location.origin) return; // Firebase, YouTube etc. pass through
  const isPage = url.pathname.endsWith('index.html') || url.pathname.endsWith('/');
  if (isPage) {
    // Network first, bypassing HTTP cache, so new versions always arrive.
    e.respondWith(
      fetch(e.request, { cache: 'no-store' })
        .then((r) => {
          const copy = r.clone();
          caches.open(CACHE).then((cc) => cc.put('index.html', copy));
          return r;
        })
        .catch(() => caches.match('index.html'))
    );
    return;
  }
  // Cache first for the shell assets (icons, manifest, app-vNNN files).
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
