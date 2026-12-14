# Bab 66 · catatan inventaris sumber

Sumber: PDF lokal `59_sampai_68_Arsip_Latihan_Soal_CPNS_2026_XCOM_Sebelahkampus-0.pdf` (380 halaman, XCOM/Sebelahkampus). Judul **Bab 66** dan soal no. 1 mulai di halaman **267**, setelah kunci no. 110 Bab 65. Soal no. 110 Bab 66 dan judul **Kunci Jawaban & Pembahasan Ringkas — Bab 66** berada di halaman **301**. Kunci dan pembahasan no. 110 Bab 66 berakhir di halaman **305**, sebelum judul Bab 67 pada halaman yang sama.

| Subtes | Nomor | Jumlah | Halaman soal | Halaman kunci |
|---|---|---:|---|---|
| TWK | 1–30 | 30 | 267–277 | 301–302 |
| TIU | 31–65 | 35 | 277–286 | 302–303 |
| TKP | 66–110 | 45 | 286–301 | 303–305 |

`halaman_soal` dan `halaman_kunci` menunjuk halaman awal butir dan entri kunci, dihitung dari halaman pertama PDF. Hasil `pdftotext -layout` dan `pdftotext -raw` cocok per butir untuk nomor, halaman, subtes, label topik, soal dan opsi, kunci, pembahasan, serta bobot. Batas bab dan halaman soal dengan opsi identik atau jawaban ganda juga diperiksa pada tampilan PDF.

[Inventaris](inventaris.csv) berisi 110 nomor unik (1–110), masing-masing dengan opsi berlabel A–E dan satu entri kunci cetak. Label `topik` dipertahankan; pemetaan kemampuan memakai 23 `topik_id` dari [katalog yang ada](../topik.json), sesuai subtesnya. [Bobot TKP](bobot-tkp.csv) berisi 45 baris, total 225 nilai dalam urutan A–E. Tiap baris memuat nilai 1–5 tepat sekali; huruf berbobot 5 cocok dengan `Skor 5` di PDF dan `kunci_sumber`. Kunci dan bobot ini adalah data sumber latihan, bukan rubrik resmi BKN.

## Temuan awal untuk telaah

| Nomor | Temuan sumber |
|---|---|
| 4, 14, 24 | Kunci B/E/D mencantumkan enam urusan absolut pemerintah pusat, tetapi pembahasan tidak menunjukkan aturan spesifik yang mengaitkan pungutan lalu lintas kapal di jalur internasional dengan daftar tersebut. Periksa dasar kewenangan pelayaran dan retribusi sebelum adaptasi; aturan primer belum diverifikasi. |
| 31, 38, 45, 52, 59 | Kunci A menyatakan tokoh lulus. Premis hanya menyingkirkan kemungkinan ia gagal, tanpa memastikan ia mengikuti seleksi atau bahwa hasilnya hanya lulus/gagal. Nyatakan domain dan asumsi tersebut secara eksplisit atau ubah simpulan. |
| 33, 40, 47, 54 | **Pengecoh identik:** no. 33 A/E = 22 (hal. 278), no. 40 D/E = 20 (hal. 279), no. 47 D/E = 27 (hal. 281), no. 54 C/D = 20 (hal. 283). Pola suku genap tetap mendukung B/A/B/B berturut-turut. |
| 37 | Kunci C (erosi–kesuburan tanah). Opsi B (subsidi–harga) juga cocok dengan relasi «menyebabkan penurunan» jika harga berarti harga efektif yang dibayar konsumen. |
| 39 | **Dua pegawai bernama Kane** di soal dan opsi C/E identik (hal. 279). Pembahasan (hal. 302) menempatkan seorang Kane pertama dan yang lain terakhir. Jika keduanya dibedakan seperti dalam pembahasan, urutan memuat Heskey di posisi ketiga (D); redaksi soal tidak membedakan rujukan kedua nama tersebut. |
| 44 | Kunci A (peneliti–hipotesis). Jika relasinya sekadar «profesi menghasilkan sesuatu», B (dokter–resep) juga masuk akal. Menemukan temuan audit tidak sama dengan merumuskan hipotesis. |
| 51 | Kunci B (barometer–tekanan udara), tetapi E (termometer–suhu badan) juga memenuhi relasi umum instrumen dan besaran yang ditentukan/diukur. |
| 55 | **Dua opsi benar** (hal. 283). Kedua pekerja masing-masing perlu 8 hari; bersama-sama X = 4 hari dan Y = 8, sehingga B (`X < Y`) maupun D (`2X = Y`) benar. PDF hal. 303 hanya mencetak B; inventaris tetap mencatat B. |
| 58 | Kunci B (menu–makanan) lebih dekat untuk relasi «daftar pilihan yang tersedia»; C (kamus–kata) juga masuk akal bila relasinya hanya «daftar yang memuat unsur». |
| 65 | Kunci A (perjanjian–wanprestasi). Pembahasan menyetarakan akibat pelanggaran dengan wanprestasi, padahal wanprestasi adalah kegagalan memenuhi kewajiban kontraktual, bukan sanksinya. |

**Cek TIU:** Hitung ulang seluruh 20 butir numerik mendukung kunci cetak; hanya no. 55 yang juga memiliki opsi benar lain. Uji permutasi no. 32, 46, 53, dan 60 menghasilkan satu urutan per soal sesuai kunci. No. 39 menghasilkan urutan yang dimaksud sumber setelah dua Kane diberi identitas berbeda.

**TKP:** Enam pola kasus mengulang peringkat tindakan meskipun nama, instansi, dan posisi huruf berubah. Misalnya, no. 67, 73, 79, 85, 91, 97, 103, dan 109 memberi skor 5 pada koordinasi lintas unit dan skor 4 pada eskalasi langsung. Perbandingan itu bergantung pada urgensi, kewenangan akses data, dan upaya koordinasi sebelumnya. Pembahasan PDF mendukung respons terbaik, tetapi tidak menjabarkan perbedaan kelima bobot; soal orisinal perlu memberi kondisi yang cukup dan alasan untuk masing-masing skor.

**Batas inventaris awal:** Sebelum adaptasi, sembilan belas butir dalam tabel temuan ditandai `perlu-revisi`; 91 lainnya `belum-ditelaah`. Kunci dan bobot cetak dipertahankan sebagai rekam sumber. Status di CSV kini mengikuti naskah orisinal [paket v0.2.0](paket.json), bukan perbaikan atau persetujuan atas naskah PDF. Lihat [telaah aplikasi](telaah-aplikasi.md) untuk keputusan adaptasi, verifikasi, dan batas uji; tidak ada publikasi.
