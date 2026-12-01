// Cheatsheet data: TWK Lembar 01-13 (section = #twk), copied from the PDF.
import Types "../types/cheatsheet";

module {
  public func lembar() : [Types.Lembar] {
    [
      // ---------------- Lembar 01 ----------------
      {
        number = 1;
        section = #twk;
        bab = null;
        title = "Peta Materi, 5 Kelompok TWK & Empat Pilar Kebangsaan";
        cues = [
          { question = "Apa fokus utama ujian TWK?"; answer = "Konsep, penerapan kasus, dan hafalan fakta kunci." },
          { question = "5 Kelompok Materi TWK?"; answer = "Nasionalisme, Integritas, Bela Negara, Pilar Negara, Bahasa Negara." },
          { question = "Putusan MK No. 100/PUU-XI/2013?"; answer = "Pancasila = dasar negara, bukan sekadar pilar." },
          { question = "Kronologi wajib hafal?"; answer = "1908 → 1928 → 1942 → 1945 → 1949/50 → 1959 → 1999-2002." },
        ];
        notes = [
          {
            heading = "1. PETA MATERI & LIMA KELOMPOK UJI TWK";
            blocks = [
              #paragraph("Tes Wawasan Kebangsaan (TWK) menguji pemahaman peserta terhadap pilar kebangsaan, sejarah perjuangan, dan sistem ketatanegaraan Indonesia melalui soal konsep, kasus sehari-hari, serta fakta (tanggal, tokoh, pasal)."),
              #table({
                headers = ["Kelompok", "Kompetensi yang Diukur"];
                rows = [
                  ["Nasionalisme", "Sikap mengutamakan kepentingan bangsa serta penguasaan identitas nasional (bendera, bahasa, lambang, lagu kebangsaan)."],
                  ["Integritas", "Konsistensi ucapan dan tindakan, kejujuran, antikorupsi, dan etika ASN."],
                  ["Bela Negara", "Kesiapan berkontribusi bagi pertahanan dan kemajuan negara sesuai profesi."],
                  ["Pilar Negara", "Pancasila, UUD 1945, NKRI, dan Bhinneka Tunggal Ika (sejarah & ketatanegaraan)."],
                  ["Bahasa Negara", "Kedudukan dan fungsi bahasa Indonesia serta kaidah EYD, kata baku, kalimat efektif."],
                ];
              }),
            ];
          },
          {
            heading = "2. EMPAT PILAR KEBANGSAAN & CATATAN ISTILAH MK";
            blocks = [
              #bullets([
                "Pancasila: Belief system / filosofi bangsa; dasar negara yang menampung keragaman.",
                "UUD 1945: Hukum dasar tertulis; Pembukaannya memuat prinsip dasar pasal-pasal.",
                "NKRI: Bentuk negara kesatuan untuk mematahkan politik pecah belah (devide et impera).",
                "Bhinneka Tunggal Ika: Semboyan persatuan: berbeda-beda tetapi tetap satu.",
              ]),
              #paragraph("Catatan MK No. 100/PUU-XI/2013: Frasa \"empat pilar\" dalam UU Parpol tidak mengikat karena Pancasila berkedudukan sebagai dasar negara, ideologi, dan sumber dari segala sumber hukum."),
            ];
          },
        ];
        summary = "TWK mencakup 5 kelompok uji (Nasionalisme, Integritas, Bela Negara, Pilar Negara, Bahasa Negara). Dalam soal kedudukan, selalu tempatkan Pancasila sebagai dasar negara dan sumber segala sumber hukum, bukan sekadar salah satu pilar.";
      },
      // ---------------- Lembar 02 ----------------
      {
        number = 2;
        section = #twk;
        bab = ?"Bab 1 - Bhinneka Tunggal Ika";
        title = "Bhinneka Tunggal Ika: Asal-Usul, Makna & Fungsi";
        cues = [
          { question = "Arti harfiah Bhinneka Tunggal Ika?"; answer = "Bhinneka (beraneka), Tunggal (satu), Ika (itu)." },
          { question = "Siapa pengarang Kakawin Sutasoma?"; answer = "Mpu Tantular (masa Raja Hayam Wuruk, abad ke-14)." },
          { question = "Kelanjutan kalimat dalam Kakawin?"; answer = "Tan hana dharma mangrwa (motto Lemhannas)." },
          { question = "Pengusul & perancang lambang?"; answer = "Moh. Yamin (pengusul); Sultan Hamid II (perancang Garuda)." },
        ];
        notes = [
          {
            heading = "1. PENGERTIAN & DASAR KONSTITUSI";
            blocks = [
              #paragraph("Berasal dari bahasa Jawa Kuno: Bhinneka (beraneka ragam, dari kata Sanskerta neka = macam), Tunggal (satu), Ika (itu). Makna umum: \"berbeda-beda tetapi tetap satu\". Dikukuhkan dalam Pasal 36A UUD 1945: lambang negara ialah Garuda Pancasila dengan semboyan Bhinneka Tunggal Ika."),
            ];
          },
          {
            heading = "2. SEJARAH PERUMUSAN & KRONOLOGI";
            blocks = [
              #bullets([
                "Abad ke-14 (Majapahit): Ditulis oleh Mpu Tantular (penganut Buddha Tantrayana di istana Hindu-Siwa masa Prabu Rajasanagara / Hayam Wuruk) dalam Kakawin Sutasoma. Karya lainnya adalah Kakawin Arjunawijaya.",
                "Kalimat Utuh: \"Bhinna ika tunggal ika, tan hana dharma mangrwa\" (berbeda-beda itu, satu itu, tidak ada pengabdian yang mendua / tidak ada kerancuan dalam kebenaran). Kalimat sambungan diusulkan I Gusti Bagus Sugriwa dan kini menjadi motto Lemhannas.",
                "Tahun 1888: Naskah diteliti oleh Prof. Kern dan disimpan di Perpustakaan Leiden, Belanda.",
                "Mei–Juni 1945 & 11 Feb 1950: Mohammad Yamin menyebutnya di sidang BPUPKI dan mengusulkannya kepada Soekarno. Pertama kali dipakai resmi pada lambang Garuda rancangan Sultan Hamid II dalam sidang kabinet RIS tanggal 11 Februari 1950.",
              ]),
            ];
          },
          {
            heading = "3. MAKNA & LIMA FUNGSI UTAMA";
            blocks = [
              #paragraph("Persatuan bukan penyeragaman; keberagaman adalah kekuatan pemersatu. Fungsinya: (1) menciptakan & menjaga kesatuan RI, (2) membangun kehidupan nasional toleran, (3) menjadi rambu peraturan/kebijakan negara, (4) mewujudkan cita-cita leluhur, dan (5) membentengi perdamaian Indonesia."),
            ];
          },
        ];
        summary = "Bhinneka Tunggal Ika berasal dari Kakawin Sutasoma karya Mpu Tantular (abad ke-14), diusulkan Moh. Yamin, dipasang pada lambang Garuda karya Sultan Hamid II, diresmikan pada sidang kabinet RIS 11 Februari 1950, dan diatur dalam Pasal 36A UUD 1945.";
      },
      // ---------------- Lembar 03 ----------------
      {
        number = 3;
        section = #twk;
        bab = ?"Bab 1 - Bhinneka Tunggal Ika";
        title = "Perubahan Budaya, Prinsip Bhinneka & Masyarakat Majemuk";
        cues = [
          { question = "Akulturasi vs Asimilasi?"; answer = "Akulturasi: ciri asli tetap ada. Asimilasi: melebur jadi budaya baru." },
          { question = "4 Prinsip Bhinneka Tunggal Ika?"; answer = "Common denominator, tidak sektarian, tidak formalistis, konvergen." },
          { question = "Primordialisme vs Etnosentrisme?"; answer = "Primordial: ikatan bawaan lahir. Etnosentris: anggap budaya sendiri paling unggul." },
          { question = "4 Indikator Moderasi Beragama?"; answer = "Komitmen kebangsaan, toleransi, antikekerasan, akomodatif tradisi." },
        ];
        notes = [
          {
            heading = "1. DINAMIKA PERUBAHAN BUDAYA (INTERNAL & EKSTERNAL)";
            blocks = [
              #bullets([
                "Faktor Internal: Discovery (penemuan gagasan/alat baru oleh individu), Invention (pengakuan dan penerapan oleh masyarakat), Innovation (penyesuaian penemuan dengan kebutuhan masyarakat), dan Enkulturasi (proses pembudayaan individu sejak kecil).",
                "Faktor Eksternal: Difusi (penyebaran unsur budaya), Akulturasi (perpaduan budaya asing tanpa menghilangkan kepribadian asli, contoh: atap tumpang masjid kuno mirip meru Bali), Asimilasi (peleburan membentuk budaya baru), Penetrasi (masuknya budaya asing secara damai/paksa), Invasi (penyerangan untuk menjajah), dan Hibridisasi (perkawinan campuran antarras).",
              ]),
            ];
          },
          {
            heading = "2. PRINSIP BHINNEKA TUNGGAL IKA & MASYARAKAT MAJEMUK";
            blocks = [
              #table({
                headers = ["Prinsip", "Makna & Penerapan"];
                rows = [
                  ["Common Denominator", "Mencari titik temu/kesamaan dari berbagai perbedaan yang bisa diterima semua pihak."],
                  ["Tidak Sektarian/Eksklusif", "Tidak merasa paling benar/unggul dan tidak menutup diri dari kelompok lain."],
                  ["Tidak Formalistis", "Persatuan tumbuh dari rasa saling percaya dan peduli, bukan sekadar seremonial."],
                  ["Konvergen", "Bersifat memusat; perbedaan diarahkan menuju satu tujuan bersama."],
                ];
              }),
              #paragraph("Istilah Penghambat Integrasi: Primordialisme (berpegang teguh pada identitas bawaan lahir), Etnosentrisme (menilai budaya lain dengan ukuran budaya sendiri), Stereotip (generalisasi kelompok), Prasangka (sikap negatif tanpa fakta), Diskriminasi (perlakuan tidak adil), dan Chauvinisme (cinta tanah air berlebihan hingga merendahkan bangsa lain). Menurut UU No. 5/2018, terorisme adalah kekerasan yang menimbulkan teror meluas bermotif ideologi/politik."),
            ];
          },
        ];
        summary = "Akulturasi mempertahankan jati diri asli (seperti atap tumpang masjid), sedangkan asimilasi melebur. Empat prinsip Bhinneka Tunggal Ika (common denominator, non-sektarian, non-formalistis, konvergen) serta 4 indikator moderasi beragama Kemenag menjaga integrasi masyarakat majemuk.";
      },
      // ---------------- Lembar 04 ----------------
      {
        number = 4;
        section = #twk;
        bab = ?"Bab 2 - Wawasan Nusantara";
        title = "Wawasan Nusantara: Konsep Kepulauan & Hukum Laut";
        cues = [
          { question = "Apa dasar Wawasan Nusantara?"; answer = "Archipelagic state principle (negara kepulauan)." },
          { question = "Kapan Deklarasi Juanda?"; answer = "13 Desember 1957 (Hari Nusantara: Keppres 126/2001)." },
          { question = "Lebar Laut Teritorial & ZEE?"; answer = "Teritorial: 12 mil laut. ZEE: maksimal 200 mil laut." },
          { question = "Geopolitik vs Geostrategi?"; answer = "Geopolitik = Wawasan Nusantara; Geostrategi = Ketahanan Nasional." },
        ];
        notes = [
          {
            heading = "1. PENGERTIAN & PERKEMBANGAN HUKUM LAUT INDONESIA";
            blocks = [
              #paragraph("Wawasan Nusantara adalah cara pandang dan sikap bangsa Indonesia mengenai diri dan lingkungannya berdasarkan Pancasila dan UUD 1945 dengan mengutamakan persatuan dan kesatuan wilayah. Karakter pola pikir Indonesia bersifat integralistik (berbeda dengan Eropa yang rasionalistik, Inggris empirik, dan India satyagraha)."),
              #table({
                headers = ["Tahun", "Tonggak Sejarah Kewilayahan"];
                rows = [
                  ["TZMKO 1939", "Aturan kolonial Belanda: laut teritorial hanya 3 mil dari garis pantai tiap pulau (laut antarpulau bebas)."],
                  ["13 Des 1957", "Deklarasi Juanda: laut di antara pulau-pulau adalah penghubung dan bagian mutlak wilayah RI. Ditetapkan sebagai Hari Nusantara melalui Keppres No. 126/2001."],
                  ["1960", "UU No. 4/Prp/1960: laut teritorial selebar 12 mil laut dari garis pangkal luar; kapal asing memiliki hak lintas damai."],
                  ["1982 & 1985", "UNCLOS 1982 mengakui Indonesia sebagai negara kepulauan; diratifikasi lewat UU No. 17 Tahun 1985."],
                ];
              }),
            ];
          },
          {
            heading = "2. ZEE & KEDUDUKAN DALAM SISTEM KEHIDUPAN NASIONAL";
            blocks = [
              #bullets([
                "Zona Ekonomi Eksklusif (ZEE): Batas maksimal 200 mil laut dari garis pangkal kepulauan (hak berdaulat eksplorasi sumber daya alam).",
                "Urutan Paradigma Nasional: (1) Pancasila sebagai falsafah/dasar negara → (2) UUD 1945 sebagai konstitusi → (3) Wawasan Nusantara sebagai geopolitik → (4) Ketahanan Nasional sebagai geostrategi → (5) Politik dan strategi nasional.",
              ]),
            ];
          },
        ];
        summary = "Deklarasi Juanda (13 Desember 1957) menyatukan laut antarpulau Indonesia dengan lebar laut teritorial 12 mil laut (UU 4/Prp/1960) dan ZEE 200 mil laut, yang diakui dunia melalui UNCLOS 1982. Wawasan Nusantara berperan sebagai geopolitik bangsa.";
      },
      // ---------------- Lembar 05 ----------------
      {
        number = 5;
        section = #twk;
        bab = ?"Bab 2 - Wawasan Nusantara";
        title = "Enam Kesatuan, Unsur Dasar & Teori Geopolitik";
        cues = [
          { question = "Letak Astronomis & Geografis?"; answer = "6° LU–11° LS & 95° BT–141° BT; 2 benua & 2 samudra." },
          { question = "3 Unsur Dasar Wawasan Nusantara?"; answer = "Wadah (contour), Isi (content), Tata laku (conduct)." },
          { question = "Teori Wawasan Bahari?"; answer = "Alfred T. Mahan (sea power menentukan kejayaan negara)." },
          { question = "Teori Wawasan Benua & Dirgantara?"; answer = "Mackinder (heartland); Douhet & Mitchell (udara)." },
        ];
        notes = [
          {
            heading = "1. ENAM KESATUAN & LETAK STRATEGIS INDONESIA";
            blocks = [
              #paragraph("Wawasan Nusantara mewujudkan kepulauan Nusantara sebagai satu kesatuan: Wilayah (darat, laut, dirgantara), Politik (satu UUD, ideologi, identitas), Sosial Budaya (Bhinneka Tunggal Ika), Ekonomi (usaha bersama & kekeluargaan), Pertahanan Keamanan (Sishankamrata), dan Kebijakan Nasional (pemerataan pembangunan)."),
              #bullets([
                "Letak Astronomis: 6° LU – 11° LS dan 95° BT – 141° BT (beriklim tropis dan terbagi 3 zona waktu: WIB, WITA, WIT).",
                "Letak Geografis & Geologis: Posisi silang antara Benua Asia–Australia dan Samudra Hindia–Pasifik; pertemuan lempeng Eurasia, Indo-Australia, Pasifik (ring of fire).",
                "Tiga Unsur Dasar: (1) Wadah (contour): wilayah Nusantara & organisasi negara; (2) Isi (content): cita-cita dalam Pembukaan UUD 1945; (3) Tata laku (conduct): perilaku batiniah dan lahiriah.",
              ]),
            ];
          },
          {
            heading = "2. PERBANDINGAN TEORI GEOPOLITIK DUNIA";
            blocks = [
              #table({
                headers = ["Tokoh", "Teori Geopolitik"];
                rows = [
                  ["Friedrich Ratzel", "Negara diibaratkan organisme hidup yang membutuhkan ruang hidup."],
                  ["Rudolf Kjellen", "Negara sebagai organisme yang berupaya berdiri sendiri (autarki)."],
                  ["Karl Haushofer", "Teori ruang hidup (lebensraum) yang membenarkan ekspansi wilayah."],
                  ["Halford Mackinder", "Wawasan benua: penguasa daerah jantung (heartland) Eropa-Asia menguasai dunia."],
                  ["Alfred T. Mahan", "Wawasan bahari: kekuatan laut (sea power) menentukan kejayaan negara."],
                  ["Douhet & Mitchell", "Wawasan dirgantara: kekuatan udara menentukan kemenangan perang."],
                  ["Nicholas Spykman", "Wawasan kombinasi: menekankan pentingnya daerah tepi (rimland)."],
                ];
              }),
            ];
          },
        ];
        summary = "Berbeda dengan teori geopolitik Barat yang ekspansionis (lebensraum, heartland), geopolitik Indonesia berdasarkan Pancasila mengutamakan perdamaian, kesatuan 6 aspek kehidupan, serta harmoni wadah, isi, dan tata laku.";
      },
      // ---------------- Lembar 06 ----------------
      {
        number = 6;
        section = #twk;
        bab = ?"Bab 2 - Wawasan Nusantara";
        title = "Ketahanan Nasional (Astagatra) & Batas Wilayah";
        cues = [
          { question = "Apa kepanjangan ATHG?"; answer = "Ancaman, Tantangan, Hambatan, Gangguan." },
          { question = "Apa isi Trigatra (Alamiah)?"; answer = "Geografi, Kekayaan Alam, Kependudukan (statis)." },
          { question = "Apa isi Pancagatra (Sosial)?"; answer = "Ideologi, Politik, Ekonomi, Sosial Budaya, Hankam (dinamis)." },
          { question = "Pasal & UU Wilayah Negara?"; answer = "Pasal 25A UUD 1945 & UU No. 43 Tahun 2008." },
        ];
        notes = [
          {
            heading = "1. KONSEP KETAHANAN NASIONAL & ASTAGATRA";
            blocks = [
              #paragraph("Ketahanan Nasional adalah kondisi dinamis bangsa yang berisi keuletan dan ketangguhan dalam mengembangkan kekuatan nasional menghadapi ATHG (Ancaman, Tantangan, Hambatan, dan Gangguan) dari dalam maupun luar. Sifatnya: mandiri, dinamis, berwibawa, mengutamakan konsultasi/kerja sama (bukan konfrontasi), serta manunggal."),
              #table({
                headers = ["Kelompok Astagatra", "Aspek yang Tercakup", "Sifat"];
                rows = [
                  ["Trigatra (Aspek Alamiah)", "1. Geografi, 2. Kekayaan Alam, 3. Kependudukan (Demografi).", "Relatif statis"],
                  ["Pancagatra (Aspek Sosial)", "1. Ideologi, 2. Politik, 3. Ekonomi, 4. Sosial Budaya, 5. Pertahanan Keamanan (Ipoleksosbudhankam).", "Dinamis"],
                ];
              }),
            ];
          },
          {
            heading = "2. REGULASI BATAS WILAYAH & ALKI";
            blocks = [
              #bullets([
                "Pasal 25A UUD 1945: NKRI adalah sebuah negara kepulauan yang berciri Nusantara dengan wilayah yang batas-batas dan hak-haknya ditetapkan dengan undang-undang.",
                "UU No. 6 Tahun 1996: Mengatur Perairan Indonesia (menggantikan UU No. 4/Prp/1960).",
                "UU No. 43 Tahun 2008: Mengatur Wilayah Negara dan pengelolaan kawasan perbatasan.",
                "PP No. 37 Tahun 2002: Menetapkan tiga jalur Alur Laut Kepulauan Indonesia (ALKI) untuk pelayaran dan penerbangan internasional damai melintasi perairan Indonesia.",
              ]),
            ];
          },
        ];
        summary = "Ketahanan Nasional adalah geostrategi bangsa yang bertumpu pada Astagatra: 3 aspek alamiah (Trigatra: geografi, SDA, penduduk) dan 5 aspek sosial (Pancagatra: Ipoleksosbudhankam). Batas wilayah dijamin Pasal 25A UUD 1945 dan UU No. 43/2008.";
      },
      // ---------------- Lembar 07 ----------------
      {
        number = 7;
        section = #twk;
        bab = ?"Bab 3 - Pancasila";
        title = "Pancasila: Sejarah Perumusan & Sidang BPUPKI/PPKI";
        cues = [
          { question = "1 Juni vs 1 Oktober?"; answer = "1 Juni: Hari Lahir Pancasila. 1 Okt: Kesaktian Pancasila." },
          { question = "Ketua BPUPKI & PPKI?"; answer = "BPUPKI: dr. Radjiman W. PPKI: Ir. Soekarno." },
          { question = "Urutan pidato dasar negara?"; answer = "Yamin (29 Mei), Soepomo (31 Mei), Soekarno (1 Juni 1945)." },
          { question = "Apa itu Piagam Jakarta?"; answer = "Rancangan Preambule oleh Panitia Sembilan (22 Juni 1945)." },
        ];
        notes = [
          {
            heading = "1. ETIMOLOGI, LAMBANG & AKAR SEJARAH";
            blocks = [
              #paragraph("Dari bahasa Sanskerta: panca (lima) dan sila (dasar/asas). Nilai-nilainya telah hidup sejak zaman Sriwijaya (Prasasti Telaga Batu, Kedukan Bukit, Talang Tuo, Karang Berahi, Kota Kapur) dan Majapahit (Negarakertagama karya Mpu Prapanca & Sutasoma karya Mpu Tantular)."),
            ];
          },
          {
            heading = "2. KRONOLOGI PERUMUSAN DASAR NEGARA (1945)";
            blocks = [
              #table({
                headers = ["Tanggal", "Peristiwa & Tokoh Kunci"];
                rows = [
                  ["29 April 1945", "BPUPKI (Dokuritsu Junbi Cosakai) dibentuk; dilantik 28 Mei 1945. Ketua: dr. K.R.T. Radjiman Wediodiningrat; Wakil: Itibangase & R.P. Soeroso."],
                  ["29 Mei 1945", "Moh. Yamin: Peri Kebangsaan, Peri Kemanusiaan, Peri Ketuhanan, Peri Kerakyatan, Kesejahteraan Rakyat."],
                  ["31 Mei 1945", "Soepomo: Persatuan, Kekeluargaan, Keseimbangan lahir-batin, Musyawarah, Keadilan rakyat."],
                  ["1 Juni 1945", "Soekarno: Kebangsaan Indonesia, Internasionalisme/perikemanusiaan, Mufakat/demokrasi, Kesejahteraan sosial, Ketuhanan yang berkebudayaan (mengusulkan nama Pancasila)."],
                  ["22 Juni 1945", "Panitia Sembilan merumuskan Piagam Jakarta (memuat 7 kata kewajiban syariat Islam pada sila pertama)."],
                  ["10–16 Juli 1945", "Sidang II BPUPKI membahas rancangan UUD (membentuk Panitia Perancang UUD, Pembelaan Tanah Air, Ekonomi)."],
                  ["7 & 18 Ags 1945", "PPKI dibentuk (7 Ags); mengesahkan UUD 1945 & Pancasila resmi pada 18 Agustus 1945 (7 kata Piagam Jakarta dihapus demi persatuan)."],
                ];
              }),
            ];
          },
        ];
        summary = "BPUPKI (ketua Radjiman) merumuskan dasar negara lewat pidato Yamin (29 Mei), Soepomo (31 Mei), Soekarno (1 Juni), serta Piagam Jakarta (22 Juni). PPKI (ketua Soekarno) mengesahkan Pancasila resmi dalam Pembukaan UUD 1945 pada 18 Agustus 1945.";
      },
      // ---------------- Lembar 08 ----------------
      {
        number = 8;
        section = #twk;
        bab = ?"Bab 3 - Pancasila";
        title = "Kedudukan Pancasila, Kausa Notonegoro & Sistem Filsafat";
        cues = [
          { question = "4 Causa Notonegoro?"; answer = "Materialis, Formalis, Efisien, Finalis." },
          { question = "3 Dasar Filsafat Pancasila?"; answer = "Ontologis, Epistemologis, Aksiologis." },
          { question = "Susunan Sila Pancasila?"; answer = "Organis, saling mengisi, hierarkis piramidal." },
          { question = "Bahaya jika 1 sila berdiri sendiri?"; answer = "Sila 1: teokrasi; Sila 2: kosmopolitan; Sila 3: chauvinisme; Sila 5: komunisme." },
        ];
        notes = [
          {
            heading = "1. KEDUDUKAN & EMPAT SEBAB (CAUSA) NOTONEGORO";
            blocks = [
              #paragraph("Pancasila berkedudukan sebagai dasar negara, sumber dari segala sumber hukum, pandangan hidup bangsa (way of life), perjanjian luhur pendiri bangsa, dan sistem filsafat."),
              #table({
                headers = ["Kausa (Sebab)", "Penjelasan Asal Mula Pancasila"];
                rows = [
                  ["Causa Materialis (Bahan)", "Digali dari nilai-nilai adat, budaya, dan religius yang hidup dalam masyarakat Indonesia (asal mula tidak langsung)."],
                  ["Causa Formalis (Bentuk)", "Dirumuskan dan dimuat secara formal dalam Pembukaan UUD 1945 (asal mula langsung)."],
                  ["Causa Efisien (Karya)", "Ditetapkan dan disahkan oleh PPKI sebagai badan pembentuk negara pada 18 Agustus 1945."],
                  ["Causa Finalis (Tujuan)", "Ditujukan untuk menjadi dasar negara Republik Indonesia yang merdeka dan berdaulat."],
                ];
              }),
            ];
          },
          {
            heading = "2. SISTEM FILSAFAT & SUSUNAN HIERARKIS PIRAMIDAL";
            blocks = [
              #bullets([
                "Tiga Dasar Filsafat: Ontologis (hakikat manusia sebagai makhluk monopluralistik), Epistemologis (sistem pengetahuan pedoman bangsa), dan Aksiologis (satu kesatuan nilai).",
                "Susunan Sila: Bersifat organis (satu kesatuan utuh), saling mengisi/mengkualifikasi, serta hierarkis piramidal (Sila 1 menjiwai Sila 2, 3, 4, dan 5). Jika dipisahkan: Sila 1 saja menjadi teokrasi absolut; Sila 2 saja menjadi kosmopolitanisme; Sila 3 saja menjadi chauvinisme; Sila 4 saja menjadi demokrasi liberal; Sila 5 saja menjadi komunisme.",
              ]),
            ];
          },
        ];
        summary = "Asal mula Pancasila dijelaskan lewat 4 causa Notonegoro (materialis, formalis, efisien, finalis). Kelima silanya tersusun hierarkis piramidal dan organis sehingga tidak boleh dipisahkan satu sama lain.";
      },
      // ---------------- Lembar 09 ----------------
      {
        number = 9;
        section = #twk;
        bab = ?"Bab 3 - Pancasila";
        title = "Ideologi Terbuka, Paradigma Pembangunan & Tingkat Nilai";
        cues = [
          { question = "3 Dimensi Ideologi Terbuka (Alfian)?"; answer = "Realitas, Idealisme, Fleksibilitas." },
          { question = "Nilai mana yang boleh berubah?"; answer = "Nilai instrumental & praksis. Nilai dasar TETAP." },
          { question = "3 Macam Nilai Notonegoro?"; answer = "Material, Vital, Kerohanian (tertinggi: religius)." },
          { question = "Trisila & Ekasila Soekarno?"; answer = "Trisila: sosio-nasionalisme, sosio-demokrasi, ketuhanan. Ekasila: gotong royong." },
        ];
        notes = [
          {
            heading = "1. PANCASILA SEBAGAI IDEOLOGI TERBUKA & PARADIGMA PEMBANGUNAN";
            blocks = [
              #paragraph("Ideologi terbuka digali dari kekayaan rohani/budaya bangsa sendiri dan mampu berinteraksi dengan perkembangan zaman, namun tetap menolak komunisme dan liberalisme ekstrem. Menurut Dr. Alfian, ideologi terbuka memiliki tiga dimensi: Realitas (bersumber dari nilai nyata masyarakat), Idealisme (memberi cita-cita masa depan), dan Fleksibilitas (luwes mengikuti perkembangan tanpa mengubah nilai dasar)."),
              #paragraph("Prinsip Paradigma Pembangunan: Tidak pragmatis (menjaga etika), tidak ideologis mutlak, menghormati HAM, demokratis, dan mengutamakan keadilan sosial bagi kelompok paling lemah."),
            ];
          },
          {
            heading = "2. TIGA TINGKAT NILAI & KLASIFIKASI NOTONEGORO";
            blocks = [
              #table({
                headers = ["Tingkat Nilai", "Pengertian & Contoh"];
                rows = [
                  ["Nilai Dasar", "Hakikat kelima sila Pancasila dalam Pembukaan UUD 1945 (bersifat tetap, tidak diubah)."],
                  ["Nilai Instrumental", "Penjabaran nilai dasar ke dalam UUD, UU, PP, dan kebijakan publik (dapat disesuaikan zaman)."],
                  ["Nilai Praksis", "Realisasi nyata dalam sikap sehari-hari (musyawarah, gotong royong, toleransi)."],
                ];
              }),
              #paragraph("Nilai menurut Notonegoro: (1) Material (kebutuhan jasmani), (2) Vital (penunjang aktivitas), dan (3) Kerohanian (kebenaran/rasio, keindahan/rasa, kebaikan/moral, serta religius sebagai nilai tertinggi). Dalam pidato 1 Juni 1945, Soekarno merangkum Pancasila menjadi Trisila dan Ekasila (Gotong Royong)."),
            ];
          },
        ];
        summary = "Sebagai ideologi terbuka (realitas, idealisme, fleksibilitas), nilai dasar Pancasila tetap, sedangkan nilai instrumental dan praksisnya berkembang sesuai zaman. Inti terdalam Pancasila menurut Soekarno adalah Ekasila (gotong royong).";
      },
      // ---------------- Lembar 10 ----------------
      {
        number = 10;
        section = #twk;
        bab = ?"Bab 3 - Pancasila";
        title = "Butir Pengamalan Pancasila (45 Butir) & Ancaman Ideologi";
        cues = [
          { question = "Jumlah butir tiap sila?"; answer = "7 – 10 – 7 – 10 – 11 (Total 45 butir)." },
          { question = "Bedakan Sila 2 vs Sila 5?"; answer = "Sila 2: martabat manusia. Sila 5: keadilan sosial-ekonomi." },
          { question = "Aturan pengucapan & BPIP?"; answer = "Inpres No. 12/1968; BPIP (Perpres No. 7/2018)." },
          { question = "Pemberontakan ideologi 1948–1965?"; answer = "PKI Madiun, DI/TII, APRA, Andi Azis, RMS, PRRI/Permesta, G30S." },
        ];
        notes = [
          {
            heading = "1. KUNCI HAFALAN 45 BUTIR PENGAMALAN PANCASILA";
            blocks = [
              #table({
                headers = ["Sila", "Butir", "Kata Kunci & Arah Hubungan"];
                rows = [
                  ["Sila 1", "7", "Manusia–Tuhan: takwa sesuai agama, toleransi ibadah, tidak memaksakan agama."],
                  ["Sila 2", "10", "Manusia–Manusia: persamaan derajat, tenggang rasa (tepa selira), kemanusiaan, bela kebenaran."],
                  ["Sila 3", "7", "Manusia–Bangsa: kepentingan bangsa di atas pribadi/golongan, rela berkorban, cinta tanah air."],
                  ["Sila 4", "10", "Manusia–Negara: hak/kewajiban sama, tidak memaksakan kehendak, musyawarah mufakat kekeluargaan."],
                  ["Sila 5", "11", "Sosial-Ekonomi: gotong royong, tidak memeras, tidak boros/mewah, kerja keras, hargai karya orang lain."],
                ];
              }),
              #paragraph("Regulasi & Pengamalan: Pengucapan resmi diatur Inpres No. 12 Tahun 1968. P4 (TAP MPR No. II/MPR/1978) dicabut melalui TAP MPR No. XVIII/MPR/1998. Pembina ideologi saat ini adalah BPIP (Perpres No. 7/2018), dan 1 Juni libur nasional (Keppres No. 24/2016). Menurut Notonegoro, pengamalan subjektif (sikap pribadi warga/pejabat) lebih menentukan daripada objektif (peraturan negara)."),
            ];
          },
          {
            heading = "2. ANCAMAN IDEOLOGI DALAM SEJARAH INDONESIA";
            blocks = [
              #bullets([
                "PKI Madiun (18 Sep 1948): Musso & Amir Sjarifuddin (mendirikan negara Soviet komunis).",
                "DI/TII (7 Ags 1949): S.M. Kartosoewirjo di Jabar (menyebar ke Jateng, Sulsel, Kalsel, Aceh).",
                "Gerakan Separatis 1950–1958: APRA (Westerling, 23 Jan 1950), Andi Azis (5 Apr 1950), RMS (Soumokil, 25 Apr 1950), PRRI/Permesta (Sjafruddin Prawiranegara & Ventje Sumual, 1957–1958), dan G30S/PKI (30 Sep 1965).",
              ]),
            ];
          },
        ];
        summary = "Hafalkan pola butir Pancasila (7-10-7-10-11): donor darah/bencana masuk Sila 2, sedangkan pemerataan kesejahteraan/anti-hedonisme masuk Sila 5. Seluruh upaya penggantian ideologi (PKI Madiun, DI/TII, G30S) gagal mematahkan Pancasila.";
      },
      // ---------------- Lembar 11 ----------------
      {
        number = 11;
        section = #twk;
        bab = ?"Bab 4 - NKRI";
        title = "NKRI: Hakikat Negara Kesatuan & Pergerakan Nasional";
        cues = [
          { question = "Bentuk negara & pemerintahan RI?"; answer = "Negara kesatuan, pemerintahan republik (Pasal 1 ayat 1)." },
          { question = "Pasal yang melarang ubah NKRI?"; answer = "Pasal 37 ayat (5) UUD 1945." },
          { question = "Pemicu Pergerakan Nasional 1908?"; answer = "Kemenangan Jepang atas Rusia (1905) & kegagalan perang kedaerahan." },
          { question = "Siapa Tiga Serangkai Indische Partij?"; answer = "Douwes Dekker, Tjipto Mangunkusumo, Ki Hajar Dewantara." },
        ];
        notes = [
          {
            heading = "1. HAKIKAT NEGARA KESATUAN REPUBLIK INDONESIA (NKRI)";
            blocks = [
              #paragraph("Pendiri bangsa memilih negara kesatuan untuk mematahkan strategi pecah belah (devide et impera) Belanda. Pasal 1 ayat (1) UUD 1945 menegaskan bentuk negara adalah kesatuan dan bentuk pemerintahan adalah republik. Pasal 37 ayat (5) mengunci bentuk NKRI agar tidak dapat diubah. Indonesia sempat berbentuk serikat pada masa Konstitusi RIS (27 Des 1949 – 17 Ags 1950)."),
            ];
          },
          {
            heading = "2. MASA PERGERAKAN NASIONAL (1908–1942)";
            blocks = [
              #paragraph("Perjuangan berubah dari perlawanan fisik kedaerahan (Pattimura, Imam Bonjol, Diponegoro, Teuku Umar) menjadi perjuangan modern berbasis organisasi nasional akibat penderitaan penjajahan dan kemenangan Jepang atas Rusia (1905)."),
              #table({
                headers = ["Organisasi & Tahun", "Tokoh / Pendiri & Ciri Utama"];
                rows = [
                  ["Budi Utomo (20 Mei 1908)", "Gagasan dr. Wahidin Sudirohusodo; didirikan dr. Soetomo & pelajar STOVIA (Hari Kebangkitan Nasional)."],
                  ["Sarekat Islam (1912)", "Berawal dari Sarekat Dagang Islam (H. Samanhudi), lalu dipimpin H.O.S. Tjokroaminoto."],
                  ["Indische Partij (1912)", "Tiga Serangkai (Douwes Dekker, Tjipto Mangunkusumo, Suwardi Suryaningrat); partai politik pertama."],
                  ["Muhammadiyah (1912)", "K.H. Ahmad Dahlan (pembaruan Islam dan pendidikan modern)."],
                  ["PNI (1927) & Parindra", "PNI oleh Ir. Soekarno (nonkooperatif/radikal); Parindra oleh dr. Soetomo (masa bertahan)."],
                  ["Sumpah Pemuda (28 Okt 1928)", "Kongres Pemuda II (Moh. Yamin, Wongsonagoro, Kuntjoro Purbopranoto): satu tanah air, bangsa, bahasa."],
                ];
              }),
            ];
          },
        ];
        summary = "NKRI bersifat final (Pasal 1 ayat 1 & Pasal 37 ayat 5). Sejak 1908 (Budi Utomo) hingga 1928 (Sumpah Pemuda), strategi perjuangan bangsa beralih dari perlawanan bersenjata lokal ke organisasi modern berskala nasional.";
      },
      // ---------------- Lembar 12 ----------------
      {
        number = 12;
        section = #twk;
        bab = ?"Bab 4 - NKRI";
        title = "Pendudukan Jepang, Rengasdengklok & Proklamasi 1945";
        cues = [
          { question = "Kapan Belanda menyerah ke Jepang?"; answer = "9 Maret 1942 (Perjanjian Kalijati)." },
          { question = "Siapa Empat Serangkai PUTERA?"; answer = "Soekarno, Hatta, Ki Hajar Dewantara, K.H. Mas Mansur." },
          { question = "Tujuan Peristiwa Rengasdengklok?"; answer = "Menjauhkan Soekarno-Hatta dari pengaruh Jepang agar segera proklamasi." },
          { question = "Penyusun & pengetik Proklamasi?"; answer = "Penyusun: Soekarno, Hatta, Soebardjo. Pengetik: Sayuti Melik." },
        ];
        notes = [
          {
            heading = "1. PENDUDUKAN JEPANG (1942–1945)";
            blocks = [
              #paragraph("Dimulai setelah Perjanjian Kalijati (9 Maret 1942). Wilayah dibagi tiga: Jawa-Madura (Tentara ke-16 di Jakarta), Sumatra (Tentara ke-25 di Bukittinggi), dan Indonesia Timur (Angkatan Laut di Makassar). Jepang melarang bahasa Belanda sehingga bahasa Indonesia berkembang pesat."),
              #bullets([
                "Organisasi Bentukan Jepang: Gerakan 3A (29 Apr 1942, ketua Syamsudin), PUTERA (9 Mar 1943 oleh Empat Serangkai), Jawa Hokokai (8 Jan 1944), PETA (tentara sukarela), Heiho, Seinendan, Keibodan, Fujinkai.",
                "Perlawanan Rakyat: Cot Plieng Aceh (Teungku Abdul Jalil, 1942), Singaparna (K.H. Zainal Mustafa, 1944), Indramayu (1944), dan Pemberontakan PETA Blitar (Supriyadi, 14 Feb 1945).",
              ]),
            ];
          },
          {
            heading = "2. RENGASDENGKLOK & DETIK-DETIK PROKLAMASI";
            blocks = [
              #bullets([
                "16 Agustus 1945 (04.30 WIB): Golongan muda (Sukarni, Chairul Saleh, Wikana) membawa Soekarno-Hatta ke Rengasdengklok setelah Jepang menyerah kepada Sekutu (14–15 Ags). Achmad Soebardjo menjamin proklamasi diumumkan paling lambat 17 Agustus 1945.",
                "Perumusan Naskah: Di rumah Laksamana Tadashi Maeda (Jl. Imam Bonjol No. 1) oleh Soekarno, Hatta, Soebardjo; diketik Sayuti Melik (mengubah tempoh → tempo dan wakil-wakil bangsa Indonesia → atas nama bangsa Indonesia).",
                "17 Agustus 1945 (10.00 WIB): Dibacakan di Jl. Pegangsaan Timur No. 56; bendera jahitan Fatmawati dikibarkan Latief Hendraningrat dan Soehoed.",
              ]),
            ];
          },
        ];
        summary = "Peristiwa Rengasdengklok (16 Ags 1945) memastikan kemerdekaan diproklamasikan atas kekuatan bangsa sendiri tanpa campur tangan Jepang. Teks disusun di rumah Laksamana Maeda dan dibacakan 17 Agustus 1945 pukul 10.00 WIB.";
      },
      // ---------------- Lembar 13 ----------------
      {
        number = 13;
        section = #twk;
        bab = ?"Bab 4 - NKRI";
        title = "Mempertahankan Kemerdekaan (1945–1949) & Demokrasi";
        cues = [
          { question = "Siasat Palagan Ambarawa?"; answer = "Supit urang oleh Kolonel Soedirman (15 Des 1945)." },
          { question = "Tujuan Serangan Umum 1 Maret?"; answer = "Membuktikan kepada dunia bahwa RI dan TNI masih ada." },
          { question = "Isi pokok Perjanjian Linggarjati vs Renville?"; answer = "Linggarjati: Jawa, Madura, Sumatra. Renville: Garis Van Mook." },
          { question = "Pemimpin PDRI & Hari Bela Negara?"; answer = "Sjafruddin Prawiranegara (19 Des 1948)." },
        ];
        notes = [
          {
            heading = "1. PERJUANGAN BERSENJATA & JALUR DIPLOMASI (1945–1949)";
            blocks = [
              #table({
                headers = ["Pertempuran / Perundingan", "Waktu & Fakta Kunci"];
                rows = [
                  ["Pertempuran Surabaya", "10 Nov 1945 (Hari Pahlawan); dipicu tewasnya Brigjen Mallaby; pidato Bung Tomo."],
                  ["Palagan Ambarawa", "20 Nov – 15 Des 1945; taktik supit urang Kolonel Soedirman (Hari Juang TNI AD)."],
                  ["Bandung Lautan Api & Puputan", "Bandung Lautan Api (24 Mar 1946); Puputan Margarana Bali oleh I Gusti Ngurah Rai (20 Nov 1946)."],
                  ["Linggarjati (25 Mar 1947)", "Belanda mengakui de facto RI atas Jawa, Madura, Sumatra; rencana pembentukan RIS."],
                  ["Agresi I & Renville (17 Jan 1948)", "Agresi I (21 Jul 1947) memicu PBB membentuk KTN (Australia, Belgia, AS). Renville di kapal USS Renville menetapkan garis demarkasi Van Mook."],
                  ["Agresi II & PDRI (19 Des 1948)", "Yogyakarta diduduki; Sjafruddin Prawiranegara memimpin PDRI di Sumatra Barat (Hari Bela Negara)."],
                  ["Serangan Umum & KMB", "Serangan Umum 1 Maret 1949 (6 jam kuasai Yogya); Roem-Royen (7 Mei 1949); KMB Den Haag (23 Ags–2 Nov 1949) → penyerahan kedaulatan RIS 27 Desember 1949."],
                ];
              }),
            ];
          },
          {
            heading = "2. KEMBALI KE NKRI & PERIODISASI PEMERINTAHAN";
            blocks = [
              #paragraph("Melalui Mosi Integral Natsir (3 April 1950), Indonesia kembali menjadi NKRI pada 17 Agustus 1950 (UUDS 1950). Pemilu pertama digelar tahun 1955 (29 Sep memilih DPR; 15 Des memilih Konstituante). Periodisasi berlanjut ke Orde Lama (Dekrit 5 Juli 1959), Orde Baru (Supersemar 11 Maret 1966), dan Reformasi (21 Mei 1998)."),
            ];
          },
        ];
        summary = "Perjuangan fisik dan diplomasi (Linggarjati, Renville, Roem-Royen, KMB) mengantar pengakuan kedaulatan 27 Desember 1949. Melalui Mosi Integral Natsir, Indonesia kembali ke bentuk NKRI pada 17 Agustus 1950.";
      },
    ];
  };
};
