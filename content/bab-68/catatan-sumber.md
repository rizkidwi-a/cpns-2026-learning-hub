# Bab 68 · catatan inventaris sumber

Sumber: PDF lokal `59_sampai_68_Arsip_Latihan_Soal_CPNS_2026_XCOM_Sebelahkampus-0.pdf` (380 halaman, XCOM/Sebelahkampus). Kunci dan pembahasan no. 110 Bab 67 berakhir di halaman **342**. Judul **Bab 68 — Paket Simulasi SKD CPNS 2026 (110 Soal)** dan soal no. 1 mulai di halaman **343**. Setelah soal no. 110, judul **Kunci Jawaban & Pembahasan Ringkas — Bab 68** dan dua entri pertama muncul pada halaman yang sama (**376**). Kunci dan pembahasan no. 110 berakhir di halaman **380**, halaman terakhir PDF. Tidak ada bab atau lampiran sesudahnya.

| Subtes | Nomor | Jumlah | Halaman soal | Halaman kunci |
|---|---|---:|---|---|
| TWK | 1–30 | 30 | 343–353 | 376–378 |
| TIU | 31–65 | 35 | 353–361 | 378–379 |
| TKP | 66–110 | 45 | 362–376 | 379–380 |

`halaman_soal` dan `halaman_kunci` menunjuk halaman awal butir dan entri kunci, dihitung dari halaman pertama PDF. Hasil `pdftotext -layout` dan `pdftotext -raw` dicocokkan per butir: nomor, halaman, subtes, label topik, teks soal dan opsi, kunci, pembahasan, dan bobot. Batas bab, peralihan ke kunci, akhir PDF, no. 34, dan opsi duplikat no. 40, 47, dan 54 juga dicek pada tampilan PDF.

[Inventaris](inventaris.csv) berisi 110 nomor unik (1–110). Semua butir memiliki lima opsi berlabel A–E dan satu entri kunci cetak. Label asli `topik` dipertahankan dan 23 `topik_id` dipilih menurut kemampuan yang diuji dan subtesnya di [katalog yang ada](../topik.json). [Bobot TKP](bobot-tkp.csv) mencatat 45 × 5 = 225 nilai dalam urutan A–E. Tiap butir memiliki bobot 1–5 tepat sekali; opsi berbobot 5 cocok dengan `Skor 5` di PDF dan `kunci_sumber`. Kunci dan bobot cetak bukan kunci atau rubrik resmi BKN.

## Temuan awal untuk telaah

| Nomor | Temuan sumber dan implikasi untuk adaptasi |
|---|---|
| 2, 12, 22 | Kunci cetak C/A/E menyebut enam urusan absolut pemerintah pusat, tetapi pembahasannya tidak menunjukkan aturan spesifik yang menghubungkan pungutan lalu lintas kapal di jalur internasional dengan pembagian kewenangan itu. Cek dasar hukum pelayaran dan retribusi sebelum adaptasi. Aturan primer belum diverifikasi. |
| 31, 38, 45, 52, 59 | A menyimpulkan tokoh lulus, padahal premis hanya menyingkirkan kemungkinan ia gagal. Soal tidak memastikan ia mengikuti seleksi atau bahwa hasilnya hanya lulus/gagal. Tambahkan asumsi itu atau ubah simpulan menjadi yang benar-benar mengikuti premis. |
| 34 | **Dua jawaban benar.** Masing-masing orang perlu 10 hari sehingga bersama-sama X = 5 hari; Y = 10. **B (`X < Y`)** dan **D (`2X = Y`)** sama-sama benar (hal. 354). Kunci cetak B (hal. 378) dipertahankan; opsi perlu dibuat saling eksklusif saat adaptasi. |
| 40, 47, 54 | **Pengecoh duplikat:** no. 40 D/E = 33 (hal. 355), no. 47 A/D = 20 (hal. 357), no. 54 A/C = 28 (hal. 359). Dengan pola suku ganjil/genap, hasilnya berturut-turut 29, 16, dan 24: masing-masing hanya cocok dengan kunci cetak C, B, dan E (hal. 378). |
| 37 | Kunci A (peneliti–hipotesis), tetapi relasi umum «profesi menghasilkan sesuatu» juga cocok dengan E (dokter–resep). Auditor mengidentifikasi temuan; peneliti merumuskan hipotesis. Gunakan relasi yang lebih spesifik dan sejajar. |
| 44 | Kunci A (barometer–tekanan udara), tetapi D (termometer–suhu badan) juga memenuhi relasi umum alat dan besaran yang diukur atau ditentukan. |
| 51 | Kunci C (menu–makanan) paling dekat bila relasinya «daftar pilihan yang tersedia», tetapi B (kamus–kata) juga cocok jika relasinya hanya «daftar yang memuat unsur». Buat pembeda itu lebih jelas. |
| 58 | Kunci C (perjanjian–wanprestasi). Pembahasan menyamakan akibat pelanggaran dengan wanprestasi, padahal wanprestasi adalah kegagalan memenuhi kewajiban kontraktual, bukan sanksinya. |
| 65 | Kunci D (erosi–kesuburan tanah), tetapi C (subsidi–harga) juga dapat berarti «menyebabkan penurunan» bila harga dimaknai sebagai harga efektif yang dibayar konsumen. |

**Cek TIU:** Hitung ulang 20 butir numerik. Sebanyak 19 butir memiliki satu opsi benar sesuai kunci cetak; hanya no. 34 memiliki dua. Uji permutasi no. 32, 39, 46, 53, dan 60 masing-masing menghasilkan satu urutan yang sesuai kunci cetak. No. 49 dan 63 mengulang angka, diskon, dan isi opsi; nomornya tetap dipertahankan karena keduanya tercetak, tetapi jangan hanya mengganti nama dan urutan opsi saat membuat variasi.

**TKP:** Enam pola kasus mengulang peringkat tindakan meski tokoh, instansi, dan huruf opsi berubah. Misalnya, no. 71, 77, 83, 89, 95, 101, dan 107 memberi skor 5 untuk penyelarasan beban serta tenggat lintas unit dan skor 4 untuk eskalasi langsung. Perbedaan itu bergantung pada urgensi, kewenangan akses data, dan upaya koordinasi sebelumnya. Pembahasan cetak mendukung pilihan terbaik secara umum, bukan alasan untuk kelima skor. Untuk soal orisinal, nyatakan konteks yang menentukan peringkat dan jelaskan tiap skor.

**Batas hasil sumber:** Pada inventaris awal, 17 butir dalam tabel temuan ditandai `perlu-revisi` untuk adaptasi; 93 lainnya `belum-ditelaah`. Temuan itu tetap berlaku untuk PDF. Kolom status kini mencatat penulisan dan telaah **soal aplikasi**, bukan koreksi kunci atau bobot cetak. Lihat [telaah aplikasi Bab 68](telaah-aplikasi.md) untuk keputusan adaptasi, rujukan, dan batas pengujian. Bab 68 adalah bab terakhir PDF; kelengkapan naskah tidak berarti sudah dipublikasikan.
