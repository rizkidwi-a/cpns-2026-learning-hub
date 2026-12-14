# Bab 61 · catatan inventaris sumber

Sumber: PDF lokal `59_sampai_68_Arsip_Latihan_Soal_CPNS_2026_XCOM_Sebelahkampus-0.pdf` (380 halaman, XCOM/Sebelahkampus). Judul Bab 61 muncul di halaman **77**, setelah kunci terakhir Bab 60 di halaman 76. Soal 110 dan awal kunci Bab 61 berbagi halaman **111**. Kunci terakhir ada di halaman **115**, sebelum judul Bab 62 pada halaman yang sama.

| Subtes | Nomor | Jumlah | Halaman soal | Halaman kunci |
|---|---|---:|---|---|
| TWK | 1–30 | 30 | 77–87 | 111–112 |
| TIU | 31–65 | 35 | 87–96 | 112–113 |
| TKP | 66–110 | 45 | 96–111 | 113–115 |

`halaman_soal` dan `halaman_kunci` menunjuk halaman awal butir dan entri kuncinya, dihitung dari halaman pertama PDF. [Inventaris](inventaris.csv) mempertahankan label topik dan kunci menurut PDF; `topik_id` merujuk katalog yang sudah ada. Pemeriksaan menemukan 110 nomor unik berurutan, masing-masing dengan lima opsi berlabel A–E serta satu entri kunci sumber. [Bobot TKP](bobot-tkp.csv) memuat 45 baris (225 nilai); pada tiap baris nilai 1–5 muncul masing-masing sekali, dan huruf bernilai 5 cocok dengan `Skor 5` di PDF serta `kunci_sumber`. Bobot ini bukan rubrik resmi BKN.

## Temuan awal untuk telaah

| Nomor | Temuan sumber |
|---|---|
| 9, 19, 29 | Kunci E/E/D mencantumkan daftar urusan absolut pusat. Pembahasan belum menjelaskan dasar spesifik yang menghubungkan pungutan atas lalu lintas kapal di jalur internasional dengan kewenangan yang disebut. Perjelas kaitannya dengan rujukan primer sebelum adaptasi; belum ada verifikasi hukum eksternal. |
| 31, 38, 45, 52, 59 | Sumber memilih A («lulus»). Premis hanya meniadakan kegagalan, bukan membuktikan peserta mengikuti seleksi atau bahwa hasilnya hanya lulus/gagal. |
| 33, 47, 54 | Pengecoh identik: no. 33 D/E = 17, no. 47 C/E = 20, no. 54 B/C = 24. Bukan kunci ganda: pola suku genap menghasilkan 13 (A), 16 (B), dan 20 (A). |
| 34 | **Dua opsi benar.** Waktu bersama X = 5 hari, Y = 10 hari. Sumber memilih B (`X < Y`), tetapi D (`2X = Y`) juga benar. |
| 37 | Sumber memilih C (erosi–kesuburan tanah). B (subsidi–harga) juga masuk akal jika relasinya sebatas «yang pertama menurunkan yang kedua» dan subsidi dimaksudkan sebagai subsidi harga. Perlu memperjelas jenis hubungan, bukan mengganti kunci sumber. |
| 44 | Sumber memilih E (peneliti–hipotesis), tetapi relasi umum «profesi menghasilkan sesuatu» juga mencakup C (dokter–resep). Redaksi «menghasilkan/mengidentifikasi» dalam pembahasan belum membatasi relasi dengan jelas. |
| 51 | Sumber memilih A (barometer–tekanan udara), tetapi C (termometer–suhu badan) juga memenuhi relasi alat–besaran yang diukur. |
| 58 | Sumber memilih D (menu–makanan). A (kamus–kata) juga berupa daftar bila relasinya dibaca seluas itu; D lebih sejajar bila yang dimaksud daftar pilihan yang tersedia. |
| 65 | Sumber memilih E (perjanjian–wanprestasi) dengan menyamakan akibat dua pelanggaran. Wanprestasi adalah pelanggaran kewajiban dalam perjanjian, bukan sanksi atas pelanggaran itu. |

**TKP:** Enam pola kasus berulang dengan urutan skor antartindakan yang konsisten meski huruf opsi berubah. Misalnya, pada no. 66 dan variasinya (72, 78, 84, 90, 96, 102, 108), eskalasi langsung diberi 4 dan penyelarasan antarunit diberi 5. Pembahasan sumber menjelaskan koordinasi sebagai pilihan terbaik, tetapi tidak merinci peringkat pilihan lain; kelengkapan bobot tidak memvalidasi urutan preferensi untuk konteks lain.

**Batas hasil:** Temuan di atas menilai soal PDF, bukan soal aplikasi. Kunci, bobot, label topik, dan halaman PDF tetap seperti pada inventaris awal. Kolom `status_penulisan` dan `status_verifikasi` kini mencatat pekerjaan atas versi aplikasi, bukan perbaikan kunci sumber. Lihat [telaah Bab 61 v0.2.0](telaah-aplikasi.md) untuk keputusan adaptasi dan batas pengujian.
