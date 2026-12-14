# Telaah aplikasi · Bab 67 v0.2.0

[Paket](paket.json) berisi **110 soal orisinal: 30 TWK, 35 TIU, dan 45 TKP** (`b67-001`–`b67-110`). Tiga objek pilot **001, 035, dan 066** dipertahankan byte demi byte; 107 soal ditulis untuk paket lengkap. Registrasi yang sudah ada memasok JSON yang sama ke Latihan dan Tryout. Soal baru mengikuti ID serta topik inventaris, bukan kunci, pembahasan, atau redaksi PDF.

[Inventaris](inventaris.csv) hanya berubah pada `status_penulisan` dan `status_verifikasi`: 3 tetap `pilot`, 107 menjadi `siap`, dan 110 `ditelaah` untuk **naskah aplikasi**. Seluruh label asli, nomor, halaman soal/kunci, subtes, ID topik, kunci cetak, serta [bobot TKP sumber](bobot-tkp.csv) tetap. Hasil `pdftotext -layout` Bab 67 hlm. 305–342 dipakai untuk mencocokkan 110 metadata sumber dan 225 bobot; detail masalah ada di [catatan sumber](catatan-sumber.md). `Ditelaah` berarti pemeriksaan penulis, bukan validasi independen, uji psikometrik, atau persetujuan publikasi.

## Keputusan atas ambiguitas sumber

| Nomor | Temuan sumber | Keputusan untuk aplikasi |
|---|---|---|
| 003, 013, 023 | Kategori urusan absolut saja tidak menetapkan siapa dapat memungut biaya lalu lintas kapal pada kasus PDF. | Tidak membuat klaim pungutan. Uji yustisi sebagai urusan absolut (003), perpustakaan sebagai urusan wajib nonpelayanan dasar (013), dan urusan konkuren yang diserahkan ke daerah sebagai dasar otonomi (023). |
| 031, 038, 045, 052, 059 | Tidak gagal belum membuktikan lulus tanpa keikutsertaan serta hasil biner. | Uji kontraposisi pada fakta register (031), keadaan yang mungkin (038), penyangkal universal (045), irisan yang belum ditentukan (052), dan simpulan keberadaan dari premis eksplisit (059). Tidak menambahkan simpulan lulus. |
| 033 | Dua pengecoh cetak sama, yakni 28. | Pakai dua operasi bergantian yang dinyatakan dalam pokok soal. Lima nilai berbeda; cek pola dan hasil 80. |
| 037, 044, 051, 058, 065 | Ada opsi serupa atau relasi salah arah/jenis (termasuk menyamakan wanprestasi dengan sanksi). | Sebutkan arah dan pembeda: wadah pelindung → benda (037); alat → besaran, bukan satuan (044); proses → perubahan wujud (051); materi pengantar → publikasi kemudian (058); komponen pelaksana fungsi utama → alat utuh (065). Tidak membawa definisi wanprestasi yang keliru. |

## TWK · rujukan yang diperiksa

- **Pengesahan UUD (001, 011, 021):** [Pameran Arsip Virtual ANRI](https://anri.go.id/download/pameran-arsip-virtual-lahirnya-pancasila-1590913496), hlm. 28–31, dan [himpunan naskah MK](https://s.mkri.id/public/content/infoumum/regulation/pdf/UUD%20NRI%2045%20.pdf). Bedakan naskah Piagam Jakarta, Pembukaan yang disahkan PPKI, dan notula yang benar-benar mencatat cara persetujuannya.
- **Gratifikasi (002, 012, 022):** [UU 20/2001](https://cms.kpk.go.id/storage/3938/uu202001.pdf), Pasal 12B dan penjelasannya (rabat dapat termasuk gratifikasi), serta Pasal 12C ayat (2) (30 hari **kerja** sejak diterima). [Peraturan KPK 1/2026](https://cms.kpk.go.id/storage/tinymce/uploads/pdf/1770200232_Peraturan%20KPK%20Nomor%201%20Tahun%202026.pdf) memuat Pasal 2 Peraturan KPK 2/2019 setelah perubahan. Penolakan rabat khusus terkait tugas dan pengecualian pelaporan diskon umum yang tidak terkait kedinasan adalah kondisi berbeda; pengecualian tidak mengesampingkan aturan instansi yang melarang. Soal tidak menentukan ada tidaknya tindak pidana.
- **Otonomi (003, 013, 023):** [UU 23/2014](https://peraturan.bpk.go.id/Details/38685/uu-no-23-tahun-2014), Pasal 9 ayat (2)–(4), Pasal 10 ayat (1) huruf d, Pasal 11 ayat (2), dan Pasal 12 ayat (2) huruf q. Naskah dan status perubahan diperiksa dari JDIH BPK; entri perubahan oleh UU 1/2026 menunjuk Pasal 238, bukan ketentuan klasifikasi yang diuji.
- **Konflik kepentingan (004, 014, 024):** [PermenPANRB 17/2024](https://peraturan.bpk.go.id/Download/367447/2024permenpanrb017.pdf), Pasal 5 (pencatatan potensi dan deklarasi aktual), Pasal 6–9 (sumber konflik), serta Pasal 23 (penghentian sementara dan pengendalian proaktif oleh atasan). 014 menyatakan kasus tidak mendesak; tidak mengekstrapolasi ke pengecualian Pasal 25.
- **Pemberhentian Presiden/Wapres (006, 016, 026):** [UUD NRI Tahun 1945](https://s.mkri.id/public/content/infoumum/regulation/pdf/UUD%20NRI%2045%20.pdf), Pasal 7A dan Pasal 7B ayat (4), (5), dan (7). Untuk 016, ¾ × 840 = 630 memenuhi kuorum; persetujuan minimal ⅔ × 630 = 420, sehingga 419 tidak cukup. Tenggat MK 90 hari berjalan sejak menerima permintaan DPR, bukan sejak DPR mengambil keputusan.
- **Nilai kebangsaan dan bahasa:** 008/018/028 memisahkan identitas dari bukti perilaku dan kritik dari serangan terhadap orang. 009/019/029 menguji lingkup pembatas waktu penerimaan, siapa pelaku tiap tindakan, dan bentuk predikat paralel. TKP tentang data (mis. 072/080/083/110) mengikuti kondisi kewenangan yang dinyatakan dalam soal; [UU 27/2022](https://peraturan.bpk.go.id/Details/229798/uu-no-27-tahun-2022), Pasal 16 ayat (2) huruf a, b, dan e, menjadi rujukan pembatasan tujuan, lingkup, dan keamanan pemrosesan. SOP pada kasus adalah asumsi fiktif, bukan klaim tentang prosedur semua instansi.

## TIU · hitung ulang dan cek kelogisan

| Nomor | Pemeriksaan independen dari opsi | Hasil unik |
|---|---|---|
| 033 | `3 + 4 → ×2 → +4 → ×2 → +4 → ×2` | 80 |
| 034 | `104/8 − 144/12` | 1 tugas per orang |
| 035 | `54.000/3/0,80` | Rp22.500 |
| 036 | `07.20 + (30 + 12 + 60) menit` | 09.02 |
| 040 | Selisih `2, 4, 7, 11, 16`; `29 + 16` | 45 |
| 041 | `(12.000−4.800)/(2.700−1.800)` | 8 km |
| 042 | `(20×27.000−480.000)/480.000 × 100%` | 12,5% |
| 043 | `(24/2 − 24/3)/2` | 2 km/jam |
| 047 | `2×3³ + (15−2×3)` | 63 |
| 048 | `15/50 − 12/48` | 5 poin persentase |
| 049 | `2.000.000×4% + 1.500.000×7%` | Rp185.000 |
| 050 | `9/(2−3/6−15/60)` | 7,2 km/jam |
| 054 | `9×10 − 6×7` | 48 |
| 055 | `24×(72/8−42/6)` | 48 lembar |
| 056 | `3.000.000×½×(4%+8%)` | Rp180.000 |
| 057 | `08.30 + (24×0,5)/(36−24) jam` | 09.30 |
| 061 | `4, 6, 9, 14, 23, 40` | 40 |
| 062 | `189/27 − 243/36` | 0,25 kg/m² |
| 063 | `1 − (224.000×1,20)/320.000` | 16% |
| 064 | `(2,75−0,25)/(1/48+1/32)` | 48 km |

Enumerasi kendala menghasilkan masing-masing satu solusi: **032** T–R–U–S; **039** Lina–Made–Nia (pemeriksa–pencatat–pengantar); **046** L–M–K–N–O; **053** S–P–R–Q; **060** Alfa di Mawar siang dan Beta di Melati pagi. Pada 031/038/045/059, implikasi dan keadaan penyangkal diperiksa; pada 052, model yang memenuhi premis membolehkan berkas merah diperiksa ataupun tidak. Lima analogi diperiksa terhadap arah hubungan dan tiap pengecoh.

## TKP · peringkat dan variasi

Semua 45 item memiliki bobot **1–5 tepat satu kali**, dengan 225 alasan yang mengikuti posisi opsi. Alasan soal membedakan bobot 4 dari 5, termasuk pilot 066. Contoh: 078 menilai eskalasi **setelah** perundingan gagal dan tenggat mendekat, dengan opsi 5 menyertakan dampak untuk pemegang mandat; bukan menyamaratakan bahwa rapat selalu terbaik. Pada 092, berkas cadangan yang dapat dibuka belum membuktikan isi dan hak akses pulih. Pada 094, menegur bias untuk putaran berikutnya tidak memperbaiki skor yang sudah tercemar. Pada 101, tanda terima resmi melindungi tenggat; jalur kabar pencocokan membedakan 5 dari 4. Pada 110, peringatan otomatis memicu pemeriksaan, bukan penolakan atas nama yang sama.

Posisi bobot 5 merata di A–E pada tiap subtes; panjang opsi bernilai 5 merupakan yang terpanjang atau seri hanya pada 9 dari 45 kasus TKP. Pemeriksaan frasa delapan kata tidak menemukan kecocokan antarpokok soal Bab 67, dengan pokok soal PDF Bab 67, atau dengan paket Bab 59–66; pemeriksaan frasa bukan bukti tunggal orisinalitas. Peringkat TKP bergantung pada mandat, tenggat, dan keadaan warga yang disebutkan; rubrik latihan **bukan rubrik resmi BKN**.

## Pengujian dan batas hasil

- **Sebelum mengganti berkas:** kandidat lulus validasi 110 ID/subtes/topik, lima opsi unik, kunci TWK/TIU tunggal, bobot dan alasan TKP, kesamaan byte objek pilot, serta kesamaan metadata sumber. `paket.json` dan CSV status diganti dengan rename atomik **per berkas** setelah kandidat lulus; itu bukan transaksi lintas dua berkas.
- **Repo/frontend:** `python -B -m unittest discover -s tests -p 'test_*.py'` (4 lulus), `git diff --check -- content/bab-67`, `pnpm check`, `pnpm typecheck --incremental false`, dan build Vite produksi ke `/tmp/cpns67-rda/dist` dengan `env.json` disalin ke sana, lulus. Build memperingatkan data Browserslist sudah lama. Manifest hash `src/frontend/dist` identik sebelum dan setelah; server utama tidak diubah.
- **Latihan dalam Chromium terisolasi:** [Latihan Bab 67](http://127.0.0.1:41559/latihan#bab-67) memilih paket setelah muat ulang. Diuji ketiga kartu 30/35/45, soal pertama/terakhir, satu soal per layar, lima opsi, jawaban benar dan salah, alasan per opsi TKP, daftar nomor, dan reset tiap subtes.
- **Tryout:** tombol paket membuka [Tryout Bab 67](http://127.0.0.1:41559/tryout/bab-67), judul tanpa versi, timer 100 menit dan 110 nomor. Perubahan jawaban serta tanda ragu bertahan selama navigasi; alasan dan poin tidak muncul saat ujian. Jawaban di 001/035/066/110 menghasilkan **TWK 5, TIU 5, TKP 9, total 19/550**. Hasil memuat 110 ulasan, tombol ulang membuka Bab 67, dan riwayat menampilkan skor tanpa versi; penyimpanan browser memuat `bab: 67`, `versi: 0.2.0`. Panel nomor seluler membawa peserta ke soal 110.
- **Regresi/batas:** Bab 66 tetap memilih soal dan rute sendiri; tiga tab bank umum tampil dan bisa berpindah. Test browser memblokir jaringan nonlokal; pemuatan soal bank dari backend, login/sinkronisasi, penghabisan 100 menit, aksesibilitas menyeluruh, dan semua cabang UI tidak diuji. Tautan loopback menyajikan build sementara, bukan situs live. Hanya `content/bab-67/` diubah di repo; tidak ada commit, push, atau deploy.
