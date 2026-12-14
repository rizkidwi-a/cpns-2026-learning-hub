# Bab 62 · catatan inventaris sumber

Sumber: PDF lokal `59_sampai_68_Arsip_Latihan_Soal_CPNS_2026_XCOM_Sebelahkampus-0.pdf` (380 halaman, XCOM/Sebelahkampus). Judul Bab 62 muncul di halaman **115**, setelah kunci terakhir Bab 61 pada halaman yang sama. Soal 110 dan judul bagian kunci Bab 62 berbagi halaman **149**. Kunci terakhir ada di halaman **153**, sebelum judul Bab 63 pada halaman yang sama.

| Subtes | Nomor | Jumlah | Halaman soal | Halaman kunci |
|---|---|---:|---|---|
| TWK | 1–30 | 30 | 115–125 | 149–150 |
| TIU | 31–65 | 35 | 125–134 | 150–151 |
| TKP | 66–110 | 45 | 134–149 | 151–153 |

`halaman_soal` dan `halaman_kunci` menunjuk halaman awal butir dan entri kuncinya, dihitung dari halaman pertama PDF. Hasil `pdftotext -layout` dicocokkan dengan `pdftotext -raw` per halaman. [Inventaris](inventaris.csv) memuat 110 nomor unik berurutan, masing-masing dengan lima opsi berlabel A–E di PDF dan satu entri kunci sumber. Label topik dipertahankan; 23 `topik_id` berbeda berasal dari katalog yang ada dan cocok dengan subtesnya. [Bobot TKP](bobot-tkp.csv) memuat 45 baris atau 225 nilai: pada tiap baris nilai 1–5 muncul masing-masing sekali dan huruf bernilai 5 cocok dengan `Skor 5` di PDF serta `kunci_sumber`. Bobot sumber bukan rubrik resmi BKN.

## Temuan awal untuk telaah

| Nomor | Temuan sumber |
|---|---|
| 8, 18, 28 | Kunci E/B/D mencantumkan enam urusan absolut pusat. Pembahasan tidak menunjukkan dasar spesifik yang menghubungkan pungutan lalu lintas kapal di jalur pelayaran internasional dengan kewenangan yang disebut. Perjelas kaitannya dengan rujukan primer sebelum adaptasi; belum ada verifikasi hukum eksternal. |
| 31, 38, 45, 52, 59 | Sumber memilih A («lulus»). Premis hanya meniadakan kegagalan; premis tidak memastikan orang tersebut mengikuti seleksi atau bahwa hasilnya hanya lulus/gagal. |
| 33, 54, 61 | Pengecoh identik: no. 33 D/E = 21, no. 54 A/D = 21, no. 61 B/D = 28. Bukan kunci ganda: pola suku genap memberi 17 (B), 17 (E), dan 24 (A). |
| 37 | Kunci C (menu–makanan) lebih tepat jika relasinya «daftar pilihan yang tersedia». Jika relasinya hanya «daftar yang memuat unsur», D (kamus–kata) juga masuk akal. |
| 44 | Kunci A (perjanjian–wanprestasi). Pembahasan menyamakan akibat pelanggaran, padahal wanprestasi adalah pelanggaran kewajiban dalam perjanjian, bukan sanksinya. |
| 48 | **Dua opsi benar** (hal. 129). Bersama-sama, dua orang yang masing-masing perlu 14 hari menyelesaikan pekerjaan dalam X = 7 hari. Dengan Y = 14, B (`X < Y`, kunci PDF) dan D (`2X = Y`) sama-sama benar. |
| 51 | Kunci A (erosi–kesuburan tanah). Jika relasinya sekadar «yang pertama menurunkan yang kedua», C (subsidi–harga) masuk akal bila harga dimaksudkan sebagai harga yang dibayar konsumen setelah subsidi. |
| 58 | Kunci D (peneliti–hipotesis). Relasi luas «profesi menghasilkan sesuatu» juga mencakup C (dokter–resep); «mengidentifikasi temuan» belum tentu setara dengan «merumuskan hipotesis». |
| 60 | **Nama dan opsi jawaban ganda** (hal. 132). Ada dua peserta bernama Kane; syarat «Kane tampil di antara Kane dan Trippier» tidak membedakan keduanya. A dan C sama-sama tertulis «Kane», meski PDF hanya menetapkan A. |
| 65 | Kunci D (barometer–tekanan udara). E (termometer–suhu badan) juga cocok dengan relasi instrumen–besaran yang diukur; pembahasan tidak membedakan keduanya. |

**Cek TIU:** Semua kunci numerik sesuai hasil hitung, tetapi no. 48 tidak berkunci tunggal. Uji permutasi untuk no. 32, 39, 46, dan 53 menghasilkan satu urutan untuk tiap butir. Pada no. 60, pemisahan kedua Kane menjadi identitas berbeda hanya dapat dilakukan sebagai asumsi dan tidak memperbaiki duplikasi opsi cetak. No. 48 dan 60 juga diperiksa secara visual pada PDF.

**TKP:** Enam pola kasus berulang dengan peringkat tindakan yang sama meski huruf opsi berpindah. Misalnya, no. 71 dan variasinya (77, 83, 89, 95, 101, 107) menempatkan penyelarasan antarunit di skor 5 dan eskalasi langsung di skor 4. Pembahasan sumber mendukung koordinasi sebagai pilihan tertinggi, tetapi tidak menjelaskan peringkat semua opsi. Saat menulis kasus baru, jelaskan urgensi, kewenangan, dan upaya koordinasi sebelumnya sebelum menetapkan bobot.

**Batas hasil:** Catatan ini mendokumentasikan inventaris sumber, bukan kunci aplikasi. Pada saat inventaris dibuat, 18 butir dalam tabel temuan perlu direvisi untuk adaptasi; 92 lainnya belum ditelaah. Kunci dan bobot PDF tidak dikoreksi di CSV. Dua kolom status pada inventaris kini merujuk pada naskah soal orisinal dan telaah versi aplikasi: lihat [catatan telaah Bab 62 v0.2.0](telaah-aplikasi.md). Penyelesaian naskah lokal bukan persetujuan publikasi.
