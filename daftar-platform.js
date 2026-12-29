/*
  DAFTAR PLATFORM — satu-satunya file yang perlu diubah saat menambah
  atau memperbarui platform.

  1. Setiap kali ada perubahan (platform diganti, ditambah, atau dihapus),
     naikkan angka VERSI di bawah, misalnya 2026-12-19.1 menjadi 2026-12-19.2.
     Tanpa ini, HP yang sudah memasang aplikasi tetap memakai versi lama.
  2. Untuk menambah platform: buat folder baru berisi index.html, lalu
     tambahkan satu baris baru di daftar PLATFORM (salin baris yang mirip).
*/
self.VERSI = '2026-12-19.1';

self.PLATFORM = [
  { folder: 'peta-dunia',     judul: 'Peta Dunia Interaktif',      ket: '195 negara, bendera, ibu kota, dan kuis per benua.',            grup: 'Belajar',        warna: '#2D7FF9', ikon: 'bola-dunia' },
  { folder: 'peta-indonesia', judul: 'Peta Indonesia Interaktif',  ket: '38 provinsi dengan pakaian adat, rumah adat, dan budayanya.', grup: 'Belajar',        warna: '#E4572E', ikon: 'pulau' },
  { folder: 'lab-matematika', judul: 'Laboratorium Matematika 3D', ket: 'Bangun ruang, bangun datar, bilangan bulat, dan statistik.',  grup: 'Belajar',        warna: '#7B61FF', ikon: 'kubus' },
  { folder: 'belajar-bahasa', judul: 'Belajar Bahasa',             ket: 'Bahasa Indonesia, Inggris 30 hari, dan Arab untuk pemula.',  grup: 'Belajar',        warna: '#C8553D', ikon: 'buku' },
  { folder: 'tes-bakat',      judul: 'Tes Bakat Skolastik',        ket: 'Latihan verbal, numerik, figural, spasial, dan logika.',     grup: 'Belajar',        warna: '#4B2E83', ikon: 'lampu' },
  { folder: 'khutwah',        judul: 'Khutwah',                    ket: 'Jurnal langkah ibadah harian bergaya game.',                 grup: 'Catatan harian', warna: '#1F9D74', ikon: 'jejak' },
  { folder: 'saku-teduh',     judul: 'Saku Teduh',                 ket: 'Catatan keuangan harian dan tabungan impian.',               grup: 'Catatan harian', warna: '#5E9C5B', ikon: 'dompet' }
];
