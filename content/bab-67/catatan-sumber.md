# Bab 67 · catatan inventaris sumber

Sumber: PDF lokal `59_sampai_68_Arsip_Latihan_Soal_CPNS_2026_XCOM_Sebelahkampus-0.pdf` (380 halaman, XCOM/Sebelahkampus). Judul **Bab 67** dan soal no. 1 mulai di halaman **305**, setelah kunci dan pembahasan no. 110 Bab 66 pada halaman yang sama. Soal no. 110 Bab 67 serta judul **Kunci Jawaban & Pembahasan Ringkas — Bab 67** berada di halaman **338**. Kunci dan pembahasan no. 110 Bab 67 berakhir di halaman **342**; judul **Bab 68** baru muncul di halaman **343**.

| Subtes | Nomor | Jumlah | Halaman soal | Halaman kunci |
|---|---|---:|---|---|
| TWK | 1–30 | 30 | 305–315 | 338–340 |
| TIU | 31–65 | 35 | 315–323 | 340–341 |
| TKP | 66–110 | 45 | 324–338 | 341–342 |

`halaman_soal` dan `halaman_kunci` adalah halaman awal butir dan entri kunci, dihitung dari halaman pertama PDF. Ekstraksi `pdftotext -layout` dan `pdftotext -raw` dicocokkan per butir: nomor, halaman, subtes, label topik, teks soal dan opsi, kunci, pembahasan, serta bobot. Batas bab, peralihan ke bagian kunci dan pengecoh identik no. 33 juga diperiksa pada tampilan PDF.

[Inventaris](inventaris.csv) mencatat 110 nomor unik (1–110). Setiap butir memiliki lima opsi berlabel A–E dan satu entri kunci cetak. Label `topik` dipertahankan; 23 `topik_id` dicocokkan dengan kemampuan yang diuji dan subtesnya di [katalog yang ada](../topik.json). [Bobot TKP](bobot-tkp.csv) menyimpan 45 × 5 = 225 nilai dalam urutan A–E. Tiap baris berisi nilai 1–5 tepat sekali; huruf berbobot 5 cocok dengan `Skor 5` di PDF dan `kunci_sumber` di inventaris. Kunci dan bobot cetak bukan kunci atau rubrik resmi BKN.

## Temuan awal untuk telaah

| Nomor | Temuan sumber dan implikasi untuk adaptasi |
|---|---|
| 3, 13, 23 | Kunci C/D/B menyebut enam urusan absolut pemerintah pusat, tetapi pembahasan tidak menunjukkan aturan spesifik yang mengaitkan pungutan lalu lintas kapal di jalur internasional dengan pembagian kewenangan tersebut. Cek dasar kewenangan pelayaran dan retribusi sebelum adaptasi; aturan primer belum diverifikasi. |
| 31, 38, 45, 52, 59 | Kunci A menyatakan tokoh lulus. Premis hanya menyingkirkan kemungkinan tokoh gagal, tanpa memastikan ia mengikuti seleksi atau bahwa hasilnya hanya lulus/gagal. Nyatakan asumsi itu atau ubah simpulan agar benar-benar mengikuti premis. |
| 33 | **Pengecoh identik:** C dan D sama-sama 28 (hal. 315). Suku genap 6, 12, 18, 24 mendukung kunci A (hal. 340); duplikasi tidak menghasilkan dua jawaban benar. |
| 37 | Kunci D (menu–makanan) paling dekat untuk relasi «daftar pilihan yang tersedia». Opsi B (kamus–kata) juga cocok jika relasinya hanya «daftar yang memuat unsur». Pertajam relasi pada soal orisinal. |
| 44 | Kunci E (perjanjian–wanprestasi). Pembahasan menyamakan akibat pelanggaran dengan wanprestasi, padahal wanprestasi adalah kegagalan memenuhi kewajiban kontraktual, bukan sanksinya. |
| 51 | Kunci A (erosi–kesuburan tanah). Opsi E (subsidi–harga) juga masuk akal untuk relasi «menyebabkan penurunan» apabila harga dimaknai sebagai harga efektif yang ditanggung konsumen. |
| 58 | Kunci C (peneliti–hipotesis). Relasi «profesi menghasilkan sesuatu» juga cocok dengan E (dokter–resep); menemukan temuan audit tidak sama dengan merumuskan hipotesis. |
| 65 | Kunci B (barometer–tekanan udara), tetapi C (termometer–suhu badan) juga memenuhi relasi umum alat dan besaran yang diukur/ditentukan. |

**Cek TIU:** Penghitungan ulang 20 butir numerik menemukan tepat satu opsi benar per butir, sesuai kunci cetak. Uji permutasi no. 32, 39, 46, 53, dan 60 menghasilkan tepat satu urutan per butir, juga sesuai kunci cetak.

**TKP:** Enam pola kasus mengulang urutan bobot tindakan meski nama, instansi, dan posisi huruf berubah. Misalnya, no. 66, 72, 78, 84, 90, 96, 102, dan 108 menempatkan koordinasi lintas unit pada skor 5 dan eskalasi langsung pada skor 4. Urutan itu bergantung pada urgensi, kewenangan akses data, dan upaya koordinasi sebelumnya. Pembahasan cetak menjelaskan pilihan terbaik secara umum, bukan selisih kelima bobot. Untuk soal orisinal, nyatakan konteks yang menentukan peringkat dan jelaskan setiap skor; jangan warisi bobot hanya dari huruf.

**Batas hasil sumber:** Pada inventaris awal, 14 butir dalam tabel temuan ditandai `perlu-revisi` untuk adaptasi; 96 lainnya `belum-ditelaah`. Temuan itu tetap berlaku untuk PDF. Status pada CSV sekarang mencatat penulisan dan telaah **soal aplikasi**, bukan koreksi atas isi PDF. Nomor, halaman, label, topik, kunci, dan bobot sumber dipertahankan. Lihat [telaah aplikasi Bab 67](telaah-aplikasi.md) untuk keputusan adaptasi, pemeriksaan, dan batas uji; tidak ada publikasi dari sesi ini.
