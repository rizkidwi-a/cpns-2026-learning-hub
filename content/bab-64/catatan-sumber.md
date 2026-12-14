# Bab 64 · catatan inventaris sumber

Sumber: PDF lokal `59_sampai_68_Arsip_Latihan_Soal_CPNS_2026_XCOM_Sebelahkampus-0.pdf` (380 halaman, XCOM/Sebelahkampus). Judul **Bab 64** ada di halaman **191**, setelah kunci no. 110 Bab 63. Soal no. 110 Bab 64 dan judul **Kunci Jawaban & Pembahasan Ringkas — Bab 64** berbagi halaman **225**. Kunci no. 110 Bab 64 ada di halaman **229**, sebelum judul Bab 65 pada halaman yang sama.

| Subtes | Nomor | Jumlah | Halaman soal | Halaman kunci |
|---|---|---:|---|---|
| TWK | 1–30 | 30 | 191–201 | 225–226 |
| TIU | 31–65 | 35 | 201–210 | 226–227 |
| TKP | 66–110 | 45 | 210–225 | 227–229 |

`halaman_soal` dan `halaman_kunci` menunjuk halaman awal butir dan entri kuncinya, dihitung dari halaman pertama PDF. Hasil `pdftotext -layout` dan `pdftotext -raw` cocok per butir: nomor, halaman, soal, opsi, label topik, subtes, kunci, dan bobot. Batas bab dan tiga duplikasi opsi di bawah juga diperiksa pada tampilan PDF. [Inventaris](inventaris.csv) berisi 110 nomor unik berurutan, masing-masing dengan lima opsi berlabel A–E dan satu entri kunci cetak. Label asli dipertahankan; 23 `topik_id` dipetakan menurut kemampuan yang diuji dan cocok dengan subtes di [katalog](../topik.json). [Bobot TKP](bobot-tkp.csv) memuat 45 baris atau 225 nilai dalam urutan A–E. Tiap baris memiliki nilai 1–5 tepat sekali; opsi bernilai 5 cocok dengan `Skor 5` di PDF dan `kunci_sumber`. Bobot PDF bukan rubrik resmi BKN.

## Temuan awal untuk telaah

| Nomor | Temuan sumber |
|---|---|
| 6, 16, 26 | Kunci D/A/B mencantumkan enam urusan absolut pemerintah pusat. Pembahasan tidak menunjukkan dasar spesifik yang menghubungkan pungutan kapal di jalur internasional dengan daftar urusan itu. Periksa aturan pelayaran dan retribusi sebelum adaptasi; inventaris ini tidak memverifikasi aturan primer. |
| 31, 38, 45, 52, 59 | Kunci A menyatakan tokoh «lulus». Premis hanya menjamin tokoh tidak gagal; tidak disebutkan bahwa ia mengikuti seleksi dan bahwa hasilnya hanya lulus atau gagal. Tegaskan kedua asumsi atau ubah simpulan. |
| 33, 40, 47 | **Pengecoh identik:** no. 33 A/C = 30 (hal. 202), no. 40 B/C/D = 19 (hal. 203), dan no. 47 B/C = 19 (hal. 205). Bukan kunci ganda: pola suku genap masing-masing memberi 26 (D), 15 (A), dan 16 (E), cocok dengan kunci cetak. |
| 37 | Kunci D (perjanjian–wanprestasi) menyamakan wanprestasi dengan akibat pelanggaran, padahal wanprestasi adalah kegagalan memenuhi kewajiban kontraktual, bukan sanksinya. |
| 44 | Kunci A (erosi–kesuburan tanah). Jika relasinya hanya «menyebabkan penurunan», E (subsidi–harga) juga masuk akal bila harga berarti harga yang dibayar konsumen setelah subsidi. |
| 51 | Kunci B (peneliti–hipotesis). Relasi luas «profesi menghasilkan sesuatu» juga dapat mencakup E (dokter–resep); mengidentifikasi temuan tidak sama dengan merumuskan hipotesis. |
| 58 | Kunci D (barometer–tekanan udara), tetapi A (termometer–suhu badan) juga cocok dengan relasi alat dan besaran yang diukur atau ditentukan. Pembahasan PDF tidak membedakan D dari A. |
| 65 | Kunci B (menu–makanan) cocok jika relasinya «daftar pilihan yang tersedia». A (kamus–kata) juga masuk akal jika hanya dibaca sebagai «daftar yang memuat unsur». |

**Cek TIU:** Hitung ulang 20 soal numerik mendukung seluruh kunci cetak. Pada no. 34, 41, 48, 55, dan 62, waktu kerja bersama berturut-turut 12, 11, 9, 12, dan 10 hari; semuanya memenuhi `X < Y` dan tidak memenuhi `2X = Y`. Uji permutasi no. 32, 39, 46, 53, dan 60 menghasilkan satu urutan masing-masing, sesuai kunci.

**TKP:** Enam keluarga kasus mengulang peringkat tindakan yang sama meski nama, instansi, dan posisi opsi berubah. Misalnya, no. 69, 75, 81, 87, 93, 99, dan 105 memberi skor 5 untuk koordinasi dan skor 4 untuk eskalasi langsung. Urutan itu bergantung pada urgensi, kewenangan akses data, dan apakah koordinasi sudah dicoba. Pembahasan PDF menyoroti opsi terbaik, tetapi tidak menjelaskan semua selisih bobot. Saat menulis soal baru, nyatakan kondisi yang memengaruhi penilaian dan jelaskan bobot setiap opsi.

**Batas hasil:** Catatan ini mendeskripsikan PDF, bukan penilaian naskah aplikasi. Pada inventaris awal, 16 butir di atas ditandai `perlu-revisi` untuk adaptasi dan 94 lainnya `belum-ditelaah`. Kunci dan bobot sumber tidak diubah. Kolom status saat ini merujuk pada soal orisinal [Bab 64 v0.2.0](paket.json); lihat [telaah aplikasi](telaah-aplikasi.md) untuk keputusan adaptasi dan batas pemeriksaan. Temuan di atas tetap berlaku pada PDF.
