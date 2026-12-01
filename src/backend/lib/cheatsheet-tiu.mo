// Cheatsheet data: TIU Lembar 26-36 (section = #tiu).
// Each entry is a Types.Lembar:
//   { number; section; bab : ?Text; title; cues : [{ question; answer }];
//     notes : [{ heading; blocks : [#paragraph / #bullets / #table { headers; rows }] }];
//     summary }
// Copied faithfully from the PDF (Lembar 26-36).
import Types "../types/cheatsheet";

module {
  public func lembar() : [Types.Lembar] {
    [
      {
        number = 26;
        section = #tiu;
        bab = ?"TIU Bab 1";
        title = "Kisi-Kisi KepmenPANRB No. 674/2026 & Manajemen Waktu CAT";
        cues = [
          { question = "Dasar aturan SKD CPNS 2026?"; answer = "KepmenPANRB Nomor 674 Tahun 2026." },
          { question = "Jumlah soal, skor & PG TIU?"; answer = "35 soal; skor maks 175; PG Umum 80, Cumlaude 85, Disabilitas/Papua 60." },
          { question = "3 Pilar Kisi-Kisi TIU 2026?"; answer = "Kemampuan Verbal, Numerik, dan Figural." },
          { question = "Target waktu total TIU?"; answer = "25–28 menit (3 gelombang pengerjaan)." },
        ];
        notes = [
          {
            heading = "1. STRUKTUR PENILAIAN & PILAR TIU (KEPMENPANRB NO. 674/2026)";
            blocks = [
              #paragraph("Dalam ujian CAT BKN (110 soal / 100 menit), TIU terdiri atas 35 soal (bobot 40%, benar +5, salah/kosong 0, skor maksimal 175). Passing grade: 80 (Umum), 85 (Cumlaude), dan 60 (Disabilitas/Putra-Putri Papua)."),
              #table({
                headers = ["Pilar TIU", "Submateri Resmi 2026", "Alokasi Waktu Ideal"];
                rows = [
                  ["1. Verbal", "Analogi, Silogisme, dan Penalaran Analitis (sinonim/antonim melebur dalam analogi).", "35–45 detik/soal (± 8 menit)"],
                  ["2. Numerik", "Berhitung, Deret Angka, Perbandingan Kuantitatif, dan Soal Cerita.", "45–60 detik/soal (± 12 menit)"],
                  ["3. Figural", "Analogi Gambar, Ketidaksamaan Gambar, dan Serial Gambar.", "30–45 detik/soal (± 5 menit)"],
                ];
              }),
            ];
          },
          {
            heading = "2. PROTOKOL EKSEKUSI TIGA GELOMBANG DI LAYAR CAT";
            blocks = [
              #bullets([
                "Gelombang 1 (Menit 0–10 | Pemanenan Skor Cepat): Kerjakan seketika soal berhitung pecahan/desimal mudah, deret 1–2 larik langsung terlihat, analogi kata familiar, dan figural ketidaksamaan dasar.",
                "Gelombang 2 (Menit 10–20 | Analisis Terstruktur): Kerjakan silogisme kuantor/implikasi, perbandingan X dan Y, figural serial/matriks 3×3, dan soal cerita perbandingan menggunakan rumus cepat.",
                "Gelombang 3 (Menit 20–28 | Soal Kompleks & Verifikasi): Selesaikan penalaran analitis bertingkat (meja bundar, jadwal, rute) dan soal jarak-kecepatan-waktu. Pastikan tidak ada nomor kosong.",
              ]),
            ];
          },
        ];
        summary = "TIU menguji Verbal, Numerik, dan Figural (35 soal, PG Umum 80). Terapkan strategi 3 gelombang dalam 25–28 menit agar skor cepat terkumpul lebih dulu dan tidak kehabisan waktu untuk TKP.";
      },
      {
        number = 27;
        section = #tiu;
        bab = ?"TIU Bab 2";
        title = "Kemampuan Verbal: Analogi Kata, Kalimat & Idiom";
        cues = [
          { question = "3 Langkah kunci Analogi?"; answer = "Kalimat jembatan spesifik, kunci arah/kelas kata, bedah peran sintaksis." },
          { question = "Contoh jembatan spesifik?"; answer = "RAWON : KELUAK = BALADO : CABAI (bumbu pemberi warna khas)." },
          { question = "Arti Mangkus & Sangkil?"; answer = "Mangkus = efektif/manjur. Sangkil = efisien/berdaya guna." },
          { question = "Arti Galat, Nisbah & Elusif?"; answer = "Galat = keliru; Nisbah = rasio; Elusif = misterius/sulit dipahami." },
        ];
        notes = [
          {
            heading = "1. TAKTIK MENGUNCI JAWABAN ANALOGI & 12 POLA HUBUNGAN";
            blocks = [
              #paragraph("Buat kalimat jembatan spesifik yang menghubungkan kata pertama dan kedua, lalu kunci arah dan kelas kata (jika kiri Kata Kerja : Kata Benda, kanan wajib sama). Untuk analogi kalimat, samakan peran sintaksis (Pelaku + Tindakan + Objek + Tujuan)."),
              #table({
                headers = ["Kategori Hubungan", "Contoh Padanan Standar Ujian"];
                rows = [
                  ["Alat & Fungsi / Produk", "Pensil : Tulis = Pisau : Iris | Telepon : Suara = Kamera : Gambar"],
                  ["Cara Operasi & Sebab-Akibat", "Flute : Tiup = Harpa : Petik | Mual : Muntah = Sakit : Mengaduh"],
                  ["Bagian & Jenis Induk", "Pupil : Mata = Kancing : Baju | Karate : Bela Diri = Balet : Tari"],
                  ["Bahan Baku & Tahapan", "Susu : Keju = Daging : Sosis | Ulat : Kepompong : Kupu = Benang : Kain : Pakaian"],
                  ["Satuan, Ilmu & Penemu", "Desibel : Suara = Volt : Listrik | Barometer : Torricelli = Penisilin : Fleming"],
                ];
              }),
            ];
          },
          {
            heading = "2. BANK IDIOM & KOSAKATA SERAPAN BAKU SERING KELUAR";
            blocks = [
              #bullets([
                "Idiom / Kiasan: Makan hati (sedih/beban pikiran), Kepala batu (keras kepala), Lurus hati (jujur), Main mata (melirik/isyarat), Muka dua (munafik), Kaki tangan (suruhan), Tinggi hati (sombong), Besar mulut (suka membual), Buah tangan (oleh-oleh).",
                "Kata Serapan: Pasak (baji pengunci), Mangkus (efektif), Sangkil (efisien), Bajau (memukul), Melik (ingin memiliki), Galat (keliru), Iterasi (perulangan), Romantika (lika-liku hidup), Nisbah (perbandingan), Elusif (sulit dipahami).",
              ]),
            ];
          },
        ];
        summary = "Kunci soal analogi terletak pada kalimat jembatan yang presisi serta kesamaan arah dan kelas kata (KK/KB/KS). Kuasai kosakata kiasan dan serapan KBBI karena sinonim/antonim diujikan lewat analogi.";
      },
      {
        number = 28;
        section = #tiu;
        bab = ?"TIU Bab 2";
        title = "Silogisme Proposisional: Implikasi, Negasi & Ekuivalensi";
        cues = [
          { question = "Modus Ponens vs Tollens?"; answer = "Ponens: p ⇒ q, p ⊢ q. Tollens: p ⇒ q, ~q ⊢ ~p." },
          { question = "Ekuivalensi pernyataan p ⇒ q?"; answer = "Kontraposisi (~q ⇒ ~p) atau Disjungsi (~p ∨ q)." },
          { question = "Negasi dari \"Jika p maka q\"?"; answer = "p ∧ ~q (p terjadi DAN q tidak terjadi)." },
          { question = "Jebakan invers (~p ⇒ ~q)?"; answer = "Jika premis 2 adalah ~p, TIDAK sah menyimpulkan ~q." },
        ];
        notes = [
          {
            heading = "1. KAIDAH PENARIKAN KESIMPULAN LOGIKA FORMAL";
            blocks = [
              #paragraph("Tarik kesimpulan murni berdasarkan struktur premis di soal, jangan gunakan asumsi di luar teks. Implikasi \"Jika p maka q\" (p ⇒ q) tidak berlaku bolak-balik."),
              #table({
                headers = ["Kaidah Logika", "Premis 1 & Premis 2", "Simpulan Sah", "Jebakan yang Wajib Ditolak"];
                rows = [
                  ["Modus Ponens", "P1: p ⇒ q | P2: p", "q", "Jika P2 adalah q, tidak dapat disimpulkan p."],
                  ["Modus Tollens", "P1: p ⇒ q | P2: ~q", "~p", "Jika P2 adalah ~p, tidak dapat disimpulkan ~q."],
                  ["Silogisme Hipotetis", "P1: p ⇒ q | P2: q ⇒ r", "p ⇒ r", "Jangan dibalik menjadi r ⇒ p."],
                  ["Silogisme Disjungtif", "P1: p ∨ q | P2: ~p", "q", "Berlaku pada pilihan eksklusif (p atau q)."],
                  ["Ekuivalensi Implikasi", "Pernyataan: p ⇒ q", "~q ⇒ ~p atau ~p ∨ q", "Jangan ubah menjadi ~p ⇒ ~q."],
                  ["Negasi Implikasi", "Ingkaran: ~(p ⇒ q)", "p ∧ ~q", "Negasi implikasi tidak memakai kata \"Jika... maka...\"."],
                ];
              }),
            ];
          },
          {
            heading = "2. HUKUM DE MORGAN & NEGASI KUANTOR";
            blocks = [
              #bullets([
                "Negasi Konjungsi ~(p ∧ q): ekuivalen dengan ~p ∨ ~q (Tidak p atau tidak q).",
                "Negasi Disjungsi ~(p ∨ q): ekuivalen dengan ~p ∧ ~q (Tidak p dan tidak q).",
                "Negasi Kuantor: Ingkaran dari \"Semua A adalah B\" adalah \"Ada/Sebagian A bukan B\" (bukan \"Semua A bukan B\").",
              ]),
            ];
          },
        ];
        summary = "Hanya dua penarikan kesimpulan implikasi tunggal yang sah: Ponens (p maka q) dan Tollens (~q maka ~p). Ekuivalensi (p ⇒ q) adalah (~q ⇒ ~p) dan (~p ∨ q), sedangkan negasinya adalah (p ∧ ~q).";
      },
      {
        number = 29;
        section = #tiu;
        bab = ?"TIU Bab 2";
        title = "Silogisme Kategoris, Hukum Kuantor & Diagram Himpunan";
        cues = [
          { question = "Konversi kata \"Semua\" vs \"Sebagian\"?"; answer = "Semua = Setiap/Seluruh. Sebagian = Ada/Beberapa/Tidak semua." },
          { question = "Hukum Semua + Sebagian?"; answer = "Simpulan WAJIB diawali Sebagian/Ada/Beberapa." },
          { question = "Hukum Sebagian + Sebagian?"; answer = "Tidak dapat ditarik simpulan (kecuali irisan > 50%)." },
          { question = "Hukum Negatif + Negatif?"; answer = "Tidak dapat ditarik simpulan." },
        ];
        notes = [
          {
            heading = "1. EMPAT POLA FIGUR KATEGORIS (SUBJEK – PREDIKAT – TERM PENENGAH M)";
            blocks = [
              #paragraph("Coret Term Penengah (M) yang sama di kedua premis untuk menghubungkan Subjek (S) dan Predikat (P):"),
              #table({
                headers = ["Pola", "Premis Mayor & Minor", "Kesimpulan Sah", "Syarat Mutlak"];
                rows = [
                  ["Pola 1", "P1: Semua M adalah P | P2: S adalah M", "S adalah P", "P1 umum (Semua) & P2 positif."],
                  ["Pola 2", "P1: Semua P adalah M | P2: S bukan M", "S bukan P", "Salah satu premis negatif → simpulan negatif."],
                  ["Pola 3", "P1: Semua M adalah P | P2: Sebagian M adalah S", "Sebagian S adalah P", "P2 partikular → simpulan wajib partikular."],
                  ["Pola 4", "P1: Semua P adalah M | P2: Semua M adalah S", "Sebagian S adalah P", "Konversi dari universal ke partikular."],
                ];
              }),
            ];
          },
          {
            heading = "2. ATURAN BAKU KUANTOR & METODE VISUAL CEPAT";
            blocks = [
              #bullets([
                "Konversi Istilah: Setiap / Seluruh / Tiada yang tidak = Semua. Tidak semua / Ada / Beberapa / Sementara / Banyak = Sebagian. Tak satu pun / Bukan = Tidak ada.",
                "Hukum Kombinasi Kuantor: (1) Semua + Semua = Semua; (2) Semua + Sebagian = Sebagian (coret opsi \"Semua\"); (3) Sebagian + Sebagian = Tidak sah / tidak dapat disimpulkan; (4) Negatif + Negatif = Tidak sah.",
                "Metode Diagram Konsentris: Gambar lingkaran besar (Semua) dan lingkaran kecil di dalamnya (Sebagian). Jika individu X berada di luar lingkaran kecil namun di dalam lingkaran besar, maka X memiliki atribut besar tanpa atribut kecil.",
              ]),
            ];
          },
        ];
        summary = "Dalam silogisme kategoris, premis partikular (Sebagian) selalu menghasilkan kesimpulan partikular, dan premis negatif selalu menghasilkan kesimpulan negatif. Dua premis partikular atau dua premis negatif tidak dapat disimpulkan.";
      },
      {
        number = 30;
        section = #tiu;
        bab = ?"TIU Bab 2";
        title = "Penalaran Analitis: Urutan, Meja Bundar, Jadwal & Rute";
        cues = [
          { question = "Cara catat 2 atribut perbandingan?"; answer = "Buat 2 baris terpisah: simbol (>) dan (>>)." },
          { question = "Arah kiri & kanan meja bundar?"; answer = "Kiri = searah jarum jam; Kanan = berlawanan jarum jam." },
          { question = "Langkah pertama meja bundar?"; answer = "Kunci syarat absolut (misal: A berhadapan dengan B)." },
          { question = "Trik tercepat soal seleksi jadwal?"; answer = "Coret langsung opsi yang melanggar syarat larangan." },
        ];
        notes = [
          {
            heading = "1. TEKNIK SKEMA KERTAS BURAM PER MODEL PENALARAN ANALITIS";
            blocks = [
              #paragraph("Jangan membaca narasi berulang kali. Terjemahkan langsung seluruh syarat ke dalam skema visual di kertas buram:"),
              #table({
                headers = ["Model Soal", "Strategi Visualisasi & Eksekusi"];
                rows = [
                  ["Urutan Linear & Perbandingan", "Gunakan pertidaksamaan (> atau <) dalam satu garis lurus. Jika ada dua atribut (misal kecepatan & daya tahan), pisahkan menjadi dua baris berbeda (baris 1 pakai >, baris 2 pakai >>)."],
                  ["Posisi Duduk Meja Bundar", "Gambar lingkaran dengan garis silang saling berhadapan (untuk 6 atau 8 kursi). Mulai dari syarat yang mengunci posisi (\"A berhadapan dengan B\" atau \"C di antara D dan E\"). Ingat sudut pandang menghadap pusat meja: sebelah kiri = searah jarum jam, sebelah kanan = berlawanan jarum jam."],
                  ["Jadwal & Seleksi Syarat", "Buat slot kotak bernomor (1–6 atau Senin–Jumat). Masukkan syarat pasti lebih dulu, lalu gunakan eliminasi langsung pada opsi A–E berdasarkan syarat negatif (misal \"A tidak boleh berdampingan dengan B\")."],
                  ["Rute Perjalanan / Graf", "Gambar titik-titik kota (A, B, C, D) dan panah satu arah (→) atau dua arah (↔), lalu cacah jalur valid yang tidak melewati titik/jalan terlarang."],
                ];
              }),
            ];
          },
        ];
        summary = "Visualisasikan setiap syarat analitis ke skema linear, lingkaran berhadapan, atau slot kotak bernomor. Pada meja bundar, ingat orientasi menghadap pusat: kiri = searah jarum jam, kanan = berlawanan jarum jam.";
      },
      {
        number = 31;
        section = #tiu;
        bab = ?"TIU Bab 3";
        title = "Berhitung Cepat: Pecahan Istimewa & Identitas Aljabar";
        cues = [
          { question = "Nilai 1/8, 3/8, 5/8, 7/8?"; answer = "12,5% | 37,5% | 62,5% | 87,5%." },
          { question = "Nilai 1/6, 5/6, 1/12, 1/16?"; answer = "16,67% | 83,33% | 8,33% | 6,25%." },
          { question = "Identitas selisih kuadrat?"; answer = "a² − b² = (a + b)(a − b)." },
          { question = "Trik satuan pangkat besar aⁿ?"; answer = "Bagi pangkat n dengan 4; ambil sisa (sisa 0 → pangkat 4)." },
        ];
        notes = [
          {
            heading = "1. TABEL KONVERSI PECAHAN ISTIMEWA WAJIB HAFAL";
            blocks = [
              #table({
                headers = ["Pecahan", "Desimal", "Persen", "Pecahan", "Desimal", "Persen"];
                rows = [
                  ["1/3", "0,333...", "33,33% (33 1/3%)", "1/8", "0,125", "12,5%"],
                  ["2/3", "0,667...", "66,67% (66 2/3%)", "3/8", "0,375", "37,5%"],
                  ["1/6", "0,1667...", "16,67% (16 2/3%)", "5/8", "0,625", "62,5%"],
                  ["5/6", "0,8333...", "83,33%", "7/8", "0,875", "87,5%"],
                  ["1/9", "0,111...", "11,11%", "1/12", "0,0833...", "8,33%"],
                  ["1/11", "0,0909...", "9,09%", "1/16", "0,0625", "6,25%"],
                ];
              }),
            ];
          },
          {
            heading = "2. IDENTITAS ALJABAR, EKSPONEN & TRIK HITUNG CEPAT";
            blocks = [
              #bullets([
                "Identitas Aljabar: a² − b² = (a + b)(a − b) | (a ± b)² = a² ± 2ab + b² | (a ± b)³ = a³ ± 3a²b + 3ab² ± b³.",
                "Eksponen & Persen: aᵐ × aⁿ = aᵐ⁺ⁿ | a⁻ⁿ = 1/aⁿ | (a/b)⁻ⁿ = (b/a)ⁿ. Sifat komutatif persen: A% × B = B% × A (misal: 55,4% × 0,99 = 9,9% × 5,54).",
                "Akar Pangkat Tiga Cepat: Pisahkan 3 digit dari belakang; puluhan diambil dari kubik bawah digit depan (1³=1, 2³=8, 3³=27, 4³=64, 5³=125), satuan dari pasangan tetap (1,4,5,6,9,0) dan pasangan tukar (2↔8, 3↔7).",
              ]),
            ];
          },
        ];
        summary = "Konversi pecahan istimewa (per-3, per-6, per-8, per-9, per-11, per-12, per-16) dan identitas selisih kuadrat a² − b² = (a+b)(a−b) memangkas waktu hitung beruntun secara drastis.";
      },
      {
        number = 32;
        section = #tiu;
        bab = ?"TIU Bab 3";
        title = "Deret Angka (6 Pola Utama) & Barisan Aritmetika";
        cues = [
          { question = "Ciri deret 2 larik atau 3 larik?"; answer = "Angka naik-turun tajam atau ada angka kembar berurutan." },
          { question = "Kapan pakai pola bertingkat?"; answer = "Jika selisih tingkat 1 belum konstan (+6, +8, +10 → +2)." },
          { question = "Pola kuadrat/kubik modifikasi?"; answer = "n² ± c atau n³ ± c (misal 29, 66, 127 = n³ + 2)." },
          { question = "Rumus Uₙ & Sₙ Aritmetika?"; answer = "Uₙ = a + (n−1)b; Sₙ = (n/2)(a + Uₙ)." },
        ];
        notes = [
          {
            heading = "1. ENAM STRUKTUR POLA DERET ANGKA (IDENTIFIKASI < 20 DETIK)";
            blocks = [
              #table({
                headers = ["Jenis Pola", "Ciri Visual & Cara Penyelesaian"];
                rows = [
                  ["1. Satu Larik", "Operasi berurutan tetap (+k, −k, ×k, ÷k) atau kombinasi periodik (misal: ×3, ÷2, ×3, ÷2 atau +1, +1, ×2)."],
                  ["2. Bertingkat", "Selisih tingkat pertama berubah teratur (+6, +8, +10, +12); tarik selisih tingkat kedua hingga beda konstan (+2)."],
                  ["3. Dua / Tiga Larik", "Barisan melompati 1 atau 2 suku (ditandai angka naik-turun tajam atau angka kembar). Pisahkan suku ganjil dan genap."],
                  ["4. Fibonacci / Tribonacci", "Suku berikutnya merupakan jumlah 2 atau 3 suku sebelumnya: Uₙ = Uₙ₋₁ + Uₙ₋₂ (contoh: 3, 4, 7, 11, 18, 29)."],
                  ["5. Kuadrat / Kubik ± c", "Pola n² ± c atau n³ ± c (contoh: 29, 66, 127, 218 berasal dari 3³+2, 4³+2, 5³+2, 6³+2)."],
                  ["6. Aritmetika Suku Jauh", "Gunakan Uₙ = a + (n − 1)b dan jumlah n suku: Sₙ = (n/2) × [2a + (n − 1)b] atau (n/2) × (a + Uₙ)."],
                ];
              }),
            ];
          },
          {
            heading = "2. LANGKAH DIAGNOSTIK CEPAT";
            blocks = [
              #paragraph("Jika deret memanjang (≥ 7 suku) dan tidak monoton naik/turun, langsung uji pola 2 larik (lompat 1) atau 3 larik (lompat 2) sebelum menghitung selisih bertingkat."),
            ];
          },
        ];
        summary = "Deteksi deret dengan urutan: cek lonjakan ekstrem (2/3 larik) → cek penjumlahan beruntun (Fibonacci) → cek pangkat (n²/n³ ± c) → tarik selisih bertingkat hingga konstan.";
      },
      {
        number = 33;
        section = #tiu;
        bab = ?"TIU Bab 3";
        title = "Perbandingan Kuantitatif (X vs Y) & Jebakan Aljabar";
        cues = [
          { question = "Jebakan x² = 25 vs y = 4?"; answer = "x = +5 atau −5; karena +5 > 4 dan −5 < 4, hubungan tidak dapat ditentukan." },
          { question = "Beda (−2)⁶ vs −(2⁶)?"; answer = "(−2)⁶ = +64, sedangkan −(2⁶) = −64." },
          { question = "Mana lebih besar: 1/32−1/36 vs 1/34−1/38?"; answer = "Penyebut lebih kecil memiliki selisih lebih besar (1/32 − 1/36)." },
          { question = "Metode uji variabel real bebas?"; answer = "Uji 3 titik: angka negatif, nol (0), dan positif besar." },
        ];
        notes = [
          {
            heading = "1. LIMA JEBAKAN TERSEMBUNYI DALAM PERBANDINGAN X DAN Y";
            blocks = [
              #paragraph("Tujuan soal perbandingan kuantitatif adalah menentukan hubungan antara X dan Y (X > Y, X < Y, X = Y, persamaan linear aX = bY, atau hubungan tidak dapat ditentukan) tanpa menghitung habis jika struktur aljabarnya sudah jelas."),
              #bullets([
                "Akar Genap & Persamaan Kuadrat: Persamaan x² = 25 memiliki dua akar (x = +5 dan x = −5). Jika y = 4, hubungan X dan Y tidak dapat ditentukan karena satu akar lebih besar dan akar lainnya lebih kecil.",
                "Tanda Kurung Eksponen Negatif: Pada pangkat genap, (−2)⁶ = +64 (tanda minus ikut dipangkatkan), sedangkan −(2⁶) = −64. Pada pangkat ganjil, keduanya bernilai sama negatif.",
                "Perbandingan Pecahan Tanpa Membagi: Untuk pembilang sama, penyebut lebih kecil = nilai lebih besar (1/13 + 1/14 > 1/15 + 1/16). Untuk selisih dua pecahan dengan jarak penyebut sama (1/32 − 1/36 vs 1/34 − 1/38), pecahan dengan penyebut lebih kecil bernilai lebih besar.",
                "Opsi Persamaan Linear: Jika opsi berbentuk 2X = 3Y atau X − 3Y = −3,1, sederhanakan X dan Y dengan perkalian silang atau substitusi.",
                "Uji Tiga Titik Variabel Real: Jika variabel adalah bilangan real tanpa syarat (misal 5a² + 20 vs a² + 50), masukkan a = 0 (20 < 50) dan a = 10 (520 > 150). Karena tanda berbalik, hubungan tidak dapat ditentukan.",
              ]),
            ];
          },
        ];
        summary = "Jangan terkecoh akar kuadrat positif-negatif dan tanda kurung pangkat genap. Gunakan uji 3 titik (negatif, 0, positif) untuk variabel real bebas, serta bandingkan penyebut pecahan tanpa pembagian manual.";
      },
      {
        number = 34;
        section = #tiu;
        bab = ?"TIU Bab 3";
        title = "Soal Cerita: Perbandingan, Pekerja & Jarak-Kecepatan";
        cues = [
          { question = "Senilai vs Berbalik Nilai?"; answer = "Senilai: a₁/b₁ = a₂/b₂. Berbalik: a₁ × b₁ = a₂ × b₂." },
          { question = "Rumus tambahan pekerja terhenti?"; answer = "T = (P × Lᵢ) / S (S = sisa hari kerja)." },
          { question = "Waktu kerja bersama 2 orang?"; answer = "W₂ = (A × B) / (A + B)." },
          { question = "Rumus Susul vs Papasan?"; answer = "Susul: ΔS / (V₂ − V₁). Papasan: S_total / (V₁ + V₂)." },
        ];
        notes = [
          {
            heading = "1. KUMPULAN RUMUS CEPAT PERBANDINGAN & PEKERJAAN";
            blocks = [
              #table({
                headers = ["Topik Soal", "Rumus Praktis", "Keterangan Penggunaan"];
                rows = [
                  ["Perbandingan Senilai", "a₁ / b₁ = a₂ / b₂", "Variabel 1 naik → variabel 2 naik (jarak vs bensin, barang vs harga)."],
                  ["Berbalik Nilai", "a₁ × b₁ = a₂ × b₂", "Variabel 1 naik → variabel 2 turun (pekerja vs waktu, ternak vs pakan)."],
                  ["Tambahan Pekerja (Proyek Libur)", "T = (P × Lᵢ) / S", "T = tambahan pekerja; P = pekerja awal; Lᵢ = hari terhenti; S = sisa hari kerja (Total − berjalan − libur)."],
                  ["Tambahan Pekerja (Sebagian Sakit)", "T = (P_sakit × Lᵢ) / S", "P_sakit = pekerja absen selama Lᵢ hari; S = sisa hari kerja."],
                  ["Kerja Bersama", "W₂ = (A × B) / (A + B)\n1/W₃ = 1/A + 1/B + 1/C", "A, B, C = waktu masing-masing subjek menyelesaikan 1 pekerjaan mandiri."],
                ];
              }),
            ];
          },
          {
            heading = "2. JARAK, KECEPATAN & WAKTU (J–K–W)";
            blocks = [
              #bullets([
                "Susul-Menyusul (Titik Awal Sama): t_susul = ΔS / (V₂ − V₁), di mana ΔS = V₁ × selisih jam berangkat. Jarak titik susul dari awal = V₂ × t_susul.",
                "Berpapasan (Berangkat Sama): t_papasan = S_total / (V₁ + V₂).",
                "Berpapasan (Berangkat Beda Jam): t_papasan = (S_total − S₁) / (V₁ + V₂), dihitung sejak orang kedua berangkat (S₁ = jarak yang sudah ditempuh orang pertama).",
                "Kecepatan Rata-rata: V_rata = S_total / t_total (termasuk waktu istirahat/transit).",
              ]),
            ];
          },
        ];
        summary = "Hafalkan rumus tambahan pekerja T = (P × Lᵢ) / S dan kerja bersama (A×B)/(A+B). Pada J–K–W, susul-menyusul menggunakan selisih kecepatan (V₂ − V₁), sedangkan berpapasan menggunakan jumlah kecepatan (V₁ + V₂).";
      },
      {
        number = 35;
        section = #tiu;
        bab = ?"TIU Bab 3";
        title = "Aritmetika Sosial, Himpunan, Peluang, Geometri & Tabel";
        cues = [
          { question = "Rumus Harga Beli & Diskon Ganda?"; answer = "HB = [100/(100±%U/R)] × HJ; Diskon ganda dikali beruntun." },
          { question = "Rumus Diagram Venn 2 Himpunan?"; answer = "n(S) = n(A) + n(B) − n(A∩B) + n(T)." },
          { question = "4 Tripel Pythagoras wajib hafal?"; answer = "(3,4,5), (5,12,13), (7,24,25), (8,15,17)." },
          { question = "Rumus persentase kenaikan?"; answer = "[(Akhir − Awal) / Awal] × 100%." },
        ];
        notes = [
          {
            heading = "1. RUMUS ARITMETIKA SOSIAL, STATISTIKA, PELUANG & GEOMETRI";
            blocks = [
              #table({
                headers = ["Materi", "Rumus Praktis", "Catatan Penerapan"];
                rows = [
                  ["Harga Beli & Diskon", "HB = [100 / (100 ± %U/R)] × HJ\nH_akhir = (100−d₁)% × (100−d₂)% × H_awal", "Gunakan (+) jika untung, (−) jika rugi. Diskon bertingkat tidak boleh dijumlahkan langsung."],
                  ["Bunga Tunggal", "Bunga = (b / 12) × p% × M", "b = lama menabung (bulan), p% = bunga/tahun, M = modal."],
                  ["Rata-Rata Gabungan", "X̄_gab = (n₁·X̄₁ + n₂·X̄₂) / (n₁ + n₂)", "Untuk nilai susulan atau penggabungan dua kelompok."],
                  ["Himpunan & Peluang", "n(S) = n(A) + n(B) − n(A∩B) + n(T)\nP(A) = n(A) / n(S)", "Rute pergi-pulang tanpa kendaraan sama: kurangi 1 pilihan pada setiap segmen jalan pulang."],
                  ["Geometri", "L_belah ketupat = (d₁ × d₂) / 2\nV_tabung = πr²t", "Hafal tripel Pythagoras: (3,4,5), (5,12,13), (7,24,25), (8,15,17) beserta kelipatannya."],
                ];
              }),
            ];
          },
          {
            heading = "2. TAKTIK MEMBACA TABEL & GRAFIK DALAM SOAL CERITA";
            blocks = [
              #paragraph("(1) Baca pertanyaan lebih dulu agar hanya menghitung baris/kolom yang ditanya; (2) Gunakan filter bertahap pada seleksi kandidat (coret yang gugur syarat pertama sebelum cek syarat kedua); (3) Cek satuan skala (ribuan/jutaan) dan gunakan pembagi Nilai Awal untuk persen perubahan."),
            ];
          },
        ];
        summary = "Diskon ganda dihitung dengan perkalian beruntun (bukan penjumlahan), dan persentase perubahan selalu dibagi Nilai Awal. Pada soal tabel/grafik, terapkan eliminasi ambang batas bertahap agar tidak menghitung data yang tidak perlu.";
      },
      {
        number = 36;
        section = #tiu;
        bab = ?"TIU Bab 4";
        title = "Kemampuan Figural: Analogi, Ketidaksamaan & Serial 3×3";
        cues = [
          { question = "4 Transformasi Analogi Gambar?"; answer = "Inversi warna, jumlah sisi, skala ukuran, pencerminan." },
          { question = "Urutan cek Ketidaksamaan Gambar?"; answer = "1. Kuantitas elemen → 2. Rotasi vs Mirror → 3. Posisi relatif." },
          { question = "Cara membedakan Rotasi vs Mirror?"; answer = "Gambar hasil mirror tidak akan berimpit meski diputar 360°." },
          { question = "Kaidah Matriks 3×3 (9 Kotak)?"; answer = "Tiap baris & kolom memuat 3 variasi bentuk, isi, dan warna lengkap." },
        ];
        notes = [
          {
            heading = "1. PANDUAN ANALISIS VISUAL PER TIPE SOAL FIGURAL";
            blocks = [
              #table({
                headers = ["Tipe Figural", "Strategi Penyelesaian Cepat"];
                rows = [
                  ["1. Analogi Gambar (Gbr 1 : 2 = Gbr 3 : 4)", "Temukan 2–3 aturan perubahan dari Gambar 1 ke 2, terapkan identik ke Gambar 3: (a) inversi warna (hitam ↔ putih), (b) jumlah sisi/sudut (+1 atau +2 sisi), (c) skala ukuran (membesar 2× / menyusut 1/2×), (d) pencerminan (flip) horizontal/vertikal."],
                  ["2. Ketidaksamaan (1 Berbeda dari 5)", "Urutan cek: (1) Kuantitas elemen (hitung sisi, titik hitam/putih, garis potong — misal 4 genap vs 1 ganjil); (2) Rotasi vs Pencerminan (4 gambar identik diputar 45°/90°/180°, 1 gambar merupakan mirror image); (3) Posisi relatif (misal bintang selalu di kanan panah pada 4 gambar, tetapi di kiri pada 1 gambar)."],
                  ["3. Serial & Matriks 3×3", "Lacak satu elemen per waktu: amati pergeseran satu objek (searah jarum jam / berlawanan, sudut tetap 45°/90° atau bertingkat +45°, +90°, +135°). Pada Matriks 3×3, pastikan setiap baris dan kolom memiliki himpunan lengkap 3 variasi bentuk, isi, dan arsiran."],
                ];
              }),
            ];
          },
        ];
        summary = "Jangan mengamati gambar rumit sekaligus—lacak pergeseran satu elemen per waktu. Pada soal ketidaksamaan, pisahkan gambar hasil pencerminan (mirror) dari gambar hasil rotasi bidang datar.";
      },
    ];
  };
};
