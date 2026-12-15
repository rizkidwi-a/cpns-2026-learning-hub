# Mulai di sini: sesi ekstraksi paket SKD berikutnya

**Titik lanjut:** [Bab 49–58](bedah-bab-49-58.md) menjadi **Paket 11–20**. Konten dan build produksi yang telah diuji lewat preview lokal disertakan di `main`; belum dipublikasikan ke Caffeine. Lihat `validasi-sumber.csv` per bab untuk membedakan kunci PDF dari hasil telaah. Nomor tampilan paket baru ditentukan oleh `nomor_paket`, bukan urutan folder.

**Arsip sebelumnya:** Bab 59–68 sudah lengkap sebagai **Paket 1–10** (1.100 soal). Tidak ada bab dari PDF ini yang menunggu ekstraksi. Paket, pemilih tryout, dan build teroptimasi disertakan di `main`. Preview build telah diuji lokal; publikasi perubahan ini ke Caffeine merupakan tahap terpisah dan belum dilakukan.

## Rekam pekerjaan dan status rilis

| Tahap | Hasil | Status |
|---|---|---|
| Paket awal | Bab 59 dan 60 menjadi acuan alur latihan dan tryout. | Publikasi kedua bab ini sebelumnya dikonfirmasi pengguna. |
| Inventaris Bab 61–68 | 880 nomor dicocokkan dengan halaman dan kunci sumber; lima bobot cetak per nomor TKP dipertahankan. Setiap bab memiliki `inventaris.csv`, `bobot-tkp.csv`, dan `catatan-sumber.md`. | Delapan commit di `main`, terakhir `46eb45c`. PDF tidak masuk Git. |
| Paket interaktif | Dari 3 pilot per bab ditambahkan 107 soal orisinal per bab. Delapan paket v0.2.0 masing-masing berisi 30 TWK, 35 TIU, 45 TKP. Telaah penulis, penanganan ambiguitas, dan batas verifikasi ada di `content/bab-N/telaah-aplikasi.md` (misalnya [Bab 68](../content/bab-68/telaah-aplikasi.md)). | Konten, UI, dan build di `main` pada `526148b`. Telaah penulis bukan telaah independen. |
| Pilihan paket | Nama tampilan Paket 1–10, dengan nomor paket = nomor bab − 58. Menu Latihan dan Tryout hanya menawarkan paket; opsi bank umum yang sempat bernama **test** dihapus dari kedua menu. Keduanya membuka Paket 1 secara default. URL dan identitas hasil lama tetap memakai nomor bab. | Source dan build di `main` pada `931e7ed`; tidak ada publikasi Caffeine dalam tahap ini. |
| Kecepatan akses | Beranda hanya memuat indeks paket. Vite memisahkan isi soal per paket dan meminifikasi build. Latihan hanya merender paket aktif; saat berpindah paket, jawaban tetap tersimpan selama halaman terbuka. | Source dan build produksi disertakan bersama catatan ini di `main`. Uji browser lokal lulus; belum dipublikasikan ke Caffeine. |

### Hasil pengukuran optimasi lokal

Median tiga percobaan Chromium pada preview build produksi. Setiap percobaan memakai konteks browser baru (cache awal kosong), viewport 390 × 844, latensi simulasi 100 ms, dan laju unduh 500.000 byte/detik. Ukuran gzip dihitung dari berkas JavaScript awal, bukan dari transfer situs live.

| Metrik | Sebelum | Sesudah |
|---|---:|---:|
| JavaScript awal (gzip) | 828 KB | 288 KB |
| Beranda hingga judul utama terlihat | 2,42 detik | 0,97 detik |
| Dari klik Paket 10 di Latihan sampai opsi TWK pertama tersedia | 85 ms | 247 ms |

Beranda lebih cepat, dengan tambahan waktu saat membuka paket yang belum dimuat. Uji jaringan browser memastikan beranda tidak meminta berkas soal dan kembali ke paket yang sudah dibuka tidak mengunduhnya lagi. Empat tes Python, lint, typecheck, dan build lulus; jawaban latihan setelah pindah paket, hasil tryout, dan tombol ulang diuji. Angka di atas **bukan pengukuran Caffeine** dan tidak mencakup backend/login.

## Yang disepakati
- Satu paket utuh per bab: 1–30 TWK, 31–65 TIU, 66–110 TKP. Data latihan dan tryout bersumber dari JSON yang sama. ID stabil seperti `b59-001`; ID topik lintas bab dari `content/topik.json`. Mode lintas topik adalah rencana, bukan fitur yang sudah live.
- UI yang disukai: pilih paket → tiga kartu TWK/TIU/TKP → satu soal per layar; daftar nomor opsional. Tryout terpisah dari kartu, memakai halaman ujian yang sama, 100 menit; peserta boleh mengubah jawaban dan menandai ragu-ragu. Pembahasan hanya setelah selesai. Ringkasan hasil tryout **paket** menyimpan bab dan versi di browser, tidak disinkronkan ke riwayat akun. Bank soal umum tidak lagi ditawarkan dari kedua menu; perubahan ini tidak menghapus data backend.
- PDF menjadi rujukan *tema*, bukan kunci mutlak. Tulis kasus/soal dan pembahasan orisinal: untuk TIU selesaikan dulu, lalu cek tepat satu opsi benar; untuk TKP jelaskan bobot tiap opsi dan mengapa 4 berbeda dari 5. Bobot latihan bukan rubrik resmi BKN. Jangan menyamakan lulus tes struktur dengan verifikasi isi.

## Langkah pertama sesi baru
1. Buka repo `/home/rda/Projects/cpns-2026-learning-hub`; cek status Git. Baca `docs/adr/0001-paket-latihan-per-bab.md`, `docs/playbook-paket-latihan.md`, dan `docs/bedah-bab-59.md` (contoh masalah sumber: no. 32 ambigu, no. 34 berkunci ganda).
2. Sumber lokal: `/home/rda/Downloads/59_sampai_68_Arsip_Latihan_Soal_CPNS_2026_XCOM_Sebelahkampus-0.pdf` (380 halaman, Bab 59–68). Jangan commit PDF. Gunakan `pdftotext -layout` dengan penanda halaman tetap; tentukan awal/akhir bab dari judul dan bagian kunci, bukan asumsi jumlah halaman per bab. Seluruh Bab 59–68 sudah diinventarisasi; gunakan langkah ekstraksi ini hanya untuk sumber baru atau koreksi terarah.
3. Dahulukan **inventaris sumber**, bukan penambahan UI: buat `content/bab-N/inventaris.csv` untuk bab baru mengikuti format Bab 59–60, pertahankan label asli, catat halaman soal/kunci, subtes, kunci sumber, ID topik, dan status telaah. Periksa 110 nomor unik, opsi/kunci ambigu, serta lima bobot TKP. Pisahkan temuan sumber dari keputusan untuk soal aplikasi. Jangan menandai soal siap atau dipublikasikan hanya karena sudah diekstrak.
4. Jika diminta lanjut implementasi, gunakan `content/bab-49/paket.json` sebagai contoh (termasuk `nomor_paket`, `versi`, `topik_id`, `alasan_opsi` TKP). Di build lokal teroptimasi, `src/frontend/vite.config.js` membentuk indeks paket saat build, `lib/paket.ts` memuat JSON yang dipilih, dan `components/IsiPaket.tsx` menangani pemuatan serta cache. Tryout menggunakan rute bersama `/tryout/$slug`; periksa tautan ulang hasil, bukan menambah rute per bab. Jangan membuat salinan halaman tryout untuk tiap bab. Sebelum mengirim tautan preview, jalankan cek browser pada [playbook](playbook-paket-latihan.md); CSV bukan pengganti halaman Latihan.
5. Dari root: `python -B -m unittest discover -s tests -p 'test_*.py'`. Dari `src/frontend`: `pnpm check`, `pnpm typecheck`, `pnpm build` (di mesin ini: `export MISE_NODE_VERSION=26.13.0`; bila instalasi sharp bermasalah: `SHARP_IGNORE_GLOBAL_LIBVIPS=1 pnpm install --frozen-lockfile`). **Jangan lewatkan `pnpm check`**: sebelumnya Vite dan TypeScript lulus tetapi impor ditolak oleh lint Biome. Saat rilis yang disetujui, sertakan build `src/frontend/dist` dengan aset yang dirujuk HTML, impor `main` di Caffeine, periksa Preview, baru publikasikan. Ekstraksi saja tidak memerlukan push atau deploy.
