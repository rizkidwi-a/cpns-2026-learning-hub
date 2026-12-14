# Telaah aplikasi · Bab 65 v0.2.0

[Paket](paket.json) berisi **110 soal orisinal: 30 TWK, 35 TIU, 45 TKP** (`b65-001`–`b65-110`). Tiga objek pilot **001, 034, dan 066 dipertahankan verbatim**, termasuk format objeknya, dan 107 soal lainnya ditulis untuk aplikasi. `bab` dan `judul` tetap; versi dan pengantar diperbarui untuk menandai paket penuh.

Pada [inventaris](inventaris.csv), hanya kolom `status_penulisan` dan `status_verifikasi` yang berubah: tiga butir tetap `pilot`, 107 menjadi `siap`, dan 110 ditandai `ditelaah` untuk **naskah aplikasi**. Label topik, `topik_id`, nomor, subtes, halaman, dan kunci PDF tetap. [Bobot TKP sumber](bobot-tkp.csv) tidak berubah satu byte pun; seluruh 225 bobotnya cocok dengan entri kunci cetak. Status `ditelaah` berarti penulis memeriksa kembali pokok soal, opsi, jawaban atau bobot, dan pembahasan. Bukan telaah independen, kalibrasi tingkat kesulitan, atau persetujuan rilis.

## Keputusan atas 17 temuan sumber

| No. | Temuan PDF | Penyelesaian pada naskah aplikasi |
|---|---|---|
| 005, 015, 025 | Daftar urusan absolut tidak menjawab legalitas pungutan kapal. | Tidak mengadili pungutan. 005 menguji klasifikasi yustisi dalam urusan absolut; 015 membedakan pelaksana daerah dari sumber APBN dalam urusan pemerintahan umum; 025 menguji kriteria lintas kabupaten/kota untuk pembagian urusan konkuren. |
| 031, 038, 045, 052, 059 | Tidak gagal belum membuktikan lulus. | 031 menurunkan bahwa kotak tanpa segel wajib tidak lolos; 038 mencari contoh penyangkal, bukan membalik syarat perlu; 045 menolak label merah dari pembuka yang bukan petugas inti; 052 menolak hak akses jika kedua alternatif syarat tidak ada; 059 menarik kesimpulan keberadaan dari satu contoh tanpa mengekstrapolasi jumlahnya. Tidak ada asumsi tersembunyi tentang siapa yang ikut seleksi. |
| 033, 054 | Pengecoh berulang, bukan kunci ganda. | 033 memakai dua operasi bergantian yang dinyatakan; 054 mengaitkan posisi genap dengan suku ganjil sebelumnya. Lima nilai berbeda; hasil masing-masing 54 dan 29. |
| 034, 041 | `X < Y` dan `2X = Y` sama-sama benar. | 034 mempertahankan pilot yang menanyakan selisih keluaran dua mesin: 12 kartu. 041 meminta satu nilai selisih akhir setelah dua transfer kupon: 12 kupon, bukan dua pernyataan perbandingan yang bisa sekaligus benar. |
| 037, 044, 051, 058, 065 | Relasi analogi terlalu longgar atau keliru. | Relasi diberi batas beserta arah: alat yang memilah lewat bukaan → bahan (037); satuan baku → besaran (044); tindakan → keadaan yang langsung diakhiri, bukan pelanggaran atau sanksi (051); komponen fisik → perangkat yang memerlukannya (058); pengganti sementara → pemegang peran yang biasa (065). Pengecoh diperiksa terhadap relasi yang dinyatakan, bukan terhadap kemiripan kosakata. |

[Catatan sumber](catatan-sumber.md) tetap menjadi rekam temuan PDF. Pencocokan pokok soal terhadap PDF Bab 65, antarpokok soal Bab 65, dan paket Bab 59–64 tidak menemukan rentetan delapan kata yang sama setelah normalisasi. Itu pemeriksaan frasa, bukan bukti orisinalitas dengan sendirinya. Premis, hal yang ditanyakan, dan jalur penyelesaian juga dibedakan: misalnya kerja-bersama PDF diganti transfer kupon atau pemakaian bensin per km, sedangkan permutasi urutan orang diganti penempatan petak, seleksi subset, pembagian alat, jadwal ruang-waktu dan urutan kunjungan dengan syarat eksplisit.

## TWK · rujukan dan batasnya

- **Otonomi (005, 015, 025):** [UU 23/2014 tentang Pemerintahan Daerah](https://peraturan.bpk.go.id/Details/38685/uu-no-23-tahun-2014), Pasal 9–13 dan Pasal 25 ayat (2), (5); cek naskah dan status perubahan pada JDIH BPK. Soal 025 hanya menilai kriteria Pasal 13, bukan menetapkan kewenangan atas suatu suburusan spesifik. Tidak dilakukan kajian sektoral pelayaran atau retribusi karena soal aplikasi tidak lagi menarik simpulan tentang pungutan itu.
- **Pemberhentian (008, 018, 028):** [UUD NRI Tahun 1945, himpunan MK](https://s.mkri.id/public/content/infoumum/regulation/pdf/UUD%20NRI%2045%20.pdf), Pasal 7A dan Pasal 7B ayat (1), (5), (7). Target ekonomi yang meleset sendiri bukan alasan Pasal 7A. Pada 018, 450 dari 600 memenuhi kuorum tiga perempat; diperlukan 300 suara, dua pertiga dari **yang hadir**. Pada 028, jalur meneruskan usul mensyaratkan pendapat DPR dinyatakan terbukti oleh MK.
- **Pengesahan UUD (003, 013, 023):** [pameran arsip ANRI](https://anri.go.id/download/pameran-arsip-virtual-lahirnya-pancasila-1590913496) dan naskah asli Pembukaan dalam himpunan MK. Pisahkan usulan/perumusan, Proklamasi 17 Agustus, dan keputusan penetapan PPKI 18 Agustus 1945. Rumusan Ketuhanan hasil penetapan bukan identik dengan rumusan Piagam Jakarta.
- **Gratifikasi (004, 014, 024):** [UU 20/2001](https://cms.kpk.go.id/storage/3938/uu202001.pdf), Pasal 12B–12C dan penjelasan, [definisi KPK](https://www.kpk.go.id/id/faq/gratifikasi/apakah-yang-dimaksud-dengan-gratifikasi), serta [Peraturan KPK 1/2026](https://cms.kpk.go.id/storage/tinymce/uploads/pdf/1770200232_Peraturan%20KPK%20Nomor%201%20Tahun%202026.pdf) (perubahan atas Peraturan KPK 2/2019). Pinjaman tanpa bunga dapat berupa gratifikasi; tolak manfaat terkait jabatan yang berlawanan dengan kewajiban. Jika manfaat yang wajib dilaporkan sudah diterima, laporkan; tenggat ke KPK **30 hari kerja terhitung sejak diterima**, bukan sejak urusan pemberi selesai.
- **Konflik kepentingan (006, 016, 026):** [PermenPANRB 17/2024](https://peraturan.bpk.go.id/Download/367447/2024permenpanrb017.pdf), terutama Pasal 5–8 dan 23–26. Periksa sumber kepentingan, pengaruh substantif meski tanpa hak suara, serta perbedaan pencatatan potensi dan deklarasi aktual. Kasus tidak menilai unsur pidana atau menetapkan keputusan perkara nyata.
- **Bahasa dan nilai kebangsaan:** periksa ketepatan pelaku dan cakupan pembatas, akses nyata dan ukuran distribusi, konteks atau jejak koreksi informasi, serta perbedaan perilaku konkret dari identitas atau kritik. Kasus anti-stigma tidak menyimpulkan kategori pidana dari contoh fiktif.

## TIU · hitung ulang dan uji kendala

| No. | Hitung ulang | Hasil unik |
|---|---|---|
| 033 | `(30−3)×2` | 54 |
| 034 | `(84/7−110/10)×12` | 12 kartu |
| 035 | `45.000/(5.000−2.000)`; 14 kartu belum menutup biaya | 15 kartu |
| 036 | `90/(72/60)` | 75 km/jam |
| 040 | `8+3+5+7+9+11` | 43 |
| 041 | Setelah transfer: `117−39` dan `27+39` | 12 kupon |
| 042 | `(1,4×0,8−1)×100%` | 12% |
| 043 | `12×0,5/(20−12)` jam setelah 07.30 | 08.15 |
| 047 | `4, 7, 9, 14, 21, 33` | 33 |
| 048 | `0,18×300−0,12×400` | 6 g |
| 049 | `4×12.500/5` | Rp10.000 |
| 050 | `144/(72/48+72/36)` | 41 1/7 km/jam |
| 054 | `2×15−1` | 29 |
| 055 | `(4,8/80−6/120)×150` | 1,5 L |
| 056 | `160.000×0,9×6/8` | Rp108.000 |
| 057 | `360/(3+5)` | 45 detik |
| 061 | `3×56−4` | 164 |
| 062 | `160/(4×5)−105/(3×5)` | 1 unit per jam-orang |
| 063 | `(480.000−60.000)×1,05` | Rp441.000 |
| 064 | `(18/60)/(1/40−1/50)` | 60 km |

Enumerasi menghasilkan satu solusi per soal analitis: **032** urutan petak kosong–B–A–C–D; **039** C, D, E; **046** P kompas, Q meteran, R kamera; **053** B/C pukul 09.00 di Utara/Selatan dan A/D pukul 10.00 di Utara/Selatan; **060** J–K–M–L. Kunci logika dan analogi diperiksa terhadap premis dan kelima opsi, tidak diwarisi dari PDF.

## TKP · dasar pembobotan

Masing-masing dari 45 kasus memiliki lima tindakan, bobot **1–5 masing-masing tepat sekali**, lima alasan yang mengikuti urutan opsi, serta pembeda tindakan bernilai 4 dan 5. Bobot aplikasi tidak menggunakan urutan bobot cetak. Pemeringkatan bergantung pada kondisi dalam soal; jika kewenangan, waktu, kesiapan, atau akses berubah, peringkat dapat berubah. Contoh:

- **067:** akses alternatif aman mendapat 4; memenuhi permintaan pembacaan saat itu di tempat privat mendapat 5.
- **074:** eskalasi tepat karena negosiasi sudah gagal, kewenangan ada pada kepala operasi, dan tenggat 30 menit; membawa dua opsi yang telah dihitung memberi dasar keputusan, bukan sekadar menambah panjang jawaban.
- **082:** akses baca terbatas yang perlu dicabut manual mendapat 4; kedaluwarsa yang sudah tersedia mengunci durasi dan mendapat 5.
- **093:** memesan sesuai kebutuhan privat mendapat 4; label bahan juga memungkinkan pemilihan tanpa mengungkap alasan pribadi dan mendapat 5.
- **096:** koreksi narasi utama mendapat 4; memastikan latihan tidak mengulangi stigma mendapat 5.
- **101:** menandai subtotal 9/10 mendapat 4; menentukan jalur dan waktu pembaruan menutup risiko angka parsial dipakai sebagai angka final (5).

Posisi bobot 5 tersebar merata pada setiap subtes. Pada 11 dari 45 soal TKP, opsi 5 adalah opsi terpanjang atau seri terpanjang. Ini rubrik latihan, bukan rubrik resmi BKN dan bukan pengganti kebijakan instansi dalam kasus nyata.

## Verifikasi teknis dan batas uji

- **Sebelum pergantian atomik:** JSON kandidat lolos pemeriksaan urutan, komposisi, kesesuaian ID/topik/katalog, lima opsi unik, distribusi bobot, 225 alasan TKP, dan kesamaan byte tiga objek pilot. Diperiksa juga 20 nilai numerik, 5 enumerasi dan metadata sumber. Setelah lulus, paket dan CSV status diganti atomik per berkas.
- **Repo/frontend:** `python -B -m unittest discover -s tests -p 'test_*.py'` (4 lulus), `git diff --check -- content/bab-65`, `pnpm check`, dan `pnpm typecheck --incremental false` lulus. Build produksi Vite memakai `--outDir /tmp/cpns65-rda/dist` dan menyalin `env.json` ke sana agar setara dengan langkah build frontend tanpa menulis `src/frontend/dist`. Peringatan yang muncul hanya data Browserslist yang sudah lama; tidak ada pembaruan dependensi.
- **Browser Chromium terisolasi:** [Latihan Bab 65](http://127.0.0.1:43543/latihan#bab-65) tetap memilih bab itu saat muat ulang. Diuji ketiga kartu 30/35/45, satu soal per layar, soal pertama dan terakhir per subtes, daftar nomor, umpan balik, lima alasan TKP (066 dan 110), serta reset per subtes.
- **Tryout dari tombol paket:** [Tryout Bab 65](http://127.0.0.1:43543/tryout/bab-65), judul tanpa versi, 110 nomor, timer 100 menit, pilihan dapat diubah dan tanda ragu-ragu bertahan setelah navigasi. Tidak ada pembahasan atau bobot saat ujian. Jawaban uji pada 001/033/066/110 menghasilkan TWK 5, TIU 5, TKP 9, **19/550**. Hasil membuka 110 ulasan; tombol ulang menuju Bab 65. Riwayat tampil tanpa versi, dengan `bab: 65` dan `versi: 0.2.0` tetap disimpan di browser. Panel nomor pada viewport seluler memuat 110 nomor dan dapat membuka soal terakhir.
- **Regresi dan batas:** latihan serta rute Tryout Bab 64 tetap menggunakan paket sendiri. Bank umum masih menampilkan tiga tab subtes dan pindah tab; pengujian memblokir jaringan nonlokal sehingga tidak mencakup pemuatan soal bank dari backend, autentikasi, atau sinkronisasi akun. Tidak menguji seluruh kondisi aksesibilitas atau menunggu waktu ujian habis. Server loopback terisolasi hanya menyajikan build sementara untuk peninjauan; `dist` repo dan server preview utama tidak disentuh. Tidak ada commit, push, atau deploy, dan Bab 66 tidak dikerjakan.
