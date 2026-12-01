// Cheatsheet data: TWK Lembar 14-25 (section = #twk).
// Each entry is a Types.Lembar:
//   { number; section; bab : ?Text; title; cues : [{ question; answer }];
//     notes : [{ heading; blocks : [#paragraph / #bullets / #table { headers; rows }] }];
//     summary }
// Copied faithfully from the PDF (Lembar 14-25).
import Types "../types/cheatsheet";

module {
  public func lembar() : [Types.Lembar] {
    [
      {
        number = 14;
        section = #twk;
        bab = ?"TWK Bab 4";
        title = "Sistem Tata Negara, Lembaga Negara & Otonomi Daerah";
        cues = [
          { question = "Pasal 1 ayat (2) & (3) UUD 1945?"; answer = "Kedaulatan di tangan rakyat; Indonesia negara hukum (rechtsstaat)." },
          { question = "Lembaga yang dihapus & baru?"; answer = "DPA dihapus. Muncul DPD, MK, dan KY." },
          { question = "3 Asas Otonomi Daerah?"; answer = "Desentralisasi, Dekonsentrasi, Tugas Pembantuan." },
          { question = "6 Urusan Absolut Pusat?"; answer = "Polugri, Pertahanan, Keamanan, Yustisi, Moneter/Fiskal, Agama." },
        ];
        notes = [
          {
            heading = "1. PEMBAGIAN KEKUASAAN & SISTEM PRESIDENSIAL";
            blocks = [
              #paragraph("Setelah amandemen, MPR bukan lagi lembaga tertinggi negara melainkan setara. Legislatif: MPR, DPR (legislasi, anggaran, pengawasan), DPD (4 wakil tiap provinsi). Eksekutif: Presiden & Wapres (kepala negara sekaligus kepala pemerintahan). Yudikatif: MA (kasasi & uji peraturan di bawah UU), MK (uji UU terhadap UUD, sengketa lembaga, bubarkan parpol, sengketa pemilu, putus impeachment), KY (usul hakim agung & jaga kehormatan hakim). Eksaminatif: BPK."),
              #paragraph("Sistem Pemerintahan RI: Presidensial (kecuali 14 Nov 1945 – 1959 yang menerapkan sistem parlementer melalui Maklumat Pemerintah 14 Nov 1945 dan UUDS 1950)."),
            ];
          },
          {
            heading = "2. OTONOMI DAERAH (PASAL 18, 18A, 18B & UU NO. 23/2014)";
            blocks = [
              #table({
                headers = ["Asas Pemda", "Pengertian & Contoh"];
                rows = [
                  ["Desentralisasi", "Penyerahan urusan pemerintahan oleh pusat kepada daerah otonom (misal: pemkab kelola SD & puskesmas)."],
                  ["Dekonsentrasi", "Pelimpahan sebagian urusan pusat kepada gubernur sebagai wakil pemerintah pusat atau instansi vertikal."],
                  ["Tugas Pembantuan", "Penugasan dari pemerintah pusat ke daerah/desa (medebewind) untuk melaksanakan urusan tertentu."],
                ];
              }),
              #paragraph("6 Urusan Absolut Pusat: Politik luar negeri, pertahanan, keamanan, yustisi, moneter & fiskal nasional, serta agama. Transfer keuangan daerah meliputi DAU (pemerataan), DAK (prioritas khusus), dan DBH (bagi hasil pajak/SDA)."),
            ];
          },
        ];
        summary = "Indonesia menganut sistem presidensial dan negara hukum (Pasal 1 ayat 3). Dalam otonomi daerah, bedakan desentralisasi (penyerahan ke daerah otonom) dan dekonsentrasi (pelimpahan ke gubernur sebagai wakil pusat), serta ingat 6 urusan absolut pusat.";
      },
      {
        number = 15;
        section = #twk;
        bab = ?"TWK Bab 4";
        title = "Kewarganegaraan, Politik Luar Negeri & Budaya Politik";
        cues = [
          { question = "Asas kewarganegaraan utama RI?"; answer = "Ius sanguinis (keturunan) & ius soli terbatas." },
          { question = "Batas kewarganegaraan ganda anak?"; answer = "Usia 18 tahun / kawin; pilih maksimal 3 tahun kemudian." },
          { question = "Perumus politik bebas aktif?"; answer = "Moh. Hatta (\"Mendayung di Antara Dua Karang\", 1948)." },
          { question = "3 Tipe Budaya Politik Almond?"; answer = "Parokial, Kaula (subjek), Partisipan." },
        ];
        notes = [
          {
            heading = "1. KEWARGANEGARAAN (PASAL 26 & UU NO. 12 TAHUN 2006)";
            blocks = [
              #paragraph("Asas Utama: Ius sanguinis (berdasarkan keturunan), ius soli terbatas (tempat lahir bagi anak tertentu), kewarganegaraan tunggal, dan kewarganegaraan ganda terbatas (wajib memilih salah satu maksimal 3 tahun setelah usia 18 tahun atau sudah kawin)."),
              #paragraph("Istilah Penting: Apatride (tanpa kewarganegaraan), Bipatride (kewarganegaraan ganda), Hak Opsi (memilih kewarganegaraan/stelsel aktif), Hak Repudiasi (menolak kewarganegaraan/stelsel pasif). Syarat tinggal naturalisasi: 5 tahun berturut-turut atau 10 tahun tidak berturut-turut."),
            ];
          },
          {
            heading = "2. POLITIK LUAR NEGERI BEBAS AKTIF & BUDAYA POLITIK";
            blocks = [
              #paragraph("Dicetuskan Mohammad Hatta pada 2 September 1948 (\"Mendayung di Antara Dua Karang\"). Peran aktif RI: Anggota PBB ke-60 (28 Sep 1950), tuan rumah KAA Bandung (18–24 Apr 1955), pemrakarsa GNB (1961), dan pendiri ASEAN (8 Ags 1967, wakil RI: Adam Malik)."),
              #table({
                headers = ["Istilah / Tipe", "Pengertian"];
                rows = [
                  ["Istilah Diplomatik", "Letter of Credence (surat kepercayaan duta), Letter of Recall (penarikan duta), Persona non grata (diplomat ditolak negara penerima)."],
                  ["Budaya Parokial", "Partisipasi politik sangat rendah; peran politik menyatu dengan adat/agama."],
                  ["Budaya Kaula (Subjek)", "Sadar akan sistem politik dan otoritas pemerintah, namun bersikap pasif."],
                  ["Budaya Partisipan", "Kesadaran politik tinggi; masyarakat aktif berpendapat, mengawasi, dan terlibat pemilu."],
                ];
              }),
            ];
          },
        ];
        summary = "UU No. 12/2006 menganut asas ius sanguinis dan kewarganegaraan tunggal. Politik luar negeri bebas aktif digagas Hatta (1948), sedangkan masyarakat demokratis membutuhkan budaya politik partisipan.";
      },
      {
        number = 16;
        section = #twk;
        bab = ?"TWK Bab 5";
        title = "UUD 1945: Konstitusi, Sejarah Berlaku & Hierarki Peraturan";
        cues = [
          { question = "Konstitusi tidak tertulis disebut?"; answer = "Konvensi (contoh: pidato kenegaraan 16 Agustus)." },
          { question = "Isi Dekrit Presiden 5 Juli 1959?"; answer = "Bubarkan Konstituante, kembali UUD 1945, bentuk MPRS/DPAS." },
          { question = "Urutan peraturan UU No. 12/2011?"; answer = "UUD 1945 → TAP MPR → UU/Perppu → PP → Perpres → Perda Prov → Perda Kab/Kota." },
          { question = "3 Asas Hierarki Hukum?"; answer = "Lex superior, Lex specialis, Lex posterior." },
        ];
        notes = [
          {
            heading = "1. KONSTITUSI YANG PERNAH BERLAKU DI INDONESIA";
            blocks = [
              #table({
                headers = ["Konstitusi", "Kurun Waktu", "Bentuk Negara & Sistem"];
                rows = [
                  ["UUD 1945 (Proklamasi)", "18 Ags 1945 – 27 Des 1949", "Kesatuan; Presidensial (berubah parlementer 14 Nov 1945)."],
                  ["Konstitusi RIS 1949", "27 Des 1949 – 17 Ags 1950", "Serikat (Federal, 6 bab 197 pasal); Parlementer."],
                  ["UUDS 1950", "17 Ags 1950 – 5 Jul 1959", "Kesatuan; Parlementer (Demokrasi Liberal)."],
                  ["UUD 1945 (Dekrit)", "5 Jul 1959 – 1999", "Kesatuan; Presidensial (Orde Lama & Orde Baru)."],
                  ["UUD 1945 (Amandemen)", "1999–2002 s.d. sekarang", "Kesatuan; Presidensial (4 tahap amandemen)."],
                ];
              }),
            ];
          },
          {
            heading = "2. HIERARKI PERATURAN PERUNDANG-UNDANGAN (UU NO. 12/2011 PASAL 7)";
            blocks = [
              #paragraph("Urutan Resmi: (1) UUD NRI Tahun 1945 → (2) Ketetapan MPR (TAP MPR) → (3) UU / Perppu → (4) Peraturan Pemerintah (PP) → (5) Peraturan Presiden (Perpres) → (6) Perda Provinsi → (7) Perda Kabupaten/Kota. (Catatan: UU No. 10/2004 sempat menghapus TAP MPR sebelum dimasukkan kembali oleh UU No. 12/2011)."),
              #paragraph("Tiga Asas Preferensi Hukum: Lex superior derogat legi inferiori (aturan lebih tinggi mengesampingkan yang rendah); Lex specialis derogat legi generali (aturan khusus mengesampingkan yang umum); Lex posterior derogat legi priori (aturan baru mengesampingkan yang lama)."),
            ];
          },
        ];
        summary = "Indonesia mengalami 5 periode konstitusi; Dekrit 5 Juli 1959 mengembalikan UUD 1945. Hierarki peraturan tertinggi setelah UUD 1945 menurut UU No. 12/2011 adalah TAP MPR, diikuti UU/Perppu, PP, Perpres, dan Perda.";
      },
      {
        number = 17;
        section = #twk;
        bab = ?"TWK Bab 5";
        title = "Pembukaan UUD 1945, Sistematika & Empat Tahap Amandemen";
        cues = [
          { question = "Isi Alinea I–IV Pembukaan UUD?"; answer = "I: Hak merdeka; II: Cita-cita; III: Rahmat Allah; IV: Tujuan & Pancasila." },
          { question = "Bab & Pasal UUD sebelum vs sesudah?"; answer = "Sebelum: 16 bab, 37 pasal. Sesudah: 21 bab, 73 pasal, 170 ayat." },
          { question = "5 Kesepakatan Dasar Amandemen?"; answer = "Pembukaan tetap, NKRI tetap, presidensial tetap, penjelasan masuk pasal, addendum." },
          { question = "Tanggal Amandemen I–IV?"; answer = "19 Okt 1999; 18 Ags 2000; 9 Nov 2001; 10 Ags 2002." },
        ];
        notes = [
          {
            heading = "1. MAKNA ALINEA & POKOK PIKIRAN PEMBUKAAN UUD 1945";
            blocks = [
              #paragraph("Alinea I: Dalil objektif (kemerdekaan hak segala bangsa, penjajahan dihapuskan). Alinea II: Kemerdekaan hasil perjuangan & cita-cita negara (merdeka, bersatu, berdaulat, adil, makmur). Alinea III: Dalil subjektif / pengakuan religius (atas berkat rahmat Allah YME). Alinea IV: 4 tujuan negara, kedaulatan rakyat, dan rumusan Pancasila."),
              #paragraph("4 Pokok Pikiran Pembukaan: (1) Negara persatuan (Sila 3), (2) Keadilan sosial (Sila 5), (3) Kedaulatan rakyat (Sila 4), (4) Ketuhanan YME menurut kemanusiaan yang adil dan beradab (Sila 1 & 2)."),
            ];
          },
          {
            heading = "2. SISTEMATIKA & EMPAT TAHAP AMANDEMEN UUD 1945";
            blocks = [
              #paragraph("Perubahan dilakukan secara addendum (naskah asli tetap, perubahan dilampirkan). Sebelum amandemen: 16 bab, 37 pasal, 49 ayat, 4 pasal aturan peralihan, 2 ayat aturan tambahan, dan penjelasan. Sesudah amandemen: 21 bab, 73 pasal, 170 ayat, 3 pasal aturan peralihan, 2 pasal aturan tambahan, penjelasan dihapus."),
              #table({
                headers = ["Tahap & Tanggal", "Perubahan Kunci"];
                rows = [
                  ["Amandemen I (19 Okt 1999)", "Membatasi kekuasaan presiden; masa jabatan presiden maksimal 2 periode; perkuat DPR."],
                  ["Amandemen II (18 Ags 2000)", "Otonomi daerah (Pasal 18), wilayah negara (25A), HAM Bab XA (28A–28J), atribut negara (36A–C)."],
                  ["Amandemen III (9 Nov 2001)", "Negara hukum (1 ayat 3), pilpres langsung, impeachment, pembentukan DPD, MK, KY."],
                  ["Amandemen IV (10 Ags 2002)", "Susunan MPR (DPR+DPD), DPA dihapus, anggaran pendidikan min. 20%, Pasal 33, 34, 37."],
                ];
              }),
            ];
          },
        ];
        summary = "Pembukaan UUD 1945 (4 alinea & 4 pokok pikiran) tidak diubah dalam amandemen. Empat amandemen (1999–2002) mengubah UUD dari 16 bab/37 pasal menjadi 21 bab/73 pasal secara addendum.";
      },
      {
        number = 18;
        section = #twk;
        bab = ?"TWK Bab 5";
        title = "Kekuasaan Presiden, Hak Prerogatif & Pasal Wajib Hafal";
        cues = [
          { question = "Grasi/Rehabilitasi vs Amnesti/Abolisi?"; answer = "Grasi & Rehabilitasi: pertimbangan MA. Amnesti & Abolisi: pertimbangan DPR." },
          { question = "Jika Presiden & Wapres mangkat?"; answer = "Plt: Menlu, Mendagri, Menhan bersama-sama (maks. 30 hari sidang MPR)." },
          { question = "Kuorum ubah UUD (Pasal 37)?"; answer = "Usul 1/3; sidang hadir 2/3; putusan 50% + 1 seluruh anggota MPR." },
          { question = "Komposisi 9 Hakim MK?"; answer = "3 dari MA, 3 dari DPR, 3 dari Presiden." },
        ];
        notes = [
          {
            heading = "1. KEWENANGAN PRESIDEN & KETERLIBATAN LEMBAGA LAIN";
            blocks = [
              #table({
                headers = ["Pasal", "Kewenangan Presiden", "Keterlibatan Lembaga"];
                rows = [
                  ["Pasal 11", "Menyatakan perang, membuat perdamaian & perjanjian internasional.", "Dengan persetujuan DPR."],
                  ["Pasal 13", "Mengangkat duta dan konsul; menerima duta negara lain.", "Memperhatikan pertimbangan DPR."],
                  ["Pasal 14 (1)", "Memberi grasi (pengampunan pidana) & rehabilitasi (pulihkan nama baik).", "Memperhatikan pertimbangan MA."],
                  ["Pasal 14 (2)", "Memberi amnesti (hapus akibat pidana massal) & abolisi (hentikan penuntutan).", "Memperhatikan pertimbangan DPR."],
                  ["Pasal 7C & 8", "Presiden tidak dapat membekukan/membubarkan DPR (7C). Jika Presiden & Wapres berhalangan tetap bersamaan, tugas dijalankan Menlu, Mendagri, dan Menhan (Pasal 8 ayat 3).", ""],
                ];
              }),
            ];
          },
          {
            heading = "2. PASAL KUNCI LAIN & ASAS HUKUM POPULER";
            blocks = [
              #paragraph("Pasal Penting: Pasal 6A (pilpres langsung), Pasal 7 (jabatan 5 tahun, maks 2 periode), Pasal 20 (RUU disetujui bersama tidak disahkan 30 hari otomatis sah), Pasal 22E (pemilu luber jurdil), Pasal 23 (jika RAPBN ditolak, pakai APBN tahun lalu), Pasal 31 ayat 4 (anggaran pendidikan min. 20%), Pasal 33 (ekonomi kekeluargaan), Pasal 34 (fakir miskin & anak terlantar dipelihara negara)."),
              #paragraph("Asas Hukum: Fiksi hukum (semua dianggap tahu UU setelah diundangkan), Nonretroaktif (tidak berlaku surut), Ne bis in idem (tidak dituntut dua kali atas perkara yang sudah inkrah), In dubio pro reo (jika hakim ragu, pilih yang menguntungkan terdakwa), Unus testis nullus testis (satu saksi bukan saksi)."),
            ];
          },
        ];
        summary = "Bedakan pertimbangan Pasal 14: Grasi & Rehabilitasi meminta pertimbangan MA, sedangkan Amnesti & Abolisi meminta pertimbangan DPR. Jika Presiden & Wapres berhalangan bersamaan, pelaksana tugasnya adalah Menlu, Mendagri, dan Menhan.";
      },
      {
        number = 19;
        section = #twk;
        bab = ?"TWK Bab 6";
        title = "Hak Asasi Manusia (HAM): Sejarah Dunia & Generasi HAM";
        cues = [
          { question = "Dasar hukum utama HAM RI?"; answer = "Bab XA UUD 1945 & UU No. 39 Tahun 1999." },
          { question = "Dokumen HAM tertua & Inggris?"; answer = "Piagam Madinah (622 M); Magna Charta (1215)." },
          { question = "Kapan DUHAM PBB diadopsi?"; answer = "10 Desember 1948 (Hari HAM Sedunia)." },
          { question = "4 Generasi Pemikiran HAM?"; answer = "Gen 1: Sipol; Gen 2: Ekosob; Gen 3: Pembangunan; Gen 4: Deklarasi Asia." },
        ];
        notes = [
          {
            heading = "1. HAKIKAT HAM & TONGGAK SEJARAH INTERNASIONAL";
            blocks = [
              #paragraph("Menurut UU No. 39 Tahun 1999, HAM adalah seperangkat hak yang melekat pada hakikat keberadaan manusia sebagai makhluk Tuhan YME yang bersifat kodrati, universal, langgeng, dan tidak dapat dicabut."),
              #table({
                headers = ["Dokumen / Tonggak", "Tahun", "Substansi Utama"];
                rows = [
                  ["Piagam Madinah", "622 M", "Konstitusi tertulis Nabi Muhammad SAW; menyatukan suku di Yatsrib menjadi satu ummah & menjamin kebebasan beragama."],
                  ["Magna Charta", "1215", "Membatasi kekuasaan absolut Raja Inggris; raja yang melanggar hukum harus diadili."],
                  ["Declaration of Independence", "1776", "Amerika Serikat: manusia dilahirkan merdeka dengan hak yang tidak dapat dicabut."],
                  ["Deklarasi Prancis", "1789", "Menjamin kebebasan, persamaan, dan perlindungan dari penangkapan sewenang-wenang."],
                  ["The Four Freedoms", "1941", "Roosevelt: bebas berbicara, beragama, dari kekurangan, dan dari ketakutan."],
                  ["DUHAM PBB", "10 Des 1948", "Deklarasi Universal HAM PBB (diperingati sebagai Hari HAM Sedunia)."],
                  ["Kovenan Internasional", "1966", "Kovenan Hak Sipol (ratifikasi UU 12/2005) & Kovenan Hak Ekosob (ratifikasi UU 11/2005)."],
                ];
              }),
            ];
          },
          {
            heading = "2. EMPAT GENERASI HAM & SEJARAH HAM DI INDONESIA";
            blocks = [
              #paragraph("Generasi HAM: Gen 1 (hak sipil dan politik), Gen 2 (hak ekonomi, sosial, budaya), Gen 3 (hak atas pembangunan: justice delayed, justice denied), Gen 4 (Deklarasi Asia 1983 menekankan kewajiban struktural & keadilan). Di Indonesia, Komnas HAM dibentuk lewat Keppres No. 50/1993, diperkuat TAP MPR No. XVII/MPR/1998, UU No. 39/1999, dan Amandemen II UUD 1945 (2000)."),
            ];
          },
        ];
        summary = "HAM bersifat kodrati dan universal. Tonggak global dimulai dari Piagam Madinah (622 M), Magna Charta (1215), hingga DUHAM PBB (10 Desember 1948), lalu diadopsi penuh di Indonesia melalui UU No. 39/1999 dan Bab XA UUD 1945.";
      },
      {
        number = 20;
        section = #twk;
        bab = ?"TWK Bab 6";
        title = "Pasal 28A–28J UUD 1945, Pengadilan HAM & Komnas HAM";
        cues = [
          { question = "Apa isi Pasal 28I ayat (1)?"; answer = "Non-derogable rights (hak yang tidak dapat dikurangi dalam keadaan apa pun)." },
          { question = "Apa isi Pasal 28J UUD 1945?"; answer = "Kewajiban menghormati HAM orang lain & pembatasan dengan UU." },
          { question = "Wewenang Pengadilan HAM?"; answer = "Pelanggaran HAM berat: Genosida & Kejahatan terhadap Kemanusiaan." },
          { question = "4 Fungsi Komnas HAM?"; answer = "Pengkajian/penelitian, penyuluhan, pemantauan, mediasi." },
        ];
        notes = [
          {
            heading = "1. RINCIAN JAMINAN HAM DALAM BAB XA (PASAL 28A–28J)";
            blocks = [
              #paragraph("28A: Hak hidup. 28B: Membentuk keluarga & perlindungan anak. 28C: Mengembangkan diri, pendidikan, iptek. 28D: Kepastian hukum yang adil & kesamaan dalam pemerintahan. 28E: Kebebasan beragama, berpendapat, berserikat. 28F: Berkomunikasi & memperoleh informasi. 28G: Perlindungan diri pribadi, kehormatan, bebas penyiksaan, suaka politik. 28H: Hidup sejahtera, lingkungan sehat, pelayanan kesehatan, kemudahan bagi disabilitas."),
              #paragraph("28I ayat (1) — Non-derogable rights: Hak hidup, bebas penyiksaan, kemerdekaan pikiran & hati nurani, beragama, tidak diperbudak, diakui di hadapan hukum, dan tidak dituntut dengan hukum berlaku surut."),
              #paragraph("28J: Setiap orang wajib menghormati HAM orang lain dan tunduk pada pembatasan undang-undang."),
            ];
          },
          {
            heading = "2. PENGADILAN HAM (UU NO. 26/2000) & KELEMBAGAAN";
            blocks = [
              #table({
                headers = ["Aspek", "Ketentuan Hukum"];
                rows = [
                  ["Pelanggaran HAM Berat", "Hanya dua: (1) Genosida (memusnahkan kelompok bangsa/ras/etnis/agama) dan (2) Kejahatan terhadap Kemanusiaan (serangan meluas/sistematis terhadap warga sipil)."],
                  ["Proses Hukum", "Penyelidik: Komnas HAM; Penyidik & Penuntut: Jaksa Agung; Pengadilan HAM ad hoc dibentuk atas usul DPR lewat Keppres untuk kasus sebelum UU 26/2000."],
                  ["Lembaga Pendukung", "Komnas HAM (4 fungsi: kajian, penyuluhan, pemantauan, mediasi), Komnas Perempuan, KPAI, LPSK (perlindungan saksi/korban), Ombudsman RI (pengawas pelayanan publik)."],
                ];
              }),
            ];
          },
        ];
        summary = "Pasal 28I ayat (1) memuat 7 hak non-derogable yang mutlak dilindungi, diimbangi kewajiban menghormati hak orang lain pada Pasal 28J. Pengadilan HAM (UU 26/2000) hanya mengadili genosida dan kejahatan kemanusiaan.";
      },
      {
        number = 21;
        section = #twk;
        bab = ?"TWK Bab 7";
        title = "Nasionalisme, Patriotisme & Atribut Negara (UU 24/2009)";
        cues = [
          { question = "Definisi bangsa Ernest Renan vs Otto Bauer?"; answer = "Renan: kehendak hidup bersama. Bauer: persamaan nasib." },
          { question = "Nasionalisme vs Patriotisme vs Bela Negara?"; answer = "Identitas = Nasionalisme; Profesi = Bela Negara; Korban ekstra = Patriotisme." },
          { question = "Rasio ukuran Bendera Merah Putih?"; answer = "Lebar 2/3 dari panjang (Pasal 35 UUD 1945)." },
          { question = "Jumlah bulu Garuda Pancasila?"; answer = "Sayap 17, ekor 8, pangkal ekor 19, leher 45." },
        ];
        notes = [
          {
            heading = "1. PEMBEDA KONSEP: NASIONALISME, PATRIOTISME, BELA NEGARA, CHAUVINISME";
            blocks = [
              #paragraph("Menurut Ernest Renan, bangsa lahir dari kehendak hidup bersama (le désir d'être ensemble); menurut Otto Bauer, karena persamaan nasib; menurut Soekarno, nasionalisme Indonesia hidup dalam taman sari internasionalisme (bukan chauvinis)."),
              #table({
                headers = ["Konsep", "Ciri Pembeda & Contoh Soal"];
                rows = [
                  ["Nasionalisme", "Menunjukkan identitas resmi bangsa (mengibarkan Merah Putih di podium, khidmat menyanyikan Indonesia Raya, memakai bahasa Indonesia)."],
                  ["Cinta Tanah Air", "Kebanggaan pada tanah air di luar atribut resmi (membeli produk UMKM lokal, mempromosikan wisata)."],
                  ["Bela Negara", "Kontribusi sesuai profesi/kewajiban (membayar pajak, guru mengajar sungguh-sungguh, TNI jaga batas)."],
                  ["Patriotisme", "Rela berkorban melampaui kewajiban (atlet menyumbangkan seluruh hadiah untuk korban bencana)."],
                  ["Chauvinisme", "Cinta tanah air berlebihan hingga merendahkan bangsa lain (bertentangan dengan Pancasila)."],
                ];
              }),
            ];
          },
          {
            heading = "2. ATRIBUT NEGARA (BAB XV UUD 1945 & UU NO. 24 TAHUN 2009)";
            blocks = [
              #paragraph("Bendera Sang Merah Putih (Pasal 35): Empat persegi panjang, lebar 2/3 dari panjang; dijahit Fatmawati. Dilarang dipakai untuk iklan komersial atau dikibarkan dalam kondisi robek/luntur."),
              #paragraph("Lambang Garuda Pancasila (Pasal 36A): Menoleh lurus ke kanan; bulu sayap 17, ekor 8, pangkal ekor 19, leher 45 (17-8-1945); garis hitam melintang melambangkan khatulistiwa."),
              #paragraph("Lagu Kebangsaan Indonesia Raya (Pasal 36B): Ciptaan W.R. Supratman (3 stanza), pertama kali diperdengarkan pada Kongres Pemuda II, 28 Oktober 1928."),
            ];
          },
        ];
        summary = "Bedakan secara presisi: identitas bangsa = nasionalisme; pengabdian profesi = bela negara; pengorbanan ekstra = patriotisme. Atribut negara diatur dalam Pasal 35–36C UUD 1945 dan UU No. 24 Tahun 2009.";
      },
      {
        number = 22;
        section = #twk;
        bab = ?"TWK Bab 8";
        title = "Integritas, 9 Nilai Antikorupsi KPK & ASN BerAKHLAK";
        cues = [
          { question = "Akronim 9 Nilai Antikorupsi KPK?"; answer = "JuPe ManDi TaKe SeBeDil (Inti, Sikap, Etos)." },
          { question = "Nilai Dasar ASN (UU 20/2023)?"; answer = "BerAKHLAK (\"Bangga Melayani Bangsa\")." },
          { question = "Teori GONE penyebab korupsi?"; answer = "Greed, Opportunity, Need, Exposure (Jack Bologna)." },
          { question = "Batas waktu lapor gratifikasi?"; answer = "Maksimal 30 hari kerja sejak diterima (Pasal 12C)." },
        ];
        notes = [
          {
            heading = "1. SEMBILAN NILAI INTEGRITAS KPK & CORE VALUES ASN BERAKHLAK";
            blocks = [
              #paragraph("Integritas (Latin: integer = utuh) adalah keselarasan pikiran, perkataan, dan perbuatan. KPK merumuskan 9 nilai antikorupsi (JuPe ManDi TaKe SeBeDil): Nilai Inti (Jujur, Disiplin, Tanggung jawab), Nilai Sikap (Adil, Berani, Peduli), dan Nilai Etos Kerja (Kerja keras, Sederhana, Mandiri)."),
              #paragraph("BerAKHLAK (UU No. 20 Tahun 2023 tentang ASN): Berorientasi pelayanan, Akuntabel, Kompeten, Harmonis, Loyal, Adaptif, Kolaboratif."),
            ];
          },
          {
            heading = "2. TINDAK PIDANA KORUPSI, GRATIFIKASI & KONFLIK KEPENTINGAN";
            blocks = [
              #table({
                headers = ["Topik", "Ketentuan Hukum (UU 31/1999 jo. UU 20/2001)"];
                rows = [
                  ["7 Kelompok Tipikor", "(1) Kerugian keuangan negara, (2) Suap-menyuap, (3) Penggelapan dalam jabatan, (4) Pemerasan, (5) Perbuatan curang, (6) Benturan kepentingan pengadaan, (7) Gratifikasi."],
                  ["Penyebab Korupsi", "Teori GONE (Jack Bologna): Greed (serakah), Opportunity (kesempatan), Need (kebutuhan), Exposure (hukuman ringan). Fraud Triangle (Cressey): tekanan, kesempatan, rasionalisasi."],
                  ["Gratifikasi & Konflik", "Gratifikasi berhubungan dengan jabatan dianggap suap (Pasal 12B), kecuali dilaporkan ke KPK / UPG maksimal 30 hari kerja (Pasal 12C). Jika ada konflik kepentingan (menilai keluarga), wajib mengungkapkannya dan mengundurkan diri dari proses keputusan."],
                ];
              }),
            ];
          },
        ];
        summary = "Integritas ASN bertumpu pada 9 nilai KPK (JuPe ManDi TaKe SeBeDil) dan nilai dasar BerAKHLAK. Setiap gratifikasi terkait jabatan wajib ditolak atau dilaporkan ke KPK/UPG maksimal 30 hari kerja, berapa pun nilainya.";
      },
      {
        number = 23;
        section = #twk;
        bab = ?"TWK Bab 9";
        title = "Bela Negara: Dasar Hukum, 5 Nilai & Sishankamrata";
        cues = [
          { question = "Pasal UUD tentang Bela Negara?"; answer = "Pasal 27 ayat (3) & Pasal 30 ayat (1)–(2)." },
          { question = "UU terbaru tentang Bela Negara?"; answer = "UU No. 23 Tahun 2019 (PSDN untuk Pertahanan Negara)." },
          { question = "5 Nilai Dasar Bela Negara?"; answer = "Cinta tanah air, sadar berbangsa, setia Pancasila, rela berkorban, kemampuan awal." },
          { question = "Komponen Utama vs Cadangan?"; answer = "Utama: TNI. Cadangan: warga sukarela & SDA/SDAB terlatih." },
        ];
        notes = [
          {
            heading = "1. DASAR HUKUM & LIMA NILAI DASAR BELA NEGARA";
            blocks = [
              #paragraph("Bela negara adalah hak sekaligus kewajiban setiap warga negara (Pasal 27 ayat 3 dan Pasal 30 ayat 1 UUD 1945; UU No. 23 Tahun 2019). Hari Bela Negara diperingati setiap 19 Desember (Keppres No. 28/2006) mengenang berdirinya PDRI 1948."),
              #paragraph("Lima Nilai Dasar Bela Negara (UU No. 23/2019): (1) Cinta tanah air, (2) Sadar berbangsa dan bernegara, (3) Setia pada Pancasila sebagai ideologi negara, (4) Rela berkorban untuk bangsa dan negara, dan (5) Kemampuan awal bela negara (kesehatan jasmani/rohani, disiplin, tangguh)."),
              #paragraph("4 Bentuk Keikutsertaan: Pendidikan kewarganegaraan, pelatihan dasar kemiliteran (komponen cadangan), pengabdian sebagai prajurit TNI, dan pengabdian sesuai profesi (bela negara nonfisik)."),
            ];
          },
          {
            heading = "2. KOMPONEN PERTAHANAN & JENIS ANCAMAN (SISHANKAMRATA)";
            blocks = [
              #table({
                headers = ["Komponen / Ancaman", "Unsur & Peran"];
                rows = [
                  ["Komponen Utama", "TNI (AD, AL, AU) sebagai alat negara di bidang pertahanan; Polri di bidang keamanan & ketertiban."],
                  ["Komponen Cadangan", "Warga negara (bersifat sukarela), SDA, SDM, dan sarpras yang disiapkan memperkuat komponen utama."],
                  ["Komponen Pendukung", "Sumber daya nasional yang meningkatkan kekuatan komponen utama dan cadangan."],
                  ["Jenis Ancaman", "Militer (agresi, spionase, sabotase — dihadapi TNI); Nonmiliter (radikalisme, serangan siber, hoaks, narkoba — dihadapi K/L terkait); Hibrida (gabungan militer dan nonmiliter)."],
                ];
              }),
            ];
          },
        ];
        summary = "Bela negara (Pasal 27 ayat 3 & UU 23/2019) mencakup 5 nilai dasar dan diwujudkan sesuai profesi (nonfisik) maupun militer (fisik). Sishankamrata menempatkan TNI sebagai komponen utama, didukung komponen cadangan (sukarela) dan pendukung.";
      },
      {
        number = 24;
        section = #twk;
        bab = ?"TWK Bab 10";
        title = "Bahasa Indonesia: Kedudukan, Sejarah Ejaan & Kaidah EYD V";
        cues = [
          { question = "Bahasa Nasional vs Bahasa Negara?"; answer = "Nasional: 28 Okt 1928. Negara: 18 Ags 1945 (Pasal 36)." },
          { question = "Urutan Sejarah Ejaan Indonesia?"; answer = "Van Ophuijsen (1901) → Soewandi (1947) → EYD (1972) → EBI (2015) → EYD V (2022)." },
          { question = "Kapan nama geografi huruf kapital?"; answer = "Jika diikuti nama diri (Sungai Musi), bukan jenis (kacang bogor)." },
          { question = "Penulisan di- vs di?"; answer = "Awalan dirangkai (ditulis); kata depan dipisah (di kantor)." },
        ];
        notes = [
          {
            heading = "1. KEDUDUKAN, FUNGSI & TONGGAK SEJARAH BAHASA INDONESIA";
            blocks = [
              #paragraph("Berakar dari bahasa Melayu (lingua franca Nusantara). Sebagai Bahasa Nasional (Sumpah Pemuda, 28 Okt 1928): lambang kebanggaan, identitas nasional, pemersatu, dan penghubung antardaerah. Sebagai Bahasa Negara (Pasal 36 UUD 1945, 18 Ags 1945): bahasa resmi kenegaraan, pengantar pendidikan, perencanaan pembangunan, dan pengembangan iptek. Ditetapkan sebagai bahasa resmi Sidang Umum UNESCO pada 20 November 2023."),
              #paragraph("Kronologi Ejaan: Van Ophuijsen (1901: oe) → Republik/Soewandi (19 Mar 1947: oe → u) → Melindo (1959, batal) → EYD (16 Ags 1972: dj→j, tj→c, nj→ny) → EBI (2015) → EYD Edisi V (16 Ags 2022). Trigatra Bahasa: utamakan bahasa Indonesia, lestarikan bahasa daerah, kuasai bahasa asing."),
            ];
          },
          {
            heading = "2. KAIDAH EYD EDISI V YANG SERING DIUJIKAN";
            blocks = [
              #table({
                headers = ["Kaidah Ejaan", "Bentuk Benar", "Bentuk Salah"];
                rows = [
                  ["Gelar & Jabatan", "Gubernur Jawa Barat; dilantik menjadi gubernur", "dilantik menjadi Gubernur"],
                  ["Bangsa, Suku, Geografi", "bangsa Indonesia, suku Dayak, Sungai Musi, kacang bogor", "Bangsa Indonesia, Kacang Bogor"],
                  ["Kata Depan & Partikel", "di rumah, ke kantor, apa pun, satu per satu, se-Indonesia", "dirumah, apapun, satu persatu"],
                  ["Gabungan Kata", "tanggung jawab, bertanggung jawab, pertanggungjawaban", "tanggungjawab, pertanggung jawaban"],
                  ["Unsur Terikat & Tanda Baca", "antarwarga, pascapandemi; Karena hujan, rapat ditunda.", "antar warga; Rapat ditunda, karena hujan."],
                ];
              }),
            ];
          },
        ];
        summary = "Bahasa Indonesia berkedudukan sebagai bahasa nasional (1928) dan bahasa negara (1945), dengan pedoman ejaan EYD Edisi V (2022). Perhatikan pemisahan kata depan (di/ke/dari), penulisan partikel pun/per, serta aturan huruf kapital nama diri.";
      },
      {
        number = 25;
        section = #twk;
        bab = ?"TWK Bab 10 & 11";
        title = "Kata Baku, Kalimat Efektif & Jebakan Umum TWK";
        cues = [
          { question = "Daftar kata baku wajib hafal?"; answer = "Analisis, apotek, izin, risiko, praktik, teknik, sistem, zaman." },
          { question = "6 Syarat Kalimat Efektif?"; answer = "Kesepadanan, kehematan, kelogisan, kesejajaran, kecermatan, kepaduan." },
          { question = "Contoh pleonasme (pemborosan)?"; answer = "Para hadirin sekalian, agar supaya, adalah merupakan, demi untuk." },
          { question = "Jebakan tersering di soal TWK?"; answer = "Menukar BPUPKI/PPKI, grasi/abolisi, desentralisasi/dekonsentrasi." },
        ];
        notes = [
          {
            heading = "1. TABEL KATA BAKU VS TIDAK BAKU (KBBI)";
            blocks = [
              #table({
                headers = ["Baku", "Tidak Baku", "Baku", "Tidak Baku", "Baku", "Tidak Baku"];
                rows = [
                  ["aktivitas", "aktifitas", "hakikat", "hakekat", "praktik", "praktek"],
                  ["analisis", "analisa", "ijazah", "ijasah", "risiko", "resiko"],
                  ["apotek", "apotik", "izin", "ijin", "sistem", "sistim"],
                  ["cendekiawan", "cendikiawan", "jadwal", "jadual", "standardisasi", "standarisasi"],
                  ["efektif", "efektip", "karier", "karir", "teknik", "tehnik"],
                  ["nasihat", "nasehat", "kualitas", "kwalitas", "utang / zaman", "hutang / jaman"],
                ];
              }),
            ];
          },
          {
            heading = "2. KALIMAT EFEKTIF & DAFTAR PERIKSA ANTI-JEBAKAN TWK";
            blocks = [
              #paragraph("Kalimat Efektif: Hindari preposisi di awal subjek (\"Bagi peserta harap hadir\" → salah); jaga kesejajaran imbuhan (pembelian, pengecekan, dan pengiriman); hindari kata mubazir (sejak dari, naik ke atas, para siswa-siswa). Ide pokok paragraf dapat deduktif (awal), induktif (akhir), campuran, atau naratif."),
              #paragraph("Anti-Jebakan TWK: (1) BPUPKI merumuskan, PPKI mengesahkan; (2) Alinea III Pembukaan UUD = rahmat Allah, Alinea IV = tujuan negara & Pancasila; (3) MK menguji UU terhadap UUD, MA menguji peraturan di bawah UU; (4) Gratifikasi kecil maupun besar tetap wajib ditolak atau dilaporkan."),
            ];
          },
        ];
        summary = "Kuasai kata baku serapan (akhiran -is, -if, -ik, bukan -a, -ip, -ek) dan struktur kalimat efektif tanpa preposisi sebelum subjek. Pastikan tidak menukar kewenangan lembaga maupun tanggal sidang sejarah.";
      },
    ];
  };
};
