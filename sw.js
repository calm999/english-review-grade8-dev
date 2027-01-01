const CORE_CACHE = 'en-review-g8-dev-v37';
const MEDIA_CACHE = 'en-review-g8-dev-media-v1';

const CORE_ASSETS = [
  './',
  './index.html',
  './styles.css?v=37-dev',
  './app.js?v=37-dev',
  './units_data.json?v=37-dev',
  './assets/tts/tts_manifest.json?v=37-dev',
  './vendor/pdf.min.js',
  './vendor/pdf.worker.min.js',
  './manifest.json',
  './icon.svg'
];

const inFlightMedia = new Set();

function guessContentType(pathname) {
  const lower = pathname.toLowerCase();
  if (lower.endsWith('.mp3')) return 'audio/mpeg';
  if (lower.endsWith('.webp')) return 'image/webp';
  if (lower.endsWith('.png')) return 'image/png';
  if (lower.endsWith('.jpg') || lower.endsWith('.jpeg')) return 'image/jpeg';
  if (lower.endsWith('.pdf')) return 'application/pdf';
  if (lower.endsWith('.svg')) return 'image/svg+xml';
  return 'application/octet-stream';
}

async function buildRangeResponse(cachedResponse, rangeHeader, pathname) {
  const buffer = await cachedResponse.arrayBuffer();
  const total = buffer.byteLength;
  if (total === 0) return null;
  const match = /^bytes=(\d*)-(\d*)$/i.exec((rangeHeader || '').trim());

  if (!match) {
    return new Response(buffer, {
      status: 200,
      statusText: 'OK',
      headers: {
        'Content-Type': cachedResponse.headers.get('content-type') || guessContentType(pathname),
        'Content-Length': String(total),
        'Accept-Ranges': 'bytes'
      }
    });
  }

  const startStr = match[1];
  const endStr = match[2];
  let start = 0;
  let end = total - 1;

  if (startStr === '' && endStr !== '') {
    const suffix = Number(endStr);
    start = Math.max(0, total - suffix);
    end = total - 1;
  } else {
    start = startStr === '' ? 0 : Number(startStr);
    end = endStr === '' ? total - 1 : Number(endStr);
  }

  end = Math.min(end, total - 1);

  if (Number.isNaN(start) || Number.isNaN(end) || start < 0 || start >= total || start > end) {
    return new Response(null, {
      status: 416,
      statusText: 'Range Not Satisfiable',
      headers: {
        'Content-Range': `bytes */${total}`
      }
    });
  }

  const slice = buffer.slice(start, end + 1);
  return new Response(slice, {
    status: 206,
    statusText: 'Partial Content',
    headers: {
      'Content-Type': cachedResponse.headers.get('content-type') || guessContentType(pathname),
      'Content-Range': `bytes ${start}-${end}/${total}`,
      'Content-Length': String(slice.byteLength),
      'Accept-Ranges': 'bytes'
    }
  });
}

async function cacheFullMediaInBackground(cleanUrl) {
  if (inFlightMedia.has(cleanUrl)) return;
  inFlightMedia.add(cleanUrl);
  try {
    const cache = await caches.open(MEDIA_CACHE);
    const existing = await cache.match(cleanUrl);
    if (existing && existing.status === 200) return;
    const fullResp = await fetch(cleanUrl, { cache: 'default' });
    const cl = Number(fullResp?.headers?.get('content-length') || '1');
    if (fullResp && fullResp.status === 200 && cl > 0) {
      await cache.put(cleanUrl, fullResp);
    }
  } catch {
    // تجاهل أخطاء التخزين التلقائي في الخلفية
  } finally {
    inFlightMedia.delete(cleanUrl);
  }
}

async function handleMediaRequest(event, url) {
  const cleanUrl = `${url.origin}${url.pathname}`;
  const rangeHeader = event.request.headers.get('range');
  const cache = await caches.open(MEDIA_CACHE);
  const cached = await cache.match(cleanUrl);

  if (cached && cached.status === 200) {
    if (rangeHeader) {
      const rangeResp = await buildRangeResponse(cached.clone(), rangeHeader, url.pathname);
      if (rangeResp) return rangeResp;
      await cache.delete(cleanUrl).catch(() => {});
    } else {
      const cl = cached.headers.get('content-length');
      if (cl !== '0') return cached;
      await cache.delete(cleanUrl).catch(() => {});
    }
  } else if (cached) {
    await cache.delete(cleanUrl).catch(() => {});
  }

  try {
    let netResp = await fetch(event.request);
    if (netResp && netResp.status === 416 && rangeHeader) {
      netResp = await fetch(cleanUrl);
    }
    const cl = Number(netResp?.headers?.get('content-length') || '1');
    if (netResp && netResp.status === 200 && !rangeHeader && cl > 0) {
      const clone = netResp.clone();
      event.waitUntil(cache.put(cleanUrl, clone).catch(() => {}));
    } else if (netResp && (netResp.status === 200 || netResp.status === 206) && rangeHeader) {
      event.waitUntil(cacheFullMediaInBackground(cleanUrl));
    }
    return netResp;
  } catch {
    return new Response('', {
      status: 503,
      statusText: 'Offline - Media Not Cached'
    });
  }
}

async function handleCoreRequest(event) {
  try {
    const netResp = await fetch(event.request, { cache: 'no-cache' });
    if (netResp && netResp.status === 200 && netResp.type === 'basic') {
      const clone = netResp.clone();
      event.waitUntil(
        caches.open(CORE_CACHE).then((cache) => cache.put(event.request, clone)).catch(() => {})
      );
      return netResp;
    }
    if (netResp && netResp.ok) return netResp;
    const cachedFallback =
      (await caches.match(event.request)) ||
      (await caches.match(event.request, { ignoreSearch: true }));
    if (cachedFallback) return cachedFallback;
    return netResp;
  } catch {
    const exact = await caches.match(event.request);
    if (exact) return exact;

    if (event.request.mode === 'navigate') {
      const htmlFallback = (await caches.match('./index.html')) || (await caches.match('./'));
      if (htmlFallback) return htmlFallback;
    }

    const loose = await caches.match(event.request, { ignoreSearch: true });
    if (loose) return loose;

    return new Response('', {
      status: 503,
      statusText: 'Offline'
    });
  }
}

self.addEventListener('install', (event) => {
  event.waitUntil(
    caches.open(CORE_CACHE).then((cache) => cache.addAll(CORE_ASSETS))
  );
  self.skipWaiting();
});

self.addEventListener('activate', (event) => {
  const keep = new Set([CORE_CACHE, MEDIA_CACHE]);
  event.waitUntil(
    caches.keys().then((keys) =>
      Promise.all(keys.filter((k) => !keep.has(k)).map((k) => caches.delete(k)))
    )
  );
  self.clients.claim();
});

self.addEventListener('fetch', (event) => {
  if (event.request.method !== 'GET') return;
  const url = new URL(event.request.url);
  if (url.origin !== self.location.origin) return;
  if (url.searchParams.has('_ts') || url.searchParams.has('_nocache') || url.searchParams.has('_updated')) {
    return;
  }

  if (url.pathname.includes('/assets/') && !url.pathname.endsWith('.json')) {
    event.respondWith(handleMediaRequest(event, url));
    return;
  }

  event.respondWith(handleCoreRequest(event));
});
