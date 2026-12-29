# Ruang Belajar

Tujuh platform dalam satu aplikasi web yang bisa dipasang di Android:
Peta Dunia Interaktif, Peta Indonesia Interaktif, Laboratorium Matematika 3D,
Belajar Bahasa, Tes Bakat Skolastik (versi "Tes Kemampuan"), Khutwah, dan Saku Teduh.

## Isi folder

| Folder / file | Isinya |
|---|---|
| `index.html` | Beranda dengan menu semua platform |
| `daftar-platform.js` | Daftar platform dan nomor versi. **Satu-satunya file yang perlu diubah saat memperbarui.** |
| `peta-dunia/`, `peta-indonesia/`, ... | Satu folder untuk setiap platform, masing-masing berisi `index.html` |
| `manifest.webmanifest`, `ikon/` | Nama aplikasi dan ikon di layar HP |
| `sw.js`, `bersama/` | Mode tanpa internet, huruf, dan tombol kembali ke beranda. Tidak perlu diubah. |

## Unggah ke GitHub Pages (sekali saja)

Paling mudah dikerjakan dari laptop.

1. Masuk ke github.com (buat akun gratis kalau belum punya).
2. Klik **+** di kanan atas, pilih **New repository**. Beri nama, misalnya `ruang-belajar`.
   Pilih **Public**, lalu klik **Create repository**.
3. Di halaman repositori, klik **uploading an existing file** (atau **Add file → Upload files**).
4. Ekstrak zip di laptop dulu. Buka folder `aplikasi-android`, pilih **semua isinya**
   (bukan folder luarnya dan bukan file zip), lalu seret ke halaman GitHub.
   Pastikan `index.html` berada paling luar, sejajar dengan `sw.js`.
5. Klik **Commit changes** dan tunggu unggahan selesai.
6. Buka **Settings → Pages**. Di **Source** pilih **Deploy from a branch**,
   branch **main**, folder **/ (root)**, lalu **Save**.
7. Tunggu 1 sampai 3 menit. Alamatnya akan tampil di bagian atas halaman itu, bentuknya
   `https://NAMA-AKUN.github.io/ruang-belajar/`.

## Pasang di HP Android

1. Buka alamat tadi di **Chrome** Android saat ada internet.
2. Tunggu sampai beranda menulis "Semua platform sudah tersimpan di HP".
3. Ketuk **Pasang aplikasi** di beranda. Kalau tombol itu tidak muncul, ketuk menu **⋮**
   lalu **Instal aplikasi** atau **Tambahkan ke layar utama**.
4. Ikon Ruang Belajar muncul di layar HP. Setelah itu aplikasi bisa dibuka tanpa internet.

Dari dalam platform, kembali ke beranda dengan tombol kecil bergambar rumah di tepi kiri layar,
atau dengan tombol/gestur kembali di HP.

## Yang perlu diketahui

- **Data tersimpan di HP itu saja.** Catatan Khutwah dan Saku Teduh, profil Belajar Bahasa,
  dan riwayat Tes Bakat disimpan di Chrome HP tersebut. Catatan yang dibuat di dalam Claude
  tidak ikut pindah. Menghapus data Chrome atau mencopot aplikasi juga menghapus catatan ini.
- **Masih perlu internet:** foto tempat dan info Wikipedia di Peta Dunia (yang sudah pernah dibuka
  ikut tersimpan), tautan Wikipedia di Peta Indonesia, dan mikrofon di Saku Teduh.
- **Tidak tersedia di luar Claude:** baca foto struk otomatis di Saku Teduh. Isian manual tetap jalan.
- **Alamat situs bersifat publik:** siapa pun yang tahu alamatnya bisa membukanya.

## Memperbarui platform nanti

### Mengganti satu platform dengan versi baru
1. Ganti nama file HTML versi baru menjadi `index.html`.
2. Di GitHub, buka folder platform itu (misalnya `belajar-bahasa`), klik **Add file → Upload files**,
   unggah `index.html` yang baru, lalu **Commit changes**. File lama otomatis tertimpa.
3. Supaya tombol beranda dan ikon tetap muncul di platform itu, buka file barunya di GitHub
   (ikon pensil) dan tambahkan baris ini tepat sebelum `</body>`:
   ```html
   <script src="../bersama/sambung.js"></script>
   ```
   dan baris ini tepat setelah `<head>`:
   ```html
   <link rel="manifest" href="../manifest.webmanifest">
   ```
4. Buka `daftar-platform.js` (ikon pensil), naikkan angka `VERSI`, misalnya
   `'2026-12-19.1'` menjadi `'2026-12-19.2'`, lalu **Commit changes**.

Cara yang lebih mudah: kirim file versi baru ke Claude, nanti paketnya disiapkan ulang.

### Menambah platform baru
1. Buat folder baru, misalnya `vark-quran-ai`, berisi `index.html` platform itu
   (beserta file lain yang dibutuhkan), lalu tambahkan dua baris di atas ke `index.html`-nya.
2. Di `daftar-platform.js`, salin satu baris di daftar `PLATFORM`, ganti `folder`, `judul`, `ket`,
   `grup` dan `warna`. Pilihan `ikon`: `bola-dunia`, `pulau`, `kubus`, `buku`, `lampu`, `jejak`, `dompet`, `umum`.
3. Naikkan angka `VERSI`.

HP yang sudah memasang aplikasi akan mengambil versi baru saat dibuka dengan internet,
lalu beranda menawarkan **Muat ulang**.

## Asal file (19 Desember 2026)

| Platform | Diambil dari |
|---|---|
| Peta Dunia Interaktif | halaman "Peta Dunia Interaktif", versi 18 Des 2026 |
| Peta Indonesia Interaktif | halaman "Peta Indonesia Interaktif: 38 Provinsi (versi 9)" |
| Laboratorium Matematika 3D | halaman "Laboratorium Matematika 3D", versi 16 Des 2026 |
| Belajar Bahasa | halaman "Belajar Bahasa", versi 18 Des 2026 (dengan profil pengguna) |
| Tes Bakat Skolastik | halaman "Tes Kemampuan", versi 17 Des 2026 |
| Khutwah | file "Khutwah - jurnal langkah ibadah.html" dari Ibu |
| Saku Teduh | file "SakuTeduh.html" dari Ibu |

Perubahan pada salinan ini hanya: huruf Google disimpan di folder `bersama/huruf`, tambahan baris
manifest, ikon dan tombol beranda, serta pengganti kecil di Saku Teduh untuk unduhan CSV dan mikrofon.
Isi platformnya tidak diubah.
