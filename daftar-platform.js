/*
  DAFTAR PLATFORM — satu-satunya file yang perlu diubah saat menambah
  atau memperbarui platform.

  1. Setiap kali ada perubahan (platform diganti, ditambah, atau dihapus),
     naikkan angka VERSI di bawah, misalnya 2026-12-19.1 menjadi 2026-12-19.2.
     Tanpa ini, HP yang sudah memasang aplikasi tetap memakai versi lama.
  2. Untuk menambah platform: buat folder baru berisi index.html, lalu
     tambahkan satu baris baru di daftar PLATFORM (salin baris yang mirip).
*/
self.VERSI = '2026-12-29.2';

self.PLATFORM = [
  { folder: 'peta-dunia',     judul: 'Peta Dunia Interaktif',      ket: '195 negara, bendera, ibu kota, dan kuis per benua.',            grup: 'Belajar',        warna: '#2D7FF9', ikon: 'bola-dunia' },
  { folder: 'peta-indonesia', judul: 'Peta Indonesia Interaktif',  ket: '38 provinsi dengan pakaian adat, rumah adat, dan budayanya.', grup: 'Belajar',        warna: '#E4572E', ikon: 'pulau' },
  { folder: 'lab-matematika', judul: 'Laboratorium Matematika 3D', ket: 'Bangun ruang, bangun datar, bilangan bulat, dan statistik.',  grup: 'Belajar',        warna: '#7B61FF', ikon: 'kubus' },
  { folder: 'belajar-bahasa', judul: 'Belajar Bahasa',             ket: 'Bahasa Indonesia, Inggris 30 hari, dan Arab untuk pemula.',  grup: 'Belajar',        warna: '#C8553D', ikon: 'buku' },
  { folder: 'tes-bakat',      judul: 'Tes Bakat Skolastik',        ket: 'Latihan verbal, numerik, figural, spasial, dan logika.',     grup: 'Belajar',        warna: '#4B2E83', ikon: 'lampu' },
  { folder: 'khutwah',        judul: 'Khutwah',                    ket: 'Jurnal langkah ibadah harian bergaya game.',                 grup: 'Catatan harian', warna: '#1F9D74', ikon: 'jejak' },
  { folder: 'saku-teduh',     judul: 'Saku Teduh',                 ket: 'Catatan keuangan harian dan tabungan impian.',               grup: 'Catatan harian', warna: '#5E9C5B', ikon: 'dompet' },
  { folder: 'cerdas-ceria',   judul: 'Cerdas Ceria',               ket: 'Membaca, mengaji, sempoa, dan berhitung untuk balita dan pra-TK.', grup: 'Anak usia dini', warna: '#FF8A5B', ikon: 'umum',
    berkas: ['kembali.js', 'membaca/index.html', 'mengaji/index.html', 'mengaji/font/scheherazade-new-700.woff2',
             'sempoa/index.html', 'berhitung/index.html'].concat((
      'bunyi-a bunyi-b bunyi-c bunyi-d bunyi-e bunyi-e2 bunyi-f bunyi-g bunyi-h bunyi-i bunyi-j bunyi-k '+
      'bunyi-l bunyi-m bunyi-n bunyi-o bunyi-p bunyi-q bunyi-r bunyi-s bunyi-t bunyi-u bunyi-v bunyi-w '+
      'bunyi-x bunyi-y bunyi-z kata-anggur kata-apel kata-ayam kata-bola kata-buku kata-bunga kata-ikan '+
      'kata-itik kata-kucing kata-kuda kata-kunci kata-lampu kata-lemon kata-lilin kata-madu kata-mobil '+
      'kata-monyet kata-payung kata-pisang kata-pohon kata-sapi kata-sepatu kata-susu kata-tas '+
      'kata-tomat kata-topi kata-udang kata-ular kata-unta suku-ba suku-bi suku-bo suku-bu suku-ca '+
      'suku-ci suku-co suku-cu suku-da suku-di suku-do suku-du suku-fa suku-fi suku-fo suku-fu suku-ga '+
      'suku-gi suku-go suku-gu suku-ha suku-hi suku-ho suku-hu suku-ja suku-ji suku-jo suku-ju suku-ka '+
      'suku-ke suku-ki suku-ko suku-ku suku-la suku-li suku-lo suku-lu suku-ma suku-mi suku-mo suku-mu '+
      'suku-na suku-nga suku-ngi suku-ngo suku-ngu suku-ni suku-no suku-nu suku-nya suku-nyi suku-nyo '+
      'suku-nyu suku-pa suku-pi suku-po suku-pu suku-ra suku-ri suku-ro suku-ru suku-sa suku-se suku-si '+
      'suku-so suku-su suku-ta suku-ti suku-to suku-tu suku-va suku-vi suku-vo suku-vu suku-wa suku-wi '+
      'suku-wo suku-wu suku-ya suku-yi suku-yo suku-yu suku-za suku-zi suku-zo suku-zu '
    ).trim().split(' ').map(function (n) { return 'membaca/audio/' + n + '.mp3'; })) },
  { folder: 'latihan-tka-sd', judul: 'Latihan TKA SD',             ket: 'Tes pemetaan, program 30 hari, Persiapan TKA, dan Try Out Matematika dan Bahasa Indonesia.', grup: 'Belajar', warna: '#0E8A7E', ikon: 'buku' }
];
