# Bab 65 · catatan inventaris sumber

Sumber: PDF lokal `59_sampai_68_Arsip_Latihan_Soal_CPNS_2026_XCOM_Sebelahkampus-0.pdf` (380 halaman, XCOM/Sebelahkampus). Judul **Bab 65** muncul di halaman **229**, setelah kunci no. 110 Bab 64. Soal no. 110 Bab 65 dan judul **Kunci Jawaban & Pembahasan Ringkas — Bab 65** berbagi halaman **263**. Kunci no. 110 Bab 65 berakhir di halaman **267**, sebelum judul Bab 66 pada halaman yang sama.

| Subtes | Nomor | Jumlah | Halaman soal | Halaman kunci |
|---|---|---:|---|---|
| TWK | 1–30 | 30 | 229–239 | 263–264 |
| TIU | 31–65 | 35 | 239–248 | 264–265 |
| TKP | 66–110 | 45 | 248–263 | 265–267 |

`halaman_soal` dan `halaman_kunci` menunjuk halaman awal butir dan entri kunci, dihitung dari halaman pertama PDF. Ekstraksi `pdftotext -layout` dan `pdftotext -raw` cocok per butir untuk nomor, halaman, subtes, teks soal dan opsi, label topik, kunci, serta bobot. Batas bab dan halaman soal dengan opsi identik atau jawaban ganda juga diperiksa pada tampilan PDF. [Inventaris](inventaris.csv) berisi nomor unik 1–110; setiap nomor memiliki lima opsi berlabel A–E dan satu entri kunci cetak. Label asli dipertahankan; 23 `topik_id` memakai [katalog yang ada](../topik.json) sesuai kemampuan yang diuji dan subtesnya. [Bobot TKP](bobot-tkp.csv) memuat 45 baris atau 225 nilai dalam urutan A–E. Tiap baris memiliki nilai 1–5 tepat sekali, dan opsi bernilai 5 cocok dengan `Skor 5` di PDF serta `kunci_sumber`. Bobot cetak bukan rubrik resmi BKN.

## Temuan awal untuk telaah

| Nomor | Temuan sumber |
|---|---|
| 5, 15, 25 | Kunci C/D/E mencantumkan enam urusan absolut pemerintah pusat, tetapi pembahasan tidak menunjukkan dasar spesifik yang menghubungkan pungutan lalu lintas kapal di jalur internasional dengan daftar urusan itu. Periksa kewenangan pelayaran dan dasar retribusi sebelum adaptasi; aturan primer belum diverifikasi. |
| 31, 38, 45, 52, 59 | Kunci A menyatakan tokoh lulus. Premis hanya menjamin ia tidak gagal; tidak disebutkan bahwa ia mengikuti seleksi dan bahwa hasilnya hanya lulus atau gagal. Tegaskan asumsi tersebut atau ubah simpulan. |
| 33, 54 | **Pengecoh identik:** no. 33 B/D/E = 19 (hal. 240); no. 54 B/D = 28 (hal. 245). Pola suku genap menghasilkan 15 (C) dan 24 (A) berturut-turut, sesuai kunci cetak. Ini bukan jawaban ganda. |
| 34, 41 | **Dua opsi benar.** Masing-masing pekerja memerlukan 12 hari, jadi bersama-sama X = 6 hari dan Y = 12. B (`X < Y`) dan D (`2X = Y`) sama-sama benar. PDF hanya mencetak B untuk kedua nomor (hal. 264); CSV mempertahankan B. |
| 37 | Kunci C (barometer–tekanan udara), tetapi B (termometer–suhu badan) juga memenuhi relasi umum alat dan besaran yang diukur atau ditentukan. Pembahasan tidak menunjukkan pembeda. |
| 44 | Kunci E (menu–makanan) lebih dekat jika relasinya «daftar pilihan yang tersedia»; B (kamus–kata) juga masuk akal jika relasinya hanya «daftar yang memuat unsur». Pertegas batas relasi. |
| 51 | Kunci B (perjanjian–wanprestasi) menyamakan wanprestasi dengan akibat pelanggaran, padahal wanprestasi adalah kegagalan memenuhi kewajiban kontraktual, bukan sanksinya. |
| 58 | Kunci D (erosi–kesuburan tanah). Relasi «menyebabkan penurunan» juga dapat mencakup B (subsidi–harga) jika harga berarti yang dibayar konsumen setelah subsidi. |
| 65 | Kunci A (peneliti–hipotesis), tetapi relasi umum «profesi menghasilkan sesuatu» juga cocok untuk B (dokter–resep). Menemukan temuan audit tidak sama dengan merumuskan hipotesis. |

**Cek TIU:** Perhitungan ulang 20 soal numerik mendukung opsi yang dikunci PDF; hanya no. 34 dan 41 yang juga memiliki opsi benar lain. No. 48, 55, dan 62 menghasilkan X = 7, 9, dan 10 hari dengan Y = 15, 15, dan 18; masing-masing hanya memenuhi B. Uji permutasi no. 32, 39, 46, 53, dan 60 menghasilkan satu urutan per soal, sesuai kunci cetak.

**TKP:** Enam keluarga kasus mengulang peringkat tindakan meski tokoh, instansi, atau posisi opsi berubah. Contohnya, no. 68, 74, 80, 86, 92, 98, 104, dan 110 memberi skor 5 untuk koordinasi dan skor 4 untuk langsung mengeskalasi. Urutan tersebut bergantung pada urgensi, kewenangan akses data, dan apakah koordinasi sudah dicoba. Pembahasan sumber menjelaskan respons terbaik, bukan alasan kelima bobot. Soal orisinal perlu menetapkan kondisi yang membedakan opsi dan menjelaskan setiap skor.

**Batas inventarisasi awal:** Pada tahap inventarisasi, semua `status_penulisan` bernilai `belum`; 17 butir pada tabel temuan ditandai `perlu-revisi` untuk adaptasi dan 93 lainnya `belum-ditelaah`. Temuan ini tetap mendeskripsikan PDF, bukan mutu soal aplikasi. Status naskah setelah penulisan dan telaah tercatat di [telaah aplikasi](telaah-aplikasi.md); kunci dan bobot sumber tidak berubah.
