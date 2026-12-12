# Bab 60 · catatan inventaris sumber

Dalam PDF *Arsip Latihan Soal CPNS 2026* (XCOM/Sebelahkampus), judul Bab 60 muncul di halaman 39 **setelah** kunci terakhir Bab 59. Soal 110 dan awal kunci Bab 60 berbagi halaman 72; kunci berakhir di halaman 76, sebelum judul Bab 61 di halaman 77. `halaman_soal` adalah halaman awal soal, dihitung dari halaman pertama PDF.

`inventaris.csv` mencatat kunci **menurut PDF**, bukan koreksi editorial. Untuk 45 soal TKP, `kunci_sumber` adalah huruf bernilai 5. Rincian per huruf ada di `bobot-tkp.csv`, dihubungkan lewat `id`. Setiap baris memuat nilai 1–5 masing-masing sekali dan cocok dengan huruf bernilai 5. Ini bukan rubrik resmi BKN.

## Temuan awal untuk telaah

| Nomor | Temuan sumber |
|---|---|
| 33, 40, 47 | Pengecoh identik: no. 33 memuat 21 pada A/C/E, no. 40 memuat 24 pada B/C, no. 47 memuat 33 pada A/D. Ini **bukan** tiga kasus kunci ganda: pola suku genap menghasilkan 17 (B), 20 (E), dan 29 (C). |
| 31, 38, 45, 52, 59 | Sumber mengunci A («lulus»). Premis terakhir hanya meniadakan kegagalan; simpulan memerlukan asumsi bahwa yang bersangkutan mengikuti seleksi dan hasilnya hanya lulus atau gagal. |
| 37 | Sumber memilih A (barometer–tekanan udara), tetapi B (termometer–suhu badan) juga memenuhi relasi alat–besaran yang diukur. |
| 51 | Kunci A memperlakukan sanksi dan wanprestasi sebagai akibat yang sejajar. Wanprestasi justru merupakan pelanggaran perjanjian, bukan sanksinya. |
| 65 | Sumber memilih E (peneliti–hipotesis); bila relasinya hanya profesi–hasil kerja, A (dokter–resep) juga masuk akal. |

**Keputusan untuk aplikasi:** enam soal pilot dipertahankan dan 104 draf ditambahkan untuk preview lokal; belum ada persetujuan rilis. Hasil pemeriksaan soal aplikasi dicatat [terpisah](telaah-aplikasi.md). Saat menyusun soal orisinal, pertegas premis atau relasi dan uji semua opsi; jangan mengganti `kunci_sumber` dengan jawaban editorial. Pemeriksaan nomor, halaman, opsi A–E, dan bobot bukan telaah substansi seluruh paket.
