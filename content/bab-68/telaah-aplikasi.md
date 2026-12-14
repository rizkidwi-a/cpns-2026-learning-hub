# Telaah aplikasi · Bab 68 v0.2.0

[Paket Bab 68](paket.json), bab terakhir arsip, berisi **110 soal orisinal: 30 TWK, 35 TIU, dan 45 TKP** (`b68-001`–`b68-110`). Objek pilot **001, 036, dan 066** dipertahankan byte demi byte; 107 soal lain ditulis baru. Latihan dan Tryout memakai JSON yang sama melalui registrasi aplikasi yang sudah ada. Kunci dan bobot latihan tidak mengikuti posisi opsi PDF.

[Inventaris](inventaris.csv) berubah hanya pada dua kolom status: 3 `pilot`, 107 `siap`, dan 110 `ditelaah` untuk **naskah aplikasi**. Nomor, halaman soal/kunci, subtes, label asli, ID topik, kunci cetak, dan [bobot TKP sumber](bobot-tkp.csv) dipertahankan. Metadata 110 nomor dan 225 bobot dicocokkan dengan ekstraksi `pdftotext -layout` hlm. 343–380. Temuan atas PDF tetap dicatat terpisah di [catatan sumber](catatan-sumber.md). `Ditelaah` berarti pemeriksaan oleh penulis, bukan validasi independen atau persetujuan publikasi.

## Keputusan atas masalah PDF

| Nomor | Masalah sumber | Keputusan untuk aplikasi |
|---|---|---|
| 002, 012, 022 | Daftar urusan absolut tidak membuktikan apakah retribusi lalu lintas kapal tertentu sah. | Ganti kasus pungutan dengan klasifikasi pertahanan/kesehatan, dekonsentrasi oleh gubernur, dan pariwisata sebagai urusan pilihan. Tidak membuat klaim tentang kewenangan pungutan pelayaran. |
| 031, 038, 045, 052, 059 | «Tidak gagal» tidak serta-merta membuktikan lulus. | Uji kontraposisi, implikasi satu arah, penyangkalan universal, kemungkinan irisan, dan simpulan keberadaan. Tidak ada simpulan yang bergantung pada anggapan hasil seleksi biner. |
| 034 | `X < Y` dan `2X = Y` sama-sama benar. | Tanyakan satu besaran, yaitu selisih rata-rata waktu per berkas; semua opsi angka berbeda. |
| 040, 047, 054 | Ada pengecoh identik. | Lima nilai berbeda dan aturan deret dinyatakan: dua barisan dengan tipe berbeda, rekurensi dua suku sebelumnya, dan operasi bergantian. |
| 037, 044, 051, 058, 065 | Relasi analogi terlalu luas atau salah jenis, termasuk wanprestasi yang diperlakukan sebagai akibat pelanggaran. | Nyatakan pembeda pada pokok soal: bahan yang ditahan, penunjuk arah, lokasi bagian/topik, versi dari dokumen yang sama, dan perubahan wujud searah. Tidak membawa definisi wanprestasi yang keliru. |
| 049, 063 | Formula diskon, nilai, dan opsi berulang. | 049 memakai diskon marginal per unit, sedangkan 063 menghitung harga jual dari margin. |
| TKP | Enam peringkat tindakan berulang tanpa konteks yang cukup untuk membedakan bobot 4/5. | Kasus mengubah keadaan yang menentukan pilihan: wewenang, tenggat, tahap penanganan, akses, dan kebutuhan warga. Contohnya, eskalasi segera layak setelah buntu (077), sementara penyelarasan dependensi lebih tepat saat masih ada waktu dan mandat tim jelas (095). |

## Rujukan TWK dan batas pemakaian aturan

- **Gratifikasi (001, 011, 021):** [UU 20/2001](https://cms.kpk.go.id/storage/3938/uu202001.pdf), Pasal 12B dan Pasal 12C ayat (2); [Peraturan KPK 1/2026](https://cms.kpk.go.id/storage/9222/Peraturan-KPK-Nomor-1-Tahun-2026-tentang-Perubahan-atas-Peraturan-KPK-Nomor-2-Tahun-2019-tentang-Pelaporan-Grat.pdf) yang mengubah Peraturan KPK 2/2019, khususnya Pasal 2 ayat (2), ayat (3) huruf p, dan ayat (4). Bedakan menolak manfaat pribadi yang terkait tugas, melaporkan penerimaan dalam 30 hari **kerja** sejak diterima (bukan sejak paket dibuka), dan pengecualian untuk plakat kepada instansi tanpa larangan internal. Pembahasan tidak menetapkan pertanggungjawaban pidana.
- **Otonomi (002, 012, 022):** [UU 23/2014](https://peraturan.bpk.go.id/Details/38685/uu-no-23-tahun-2014), Pasal 9 ayat (2)–(4), Pasal 10 ayat (1) dan (2), Pasal 11, dan Pasal 12. Klasifikasi urusan tidak sama dengan pembagian setiap suburusan atau izin. Entri [UU 1/2026](https://peraturan.bpk.go.id/Details/337869/uu-no-1-tahun-2026) menunjukkan perubahan Pasal 238 UU Pemda, bukan pasal klasifikasi yang dipakai di sini.
- **Konflik kepentingan (003, 013, 023):** [PermenPANRB 17/2024](https://peraturan.bpk.go.id/Download/367447/2024permenpanrb017.pdf), Pasal 5 ayat (1), Pasal 6–9, dan Pasal 23. Deklarasi aktual disampaikan kepada atasan; untuk 013 yang tidak mendesak, penghentian sementara memberi ruang bagi penetapan pengendalian. Menarik diri dari pemungutan suara saja tidak cukup jika masih menyusun peringkat (023).
- **Pemberhentian Presiden/Wakil Presiden (005, 015, 025):** [UUD NRI Tahun 1945](https://s.mkri.id/public/content/infoumum/regulation/pdf/UUD%20NRI%2045%20.pdf), Pasal 7A dan Pasal 7B ayat (3), (5), (6), dan (7). Pada 005, kuorum DPR simulasi adalah 380 dari 570; dengan 390 hadir, dukungan minimal 260, bukan 259. Tenggat 30 hari untuk sidang MPR dimulai ketika MPR menerima usul DPR, dan syarat kesempatan memberi penjelasan tidak bisa diganti dengan angka dukungan.
- **Sejarah konstitusi (010, 020, 030):** [Pameran Arsip Virtual ANRI](https://anri.go.id/download/pameran-arsip-virtual-lahirnya-pancasila-1590913496), khususnya hlm. 14–21 dan 28–32, serta naskah Pembukaan UUD. Bedakan proses perumusan, rumusan dalam Pembukaan, dan pengesahan oleh PPKI setelah Proklamasi.
- **Kebangsaan, bahasa, dan TKP:** soal membedakan tindakan yang dapat dinilai dan stigma atas identitas, serta menguji lingkup pengecualian, pelaku, dan kehematan kalimat. Pembatasan data pada kasus TKP (mis. 073, 085, 089) mengacu pada tujuan, lingkup, dan keamanan pemrosesan dalam [UU 27/2022](https://peraturan.bpk.go.id/Details/229798/uu-no-27-tahun-2022), Pasal 16 ayat (2) huruf a, b, dan e. Kewenangan, fasilitas, dan SOP dalam kasus TKP adalah kondisi fiktif, bukan prosedur universal semua instansi.

## TIU · pemeriksaan ulang

| Nomor | Hitung tanpa melihat posisi kunci | Hasil |
|---|---|---|
| 033 | `40 + (13 + 3)` | 56 |
| 034 | `294/14 − 360/18` | 1 menit |
| 035 | `(160.000 + 10.000)/0,85` | Rp200.000 |
| 036 | `10.10 − (27/36 × 60 + 10) menit` | 09.15 |
| 040 | `4 × 3³` pada posisi genap | 108 |
| 041 | `(9.000 − 3.000)/(400 − 250)` | 40 lembar |
| 042 | `(24×23.000 − 24×18.000 − 48.000)/(24×18.000 + 48.000)` | 15% |
| 043 | `07.30 + (84 − 20×½)/(20 + 17) jam` | 09.30 |
| 047 | `2, 3, 6, 11, 18` dari rekurensi | 18 |
| 048 | `14/40 − (6+6)/(10+30)` | 5 poin persentase |
| 049 | `5×8.000 + 7×6.000` | Rp82.000 |
| 050 | `(20 − 8)/((72 − 24 − 12)/60)` | 20 km/jam |
| 054 | `25 − 4 + 8 − 6 + 10 − 8 + 12` | 37 |
| 055 | `30×(135/9 − 156/12)` | 60 label |
| 056 | `6%×(5.000.000×4/12 + 3.000.000×8/12)` | Rp220.000 |
| 057 | `06.45 + (36×¾)/(54 − 36) jam` | 08.15 |
| 061 | `5 + 1 + 3 + 6 + 10 + 15` | 40 |
| 062 | `144/32 = 162/36` | Sama, 4,5 kg/m² |
| 063 | `180.000/(1 − 0,25)` | Rp240.000 |
| 064 | `16×1,25 + 12×0,5 + 20×0,75` | 41 km |

Setiap hasil ditemukan tepat pada satu opsi. Enumerasi kendala menghasilkan satu solusi untuk **032** K–L–M–N, **039** Tami di Timur, **046** J–G–F–H–K, **053** A/B/C, dan **060** Q pada Rabu pagi. Model logika menguji kasus penyangkal dan dua kemungkinan bila simpulan tidak pasti (038/052); lima analogi dibaca dengan arah relasi yang tertulis dan diperiksa terhadap setiap pengecoh.

## TKP · pembeda peringkat

Setiap butir memiliki bobot **1–5 tepat sekali** dan alasan untuk kelima opsi. Pada 066 pilot, 5 mencakup uji pemahaman materi, sedangkan 4 hanya memberi penjelasan dan tanya jawab. Contoh lain: 076 menekankan bukti penyerahan lewat jalur cadangan, bukan arah loket saja; 091 membedakan uji indeks dari koreksi yang menjaga citra sumber; 103 membedakan memperingatkan keterlambatan sinkronisasi dari memberi status loket yang sudah terverifikasi; 105 meninjau sanksi yang telanjur diterapkan, bukan sekadar membenahi bahasa surat berikutnya. Bobot bergantung pada konteks kasus, dan **bukan rubrik resmi BKN**.

Kunci/pilihan bobot 5 tersebar merata pada A–E di tiap subtes. Opsi 5 bukan opsi terpanjang pada 40 dari 45 TKP. Pencocokan rangkaian delapan kata pada pokok soal tidak menemukan kecocokan di dalam paket, terhadap pokok soal PDF Bab 68, atau terhadap paket Bab 59–67; ini pemeriksaan kemiripan redaksi, bukan pembuktian orisinalitas atau uji kesukaran.

## Validasi dan pengujian terisolasi

- **Penyimpanan:** kandidat divalidasi di luar repo sebelum mengganti berkas. Pemeriksaan mencakup ID/subtes/topik, hitungan dan kunci tunggal, opsi unik, bobot dan 225 alasan TKP, kesamaan byte objek pilot, dan metadata inventaris. Paket dan inventaris kemudian diganti dengan rename atomik **per berkas**, bukan transaksi antarberkas.
- **Repo/frontend:** `python -B -m unittest discover -s tests -p 'test_*.py'` (4 lulus), `git diff --check -- content/bab-68`, `pnpm check`, `pnpm typecheck --incremental false`, dan build produksi `pnpm exec vite build --outDir /tmp/cpns68-rda/dist` dengan salinan `env.json` ke direktori itu. Build hanya memperingatkan data Browserslist usang. Hash `src/frontend/dist` tidak berubah dan tidak ada restart server utama.
- **Latihan:** [Latihan Bab 68](http://127.0.0.1:38395/latihan#bab-68) memilih paket yang benar setelah muat ulang. Ketiga kartu menunjukkan 30/35/45, diuji soal awal/akhir, satu soal per layar, lima opsi, umpan balik benar/salah, alasan setiap opsi TKP, daftar nomor, dan reset masing-masing subtes.
- **Tryout:** tombol paket menuju [Tryout Bab 68](http://127.0.0.1:38395/tryout/bab-68) dengan judul tanpa versi, 110 soal, dan timer 100 menit. Jawaban dapat diubah dan tanda ragu bertahan saat berpindah nomor. Pembahasan tidak tampil saat ujian. Pengisian no. 001, 036, 066, dan 110 menghasilkan **TWK 5, TIU 5, TKP 9, total 19/550**. Hasil menunjukkan 110 ulasan; tombol ulang kembali ke Bab 68; riwayat menampilkan skor tanpa versi, tetapi data lokal menyimpan `bab: 68`, `versi: 0.2.0`. Panel nomor pada viewport seluler berhasil menuju soal terakhir.
- **Regresi dan batas uji:** Bab 67 masih membuka soal dan rutenya sendiri, dan tiga tab bank umum tampil serta dapat dipilih. Chromium memakai konteks baru dan memblokir jaringan luar; pemuatan isi bank dari backend, login/sinkronisasi, habis waktu ujian, dan semua cabang UI tidak diuji. Tidak ada uji psikometrik atau telaah independen. Tautan loopback adalah build sementara, bukan situs live. Tidak ada commit, push, atau deploy.
