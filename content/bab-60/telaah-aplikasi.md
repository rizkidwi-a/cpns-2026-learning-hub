# Pemeriksaan Bab 60 v0.2.0 · preview lokal

**Yang diperiksa:** `paket.json` (30 TWK, 35 TIU, 45 TKP), bukan kunci PDF. Enam soal pilot dipertahankan; 104 soal tambahan masih draf. Latihan dan tryout membaca paket yang sama. Kunci dan bobot di CSV tetap milik sumber. Tidak ada perubahan pada paket Bab 59 atau seed bank umum.

## Pemeriksaan isi

- **TWK 3, 13, 23:** bedakan pemeriksaan oleh MK, penerusan usul dalam sidang paripurna DPR, dan keputusan MPR setelah kesempatan menyampaikan penjelasan. Rujukan: [UUD NRI 1945, Pasal 7B ayat (1), (5)–(7), naskah MK](https://s.mkri.id/public/content/infoumum/regulation/pdf/UUD%20NRI%2045%20.pdf).
- **TWK 9, 19, 29:** bedakan tawaran yang masih bisa ditolak, paket yang sudah ditinggalkan pengirim, dan pencegahan di loket. Tidak menyimpulkan setiap hadiah otomatis merupakan tindak pidana. Rujukan untuk penanganan: [prosedur pelaporan KPK](https://www.kpk.go.id/id/layanan/gratifikasi/prosedur-pelaporan-gratifikasi).
- **TWK 10, 20, 30:** bedakan kegiatan pendukung di daerah dari penetapan kebijakan diplomatik, moneter nasional, atau keimigrasian. Rujukan: [penjelasan Pasal 10 ayat (1) UU 23/2014](https://www.peraturan.go.id/files/uu23-2014pjl.pdf). Ini pemeriksaan tematik, bukan audit semua peraturan terbaru.
- **TIU:** `tests/test_bab60.py` mencocokkan hasil 20 soal numerik dengan **teks opsi berbobot 5**, bukan posisi huruf. Lima soal susunan diuji dengan enumerasi: no. 32 menghasilkan P–K–L–M–N; no. 39 menghasilkan C–A–D–B; no. 46 ada tiga urutan; no. 53 menghasilkan D–C–A–B–E; pada no. 60 syarat tambahan yang mengikat pasangan L–J menghasilkan satu urutan. Lima soal logika membedakan implikasi, kontraposisi, klaim eksistensial, kekeliruan membalik implikasi, dan irisan yang belum pasti. Lima analogi menyebut arah relasi (rujukan lokasi, alat–besaran, objek–tindakan, petunjuk–hasil, anggota–kelas).
- **TKP:** setiap opsi memiliki alasan dan bobot 1–5 yang mengikuti posisi opsi aplikasi. Contoh pembeda no. 75: menghentikan paparan data mendapat 4; menguji tampilan dan menindaklanjuti paparan yang sudah terjadi melengkapi respons 5. No. 109 membedakan diagnosis bersama berbasis waktu (4) dari kesepakatan penanggung jawab dan tenggat (5). Urutan ini rubrik latihan, bukan penilaian resmi BKN.

## Pemeriksaan teknis dan batas rilis

Dari root jalankan `python -B -m unittest discover -s tests -p 'test_*.py'`; dari `src/frontend` jalankan `pnpm check`, `pnpm typecheck`, dan build Vite. Uji browser lokal Bab 60 serta regresi Bab 59 meliputi membuka ketiga kartu, menjawab dan melihat pembahasan, membuka tryout dari kartu paket, memilih ulang jawaban, menandai ragu-ragu, dan menuntaskan sesi dengan sisa soal kosong. Satu pilihan bernilai 5 per subtes menghasilkan total 15, nomor bab yang sesuai di ringkasan lokal, dan tautan ulang ke bab yang sama.

**Belum disetujui untuk rilis.** Gunakan preview untuk menilai kewajaran pengecoh dan jarak nilai TKP, terutama apakah jawaban terbaik mudah ditebak hanya dari panjang teksnya. Kelulusan tes struktur, kunci numerik, atau alur browser tidak menggantikan telaah editorial independen dan uji pengguna.
