# Telaah aplikasi · Bab 66 v0.2.0

[Paket](paket.json) berisi **110 soal orisinal: 30 TWK, 35 TIU, dan 45 TKP** (`b66-001`–`b66-110`). Tiga objek pilot **001, 033, dan 066** dipertahankan identik byte per byte; 107 soal ditulis untuk aplikasi. Latihan dan tryout menggunakan JSON yang sama melalui registrasi paket yang sudah ada.

[Inventaris](inventaris.csv) hanya berubah di `status_penulisan` dan `status_verifikasi`: tiga butir tetap `pilot`, 107 menjadi `siap`, dan seluruhnya `ditelaah` untuk **naskah aplikasi**. Nomor, subtes, ID dan label topik, halaman, dan kunci tetap. [Bobot TKP sumber](bobot-tkp.csv) tidak berubah satu byte pun. Label, halaman awal, dan kunci 110 soal serta 225 bobot TKP dicocokkan kembali dengan PDF Bab 66 hlm. 267–305. `Ditelaah` mencatat pemeriksaan penulis, bukan telaah independen, uji psikometrik, atau persetujuan rilis.

## Keputusan atas 19 temuan PDF

| Nomor | Temuan sumber | Keputusan untuk aplikasi |
|---|---|---|
| 004, 014, 024 | Daftar urusan absolut tidak dengan sendirinya menetapkan status pungutan kapal. | Tidak membuat kesimpulan tentang pungutan pelayaran. Uji perbedaan kewenangan dan pelaksanaan melalui dekonsentrasi (004), standar pelayanan minimal dalam urusan wajib (014), dan urusan pilihan sebagai bagian urusan konkuren (024). |
| 031, 038, 045, 052, 059 | Tidak gagal bukan bukti lulus jika keikutsertaan dan ruang hasil tidak jelas. | 031 menyatakan keikutsertaan, hasil biner, dan syarat perlu. 038 meminta satu keadaan yang mungkin. 045 meminta contoh penyangkal. 052 menguji ketidakpastian pada syarat alternatif. 059 hanya menarik simpulan keberadaan yang dijamin premis. |
| 033, 040, 047, 054 | Pengecoh identik. | Pilot 033 tetap; 040 memakai rekurensi dua suku, 047 menetapkan dua lajur dan menanyakan jumlah, 054 menetapkan rumus berdasarkan posisi. Semua lima nilai berbeda. |
| 039 | Dua Kane tidak dapat dibedakan dan dua opsi identik. | Rute memilih tiga dari empat pos berlabel unik, satu solusi; tidak ada nama yang merujuk ke dua entitas. |
| 055 | Dua pernyataan perbandingan sama-sama benar. | Tanyakan satu nilai selisih waktu (4,5 menit) dengan lima nilai berbeda; bukan kumpulan pertidaksamaan yang bisa sama-sama benar. |
| 037, 044, 051, 058, 065 | Analogi terlalu longgar, dua pasangan cocok, atau relasi salah. | Definisikan arah relasi dan batasnya: tindakan perbaikan → cacat yang diperbaiki (037), komponen kerja pengganti → alat (044), alat ukur → **besaran**, bukan satuan (051), daftar → aturan pengurutan (058), serta larangan → tindakan yang melanggarnya, bukan akibat atau sanksi (065). |

Sumber tetap menjadi rujukan kemampuan, bukan redaksi atau kunci soal aplikasi. Cek rentetan delapan kata setelah normalisasi tidak menemukan kecocokan antarpokok soal Bab 66, dengan pokok soal PDF Bab 66, atau dengan paket Bab 59–65. Cek frasa saja tidak membuktikan orisinalitas; variasi diperiksa juga pada batas kasus, yang diminta, dan cara menyelesaikannya.

## TWK · rujukan yang diperiksa

- **Pengesahan UUD (002, 012, 022):** [Pameran Arsip ANRI](https://anri.go.id/download/pameran-arsip-virtual-lahirnya-pancasila-1590913496), terutama notula dan keputusan PPKI di hlm. 28–32, serta naskah Pembukaan dalam [himpunan MK](https://s.mkri.id/public/content/infoumum/regulation/pdf/UUD%20NRI%2045%20.pdf). Bedakan usulan 1 Juni, rancangan 22 Juni, Proklamasi 17 Agustus, dan penetapan UUD 18 Agustus 1945; PPKI juga memilih Presiden dan Wakil Presiden pada sidang 18 Agustus.
- **Otonomi (004, 014, 024):** [UU 23/2014 tentang Pemerintahan Daerah](https://peraturan.bpk.go.id/Details/38685/uu-no-23-tahun-2014), Pasal 1 angka 15, Pasal 9–12 dan Pasal 18; cek naskah dan status perubahan di JDIH BPK. Soal tidak menetapkan siapa berwenang memungut retribusi pada kasus pelayaran. Pada 014, pembeda hanya metode operasional; kewajiban memenuhi standar tidak berubah.
- **Pemberhentian (007, 017, 027):** [UUD NRI Tahun 1945](https://s.mkri.id/public/content/infoumum/regulation/pdf/UUD%20NRI%2045%20.pdf), Pasal 7B ayat (3), (5)–(7). Pada 007, kuorum DPR minimal 400 dari 600; dari 450 yang hadir, perlu 300 suara, bukan 299 atau 400. Pada 017, tenggat MPR berjalan sejak penerimaan usul DPR, bukan putusan MK. Pada 027, kesempatan memberi penjelasan tetap diperlukan sebelum keputusan MPR.
- **Gratifikasi (003, 013, 023):** [UU 20/2001](https://cms.kpk.go.id/storage/3938/uu202001.pdf), Pasal 12B–12C dan penjelasan, serta [Peraturan KPK 1/2026](https://cms.kpk.go.id/storage/tinymce/uploads/pdf/1770200232_Peraturan%20KPK%20Nomor%201%20Tahun%202026.pdf), perubahan atas Peraturan KPK 2/2019. Tiket dapat merupakan gratifikasi; penolakan didasarkan pada hubungan dengan jabatan dan pertentangan dengan kewajiban. Batas laporan ke KPK 30 hari **kerja** sejak diterima; Rp10 juta membedakan beban pembuktian, bukan izin menyimpan. Soal tidak membahas penentuan sanksi pidana.
- **Konflik kepentingan (005, 015, 025):** [PermenPANRB 17/2024](https://peraturan.bpk.go.id/Download/367447/2024permenpanrb017.pdf), terutama Pasal 5–9 dan ketentuan penanganan konflik aktual. Bedakan kepentingan finansial, hubungan keluarga, dan afiliasi; pada konflik aktual, deklarasi kepada atasan bukan pengganti pencegahan pengaruh substantif.
- **Nilai kebangsaan dan bahasa:** ukur akses nyata, partisipasi, dan tindakan yang bisa dibuktikan. Kritik prosedur atau anggaran bukan bukti perilaku ekstrem. Uji pembatas atas kanal, acuan pelaku, dan keparalelan predikat. Tidak menarik kesimpulan pidana dari kasus anti-stigma. Untuk minimisasi data (terutama TKP 069, 081, 103) rujuk juga [UU 27/2022 tentang Pelindungan Data Pribadi](https://peraturan.bpk.go.id/Details/229798/uu-no-27-tahun-2022), Pasal 16 ayat (2) serta Pasal 27–28; sistem dan SOP lain dalam skenario adalah kondisi fiktif yang dinyatakan di soal, bukan klaim tentang aturan setiap instansi.

## TIU · telaah ulang

| Nomor | Operasi pembanding | Hasil unik |
|---|---|---|
| 033 | `7 + 3 + 5 + 7 + 9` | 31 |
| 034 | `15×12 − 18×(12−3)` | 18 lembar |
| 035 | `100.000 − (3×28.000−10.000+6.000)` | Rp20.000 |
| 036 | `(156−72×1,5)/(45/60)` | 64 km/jam |
| 040 | `2, 5, 8, 14, 23, 38` | 38 |
| 041 | `100×(12/160−15/250)` | 1,5 poin persentase |
| 042 | `(216.000−24.000)/0,8` | Rp240.000 |
| 043 | `60/(30/45+30/30)` | 36 km/jam |
| 047 | `(16+4) + 36×3` | 128 |
| 048 | `504/42−616/56` | 1 m³ |
| 049 | `270.000/(30−6)` | Rp11.250 |
| 050 | `24×(16×0,5)/(24−16)` | km 24 |
| 054 | `(8²−2×8)−(7²−2×7)` | 13 |
| 055 | `12−1/(1/12+1/20)` | 4,5 menit |
| 056 | `(3×12.000+2×17.000)/5` | Rp14.000 |
| 057 | `60×(42−18×20/60)/(18+30)` | 45 menit |
| 061 | `192, 96, 90, 45, 39, 19,5` | 19,5 |
| 062 | `720.000/24−840.000/35` | Rp6.000 |
| 063 | `100×(9×20.000−10×15.000)/(10×15.000)` | 20% |
| 064 | `54×20/60 + 72×35/60` | 60 km |

Enumerasi kendala memberi tepat satu solusi per soal analitis: **032** K–N–L–M; **039** P–S–R; **046** hitam C, putih A, hijau B; **053** Ari 3, Bayu 5, Cici 9 paket; **060** Sari 08.00, Umi 09.00, Tito 10.00. Cek contoh/kondisi logis untuk 031, 038, 045, 052, 059 serta telaah arah analogi dan pengecoh melengkapi hitung ulang numerik. Tidak mengandalkan urutan huruf kunci PDF.

## TKP · pemeringkatan dan variasi

Semua 45 soal memberi bobot **1–5 tepat sekali** dan memiliki lima alasan spesifik dalam urutan opsi. Pembahasan membedakan nilai 4 dan 5 pada masing-masing kasus. Contoh: 067 menguji pemetaan definisi rekap, sedangkan 073 menguji eskalasi yang tepat saat koordinasi buntu, mandat keputusan jelas, dan tenggat 20 menit. Pada 084, pilihan terbaik mempertahankan giliran saat pindah ke ruang privat, bukan sekadar menawarkan ruang privat. Pada 099, uji pemesanan serentak membedakan pencegahan yang terverifikasi dari sekadar mengaktifkan fitur. Pada 108, baca ulang substansi pengaduan mendahului konfirmasi nomor registrasi.

Peringkat bisa berubah jika waktu, mandat, akses, atau kondisi warga berubah. Posisi bobot 5 tersebar rata di A–E per subtes; pada 16 dari 45 TKP opsi bernilai 5 terpanjang atau seri terpanjang. Bobot adalah rubrik latihan, bukan rubrik resmi BKN, dan tidak berasal dari posisi kunci PDF.

## Verifikasi teknis dan batas uji

- **Sebelum simpan:** kandidat lolos kesesuaian 110 ID/topik/subtes, lima opsi unik setelah normalisasi, kunci tunggal TWK/TIU, 225 alasan opsi TKP, hitungan dan enumerasi di atas, serta kesamaan byte pilot dan metadata sumber. Paket dan CSV status diganti dengan rename atomik **per berkas** setelah validasi.
- **Repo/frontend:** `python -B -m unittest discover -s tests -p 'test_*.py'` (4 lulus), `git diff --check -- content/bab-66`, `pnpm check`, `pnpm typecheck --incremental false`, dan build Vite produksi ke `/tmp/cpns66-rda/dist` dengan `env.json` disalin ke sana, lulus. Peringatan hanya data Browserslist yang lama. Hash berkas `src/frontend/dist` tetap sama; server utama tidak diubah.
- **Chromium terisolasi:** [Latihan Bab 66](http://127.0.0.1:35047/latihan#bab-66) memilih paket setelah muat ulang. Ketiga kartu 30/35/45, satu soal per layar, soal pertama dan terakhir, daftar nomor, umpan balik, alasan tiap opsi TKP, dan reset sesi subtes diuji.
- **Tryout:** tombol paket membuka [Tryout Bab 66](http://127.0.0.1:35047/tryout/bab-66), judul tanpa versi, 110 nomor, timer 100 menit, perubahan jawaban dan tanda ragu tersimpan selama navigasi. Pembahasan dan bobot tidak muncul saat ujian. Jawaban uji di 001/033/066/110 menghasilkan **TWK 5, TIU 5, TKP 9, total 19/550**. Hasil memuat 110 ulasan dan tombol ulang ke Bab 66; riwayat tryout menampilkan skor tanpa versi, tetapi data browser menyimpan `bab: 66` dan `versi: 0.2.0`. Panel nomor pada viewport seluler membuka soal 110.
- **Regresi/batas:** latihan dan rute tryout Bab 65 masih memakai paket sendiri. Bank umum masih menampilkan tiga tab dan dapat berpindah subtes. Jaringan nonlokal diblokir; pengambilan soal bank dari backend, login, sinkronisasi akun, seluruh kondisi aksesibilitas, dan habisnya waktu 100 menit tidak diuji. Preview loopback menyajikan build sementara, bukan publikasi. Hanya `content/bab-66/` diubah di repo; tidak ada commit, push, atau deploy.
