/* Service worker: menyimpan semua platform di HP supaya bisa dibuka tanpa internet.
   File ini tidak perlu diubah. Versi diatur di daftar-platform.js. */
importScripts('daftar-platform.js', 'bersama/berkas-bersama.js');

const AWALAN = 'ruang-belajar-';
const CACHE_UTAMA = AWALAN + self.VERSI;
const CACHE_LUAR = AWALAN + 'luar';          // foto Wikipedia, huruf Google, dll.
const BATAS_LUAR = 400;                       // jumlah berkas luar yang disimpan paling banyak

const HOST_LUAR = [
  'fonts.googleapis.com', 'fonts.gstatic.com',
  'upload.wikimedia.org', 'commons.wikimedia.org',
  'en.wikipedia.org', 'id.wikipedia.org'
];

function daftarBerkas() {
  const b = ['index.html', 'manifest.webmanifest', 'daftar-platform.js'];
  (self.BERKAS_BERSAMA || []).forEach(f => b.push(f));
  (self.PLATFORM || []).forEach(p => {
    b.push(p.folder + '/index.html');   // alamat folder/ dilayani dari folder/index.html
    (p.berkas || []).forEach(f => b.push(p.folder + '/' + f));
  });
  return b;
}

self.addEventListener('install', e => {
  e.waitUntil((async () => {
    const c = await caches.open(CACHE_UTAMA);
    // Satu per satu, supaya satu berkas yang gagal tidak menggagalkan semuanya.
    await Promise.all(daftarBerkas().map(async u => {
      try {
        const r = await fetch(new Request(u, { cache: 'reload' }));
        if (r.ok) await c.put(u, r);
      } catch (err) { /* dicoba lagi saat berkas dibuka */ }
    }));
    await self.skipWaiting();
  })());
});

self.addEventListener('activate', e => {
  e.waitUntil((async () => {
    const nama = await caches.keys();
    await Promise.all(nama.filter(n => n.startsWith(AWALAN) && n !== CACHE_UTAMA && n !== CACHE_LUAR)
      .map(n => caches.delete(n)));
    await self.clients.claim();
  })());
});

async function rapikanLuar(c) {
  const k = await c.keys();
  for (let i = 0; i < k.length - BATAS_LUAR; i++) await c.delete(k[i]);
}

self.addEventListener('fetch', e => {
  const req = e.request;
  if (req.method !== 'GET') return;
  const url = new URL(req.url);

  // Berkas aplikasi sendiri: ambil dari HP dulu, internet kalau belum ada.
  if (url.origin === self.location.origin) {
    e.respondWith((async () => {
      const c = await caches.open(CACHE_UTAMA);
      let hit = await c.match(req, { ignoreSearch: true });
      if (!hit && url.pathname.endsWith('/')) hit = await c.match(url.pathname + 'index.html');
      if (hit) return hit;
      try {
        const r = await fetch(req);
        if (r.ok) c.put(req, r.clone());
        return r;
      } catch (err) {
        if (req.mode === 'navigate') {
          const beranda = await c.match('index.html');
          if (beranda) return beranda;
        }
        return new Response('Tidak ada internet dan berkas ini belum tersimpan.', {
          status: 503, headers: { 'Content-Type': 'text/plain; charset=utf-8' }
        });
      }
    })());
    return;
  }

  // Huruf, foto, dan info dari Wikipedia: pakai internet kalau ada, simpan salinannya.
  if (HOST_LUAR.includes(url.hostname)) {
    e.respondWith((async () => {
      const c = await caches.open(CACHE_LUAR);
      const font = url.hostname.startsWith('fonts.');
      if (font) {
        const hit = await c.match(req);
        if (hit) return hit;
      }
      try {
        const r = await fetch(req);
        if (r.ok || r.type === 'opaque') { await c.put(req, r.clone()); rapikanLuar(c); }
        return r;
      } catch (err) {
        const hit = await c.match(req);
        if (hit) return hit;
        throw err;
      }
    })());
  }
});

self.addEventListener('message', e => {
  if (e.data === 'cek-offline') {
    e.waitUntil((async () => {
      const c = await caches.open(CACHE_UTAMA);
      const hasil = {};
      for (const p of self.PLATFORM) hasil[p.folder] = !!(await c.match(p.folder + '/index.html'));
      e.source && e.source.postMessage({ jenis: 'status-offline', versi: self.VERSI, hasil });
    })());
  }
});
