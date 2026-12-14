# Bab 63 · catatan inventaris sumber

Sumber: PDF lokal `59_sampai_68_Arsip_Latihan_Soal_CPNS_2026_XCOM_Sebelahkampus-0.pdf` (380 halaman, XCOM/Sebelahkampus). Judul Bab 63 ada di halaman **153**, setelah kunci no. 110 Bab 62. Soal no. 110 Bab 63 dan judul **Kunci Jawaban & Pembahasan Ringkas — Bab 63** berbagi halaman **187**. Kunci no. 110 Bab 63 ada di halaman **191**, sebelum judul Bab 64 pada halaman yang sama.

| Subtes | Nomor | Jumlah | Halaman soal | Halaman kunci |
|---|---|---:|---|---|
| TWK | 1–30 | 30 | 153–163 | 187–188 |
| TIU | 31–65 | 35 | 163–172 | 188–189 |
| TKP | 66–110 | 45 | 172–187 | 189–191 |

`halaman_soal` dan `halaman_kunci` menunjuk halaman awal butir dan entri kuncinya, dihitung dari halaman pertama PDF. Hasil `pdftotext -layout` dicocokkan dengan `pdftotext -raw` per halaman: nomor, teks soal, opsi, label topik, subtes, kunci, dan bobot cocok. [Inventaris](inventaris.csv) memuat 110 nomor unik berurutan, semuanya dengan lima opsi berlabel A–E dan satu entri kunci di PDF. Label topik asli dipertahankan. Seluruh 23 `topik_id` yang dipakai sudah ada di [katalog](../topik.json) dan cocok dengan subtesnya. [Bobot TKP](bobot-tkp.csv) memuat 45 baris atau 225 nilai dalam urutan A–E. Tiap baris berisi nilai 1–5 tepat sekali; huruf berbobot 5 cocok dengan `Skor 5` di PDF dan `kunci_sumber`. Bobot ini bukan rubrik resmi BKN.

## Temuan awal untuk telaah

| Nomor | Temuan sumber |
|---|---|
| 7, 17, 27 | Kunci E/D/E mencantumkan enam urusan absolut pemerintah pusat, tetapi pembahasan tidak menunjukkan aturan spesifik yang menghubungkan pungutan lalu lintas kapal di jalur pelayaran internasional dengan kewenangan tersebut. Periksa dasar kewenangan pelayaran dan retribusi sebelum adaptasi; telaah ini belum memeriksa aturan primer. |
| 31, 38, 45, 52, 59 | Sumber memilih A («lulus»). Premis hanya menjamin tokoh tidak gagal, bukan bahwa ia mengikuti seleksi atau bahwa hasilnya hanya lulus/gagal. Ubah simpulan atau nyatakan kedua asumsi itu. |
| 37 | Kunci E (peneliti–hipotesis) tidak cukup dibedakan dari A (dokter–resep) oleh relasi umum «profesi menghasilkan sesuatu». Mengidentifikasi temuan juga tidak sama dengan merumuskan hipotesis. |
| 40 | **Pengecoh identik**: C dan D sama-sama bernilai 21 (hal. 165). Ini bukan kunci ganda; pola suku genap memberi 17, yaitu E (kunci PDF, hal. 188). |
| 44 | Kunci D (barometer–tekanan udara), tetapi B (termometer–suhu badan) juga cocok dengan relasi alat dan besaran yang diukur/ditentukan. Alasan PDF tidak membedakan D dari B (hal. 166/188). |
| 51 | Kunci E (menu–makanan) masuk akal jika relasinya «daftar pilihan yang tersedia». B (kamus–kata) juga cocok bila relasinya dibaca lebih luas sebagai «daftar yang memuat unsur». |
| 58 | Kunci B (perjanjian–wanprestasi). Pembahasan menyamakan keduanya sebagai akibat pelanggaran, padahal wanprestasi adalah kegagalan memenuhi kewajiban kontraktual, bukan sanksinya. |
| 65 | Kunci D (erosi–kesuburan tanah). Jika relasinya hanya «menyebabkan penurunan», E (subsidi–harga) juga masuk akal bila harga berarti harga yang dibayar konsumen setelah subsidi. |

**Cek TIU:** Perhitungan ulang pada 20 butir numerik mendukung seluruh kunci cetak. Untuk no. 34, 41, 48, 55, dan 62, waktu bersama berturut-turut 4, 10, 4, 6, dan 7 hari; semuanya memenuhi `X < Y` dan tidak memenuhi `2X = Y`. Uji permutasi no. 32, 39, 46, 53, dan 60 memberi satu urutan masing-masing, sesuai kunci. Duplikasi opsi no. 40 dan analogi no. 44 juga diperiksa pada tampilan PDF.

**TKP:** Enam keluarga kasus mengulang peringkat tindakan yang sama meski nama, instansi, dan posisi opsi berubah. Contoh: pada no. 70, 76, 82, 88, 94, 100, dan 106, koordinasi lintas unit mendapat skor 5 dan eskalasi langsung skor 4. Urutan ini bergantung pada kondisi seperti kewenangan mengakses data, urgensi, dan apakah koordinasi sudah dicoba. Pembahasan sumber menjelaskan pilihan tertinggi, tetapi tidak membenarkan selisih semua bobot. Untuk soal orisinal, nyatakan kondisi yang memengaruhi penilaian dan beri alasan pada setiap opsi.

**Batas hasil:** Catatan ini mendeskripsikan PDF, bukan penilaian naskah aplikasi. Saat inventaris awal dibuat, 14 butir ditandai `perlu-revisi` untuk adaptasi dan 96 lainnya `belum-ditelaah`. Kunci dan bobot sumber tidak diubah. Kolom status saat ini merujuk pada soal orisinal [Bab 63 v0.2.0](paket.json); lihat [telaah aplikasi](telaah-aplikasi.md) untuk perubahan dan batas pemeriksaannya. Kelemahan soal PDF yang dicatat di atas tetap berlaku pada sumber.
