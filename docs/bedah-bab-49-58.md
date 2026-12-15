# Paket 11–20 · Telaah sumber Bab 49–58

**Sumber lokal:** `49_50_51_52_53_54_55_56_57_58_Arsip_Latihan_Soal_CPNS_2026_oleh_XCOM_Sebelahkampus.pdf`, 286 halaman. SHA-256 `805f0a3af007df483c5d4932b29c8d7b4d2e797f047e00fe0ca85c75e6c5e452`. PDF dan salinan teks lengkap tidak disertakan di Git.

Dua ekstraksi dari `pdftotext -layout` cocok setelah penyatuan baris dan normalisasi spasi: 1.100 nomor, 5.500 opsi, 1.100 kunci, 2.250 bobot TKP dan halaman awal soal/kunci. Keduanya menggunakan lapisan teks PDF, bukan pemeriksaan visual seluruh halaman. Nomor halaman dihitung dari satu dengan mempertahankan pemisah halaman, dan nomor baris pada catatan mengacu pada keluaran `pdftotext -layout` sebelum penyatuan baris. Setiap bab dikenali dari judul bab dan judul bagian kunci. Tidak ada huruf atau bobot sumber yang ditimpa berdasarkan penilaian editorial.

| Subtes | Hasil penilaian kunci dan opsi PDF | Keputusan untuk aplikasi |
|---|---|---|
| [300 TWK](telaah-49-58/twk.md) | 180 sesuai, 40 dengan catatan, 40 ambigu, 40 perlu revisi premis. | Perjelas hubungan keluarga dalam konflik kepentingan, pisahkan ejaan dari kelugasan surat dan hindari tokoh anakronistis pada peristiwa sejarah. |
| [350 TIU](telaah-49-58/tiu.md) | 292 sesuai, 50 perlu asumsi logis, 4 berpotensi memakai dua nama untuk satu orang, 4 mempunyai pengecoh setara. Tidak ditemukan salah hitung kunci numerik. | Gunakan implikasi faktual, nama unik, opsi pecahan berbeda nilainya serta laju dan produktivitas yang eksplisit. |
| [450 TKP](telaah-49-58/tkp.md) | Enam skenario × 75. Konsisten dalam tiap pola, tetapi pada 150 soal perbedaan nilai 3 vs 4 kurang kuat. | Variasikan situasi, tenggat, wewenang dan pilihan tindakan. Alasan disusun untuk setiap opsi baru, bukan berdasarkan posisi huruf di PDF. |

## Menelusuri satu nomor

Untuk Bab 49 nomor 56, cari `b49-056` di [inventaris](../content/bab-49/inventaris.csv) dan [validasi sumber](../content/bab-49/validasi-sumber.csv). Jawaban sumber 3/5 benar, tetapi dua pengecohnya sama-sama 1/2. Soal [aplikasi](../content/bab-49/paket.json) di ID tersebut tetap menguji peluang, **bukan** salinan redaksi, data atau opsi sumber. Untuk TKP bandingkan dengan [bobot cetak](../content/bab-49/bobot-tkp.csv) hanya saat memeriksa PDF.

Pada setiap folder `content/bab-N`, kolom `kunci_sumber` mempertahankan huruf cetak. `hasil_telaah` berisi opsi yang dapat dipertahankan beserta alternatif bersyarat (TWK), hasil penyelesaian (TIU), atau hasil pencocokan huruf dan bobot (TKP). Status di `validasi-sumber.csv` menilai **sumber**; `status_penulisan` dan `status_verifikasi` di inventaris menilai **soal aplikasi**. Telaah berbantuan model tidak sama dengan pengesahan manusia independen. Kunci dan penilaian TKP bukan pedoman resmi BKN.

## Nomor tampilan dan identitas

Bab 59–68 tetap Paket 1–10. Bab 49–58 memakai `nomor_paket` 11–20 di JSON. Indeks Vite mengurutkan menurut nomor tampilan, sedangkan URL, ID soal, hasil dan versi tetap terkait bab sumber. Soal dimuat saat paket dibuka, bukan dimasukkan ke halaman awal. Tidak ada perubahan pada seed bank umum.
