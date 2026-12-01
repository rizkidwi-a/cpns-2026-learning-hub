import Array "mo:core/Array";
import Common "../types/common";
import Types "../types/content";

module {
  let keys : [Common.OptionKey] = [#a, #b, #c, #d, #e];

  // TWK/TIU question: one correct option, no weights
  func mc(id : Nat, subtest : Common.Subtest, text : Text, opts : [Text], correct : Common.OptionKey, explanation : Text) : Types.Question {
    {
      id;
      subtest;
      text;
      options = Array.tabulate(5, func i = { key = keys[i]; text = opts[i]; weight = null });
      correctOption = ?correct;
      explanation;
    };
  };

  // TKP question: every option weighted 1-5, correctOption points to weight 5
  func tkp(id : Nat, text : Text, opts : [(Text, Nat)], explanation : Text) : Types.Question {
    let best : ?Common.OptionKey = switch (opts.findIndex(func o = o.1 == 5)) {
      case (?i) { ?keys[i] };
      case null { null };
    };
    {
      id;
      subtest = #tkp;
      text;
      options = Array.tabulate(5, func i = { key = keys[i]; text = opts[i].0; weight = ?opts[i].1 });
      correctOption = best;
      explanation;
    };
  };

  // Static sample topics (Indonesian content), seeded in code
  public func topics() : [Types.Topic] {
    [
      {
        id = 1;
        subtest = #twk;
        title = "Pancasila sebagai Dasar Negara";
        summary = "Sejarah perumusan, makna tiap sila, dan pengamalan Pancasila dalam kehidupan sehari-hari.";
        body = "Pancasila adalah dasar negara dan pandangan hidup bangsa Indonesia. Proses perumusannya berawal dari sidang BPUPKI pada 29 Mei–1 Juni 1945. Pada 1 Juni 1945 Ir. Soekarno menyampaikan pidato yang pertama kali memperkenalkan istilah Pancasila, sehingga tanggal tersebut diperingati sebagai Hari Lahir Pancasila.\n\nPanitia Sembilan kemudian merumuskan Piagam Jakarta pada 22 Juni 1945. Rumusan sila pertama dalam Piagam Jakarta diubah oleh PPKI pada 18 Agustus 1945 menjadi “Ketuhanan Yang Maha Esa” demi menjaga persatuan bangsa. Pada tanggal itulah Pancasila disahkan secara resmi sebagai dasar negara dalam Pembukaan UUD 1945.\n\nKelima sila memiliki lambang masing-masing: bintang (sila 1), rantai (sila 2), pohon beringin (sila 3), kepala banteng (sila 4), serta padi dan kapas (sila 5). Pancasila juga merupakan ideologi terbuka: nilai dasarnya tetap, tetapi nilai instrumental dan praksisnya dapat berkembang mengikuti zaman.\n\nDalam soal TWK, Pancasila sering diuji melalui contoh pengamalan sila dalam situasi nyata, misalnya musyawarah untuk mufakat (sila 4) atau mengutamakan kepentingan bangsa di atas kepentingan pribadi (sila 3).";
        tips = [
          "Hafalkan tanggal penting: 29 Mei, 1 Juni, 22 Juni, dan 18 Agustus 1945.",
          "Kaitkan contoh perilaku dengan kata kunci tiap sila (ketuhanan, kemanusiaan, persatuan, musyawarah, keadilan).",
          "Ingat lambang tiap sila beserta urutannya.",
          "Pahami makna Pancasila sebagai ideologi terbuka: nilai dasar tetap, penerapan dapat berkembang.",
        ];
      },
      {
        id = 2;
        subtest = #twk;
        title = "UUD Negara Republik Indonesia Tahun 1945";
        summary = "Struktur UUD 1945, empat kali amandemen, lembaga negara, serta pasal-pasal yang sering diujikan.";
        body = "UUD 1945 adalah konstitusi tertulis Indonesia yang terdiri atas Pembukaan dan Batang Tubuh (pasal-pasal). Pembukaan terdiri dari empat alinea; alinea keempat memuat tujuan negara dan rumusan dasar negara Pancasila.\n\nSetelah Reformasi, UUD 1945 diamandemen sebanyak empat kali pada tahun 1999, 2000, 2001, dan 2002. Amandemen memperkuat prinsip negara hukum, membatasi masa jabatan presiden, serta melahirkan lembaga baru seperti Mahkamah Konstitusi dan Komisi Yudisial.\n\nBeberapa pasal penting: Pasal 1 ayat (1) bentuk negara kesatuan berbentuk republik, ayat (2) kedaulatan di tangan rakyat, ayat (3) Indonesia negara hukum. Pasal 3 kewenangan MPR mengubah UUD. Pasal 7 masa jabatan presiden. Pasal 23E BPK. Pasal 24C kewenangan MK. Pasal 27 ayat (3) hak dan kewajiban bela negara. Pasal 35–36A bendera, bahasa, dan lambang negara.\n\nSoal TWK sering menanyakan nomor pasal, kewenangan lembaga negara, dan isi alinea Pembukaan. Membaca ulang pasal-pasal kunci akan sangat membantu.";
        tips = [
          "Buat tabel lembaga negara beserta pasal dan kewenangannya (MPR, DPR, DPD, Presiden, MA, MK, KY, BPK).",
          "Ingat urutan tahun amandemen: 1999, 2000, 2001, 2002.",
          "Hafalkan isi tiap alinea Pembukaan UUD 1945.",
          "Waspadai pilihan jawaban yang mirip, misalnya kewenangan MA dan MK.",
        ];
      },
      {
        id = 3;
        subtest = #twk;
        title = "Negara Kesatuan Republik Indonesia (NKRI)";
        summary = "Konsep negara kesatuan, wawasan nusantara, bela negara, dan sejarah perjuangan kemerdekaan.";
        body = "NKRI adalah bentuk negara yang ditegaskan dalam Pasal 1 ayat (1) UUD 1945. Pasal 37 ayat (5) menyatakan bahwa khusus mengenai bentuk NKRI tidak dapat dilakukan perubahan, sehingga negara kesatuan merupakan kesepakatan final bangsa.\n\nWawasan nusantara memandang Indonesia sebagai satu kesatuan politik, ekonomi, sosial budaya, serta pertahanan dan keamanan. Deklarasi Djuanda 13 Desember 1957 menegaskan bahwa laut di antara pulau-pulau Indonesia adalah bagian wilayah NKRI, sehingga Indonesia diakui sebagai negara kepulauan.\n\nBela negara adalah hak sekaligus kewajiban setiap warga negara (Pasal 27 ayat (3) dan Pasal 30). Bela negara tidak selalu berbentuk fisik; belajar dengan tekun, membayar pajak, menjaga persatuan, dan menolak hoaks juga termasuk bela negara non-fisik.\n\nSejarah perjuangan juga sering diuji: Kebangkitan Nasional (Budi Utomo 1908), Sumpah Pemuda (1928), peristiwa Rengasdengklok, hingga Proklamasi 17 Agustus 1945.";
        tips = [
          "Bedakan bela negara fisik dan non-fisik beserta contohnya.",
          "Ingat peristiwa sejarah kunci dan tahunnya secara berurutan.",
          "Pahami Deklarasi Djuanda sebagai dasar konsep negara kepulauan.",
          "Dalam soal studi kasus, pilih sikap yang menjaga keutuhan dan persatuan bangsa.",
        ];
      },
      {
        id = 4;
        subtest = #twk;
        title = "Bhinneka Tunggal Ika dan Integritas";
        summary = "Makna semboyan Bhinneka Tunggal Ika, toleransi, serta nilai integritas dan BerAKHLAK bagi ASN.";
        body = "Semboyan Bhinneka Tunggal Ika berasal dari kitab Sutasoma karya Mpu Tantular pada masa Majapahit. Artinya “berbeda-beda tetapi tetap satu jua”. Semboyan ini tertulis pada pita yang dicengkeram Garuda Pancasila, sebagaimana diatur Pasal 36A UUD 1945.\n\nKeberagaman suku, agama, ras, dan budaya adalah kekayaan bangsa. Sikap yang diharapkan adalah toleransi, saling menghormati, dan menolak diskriminasi. Dalam soal TWK, pilihan yang tepat biasanya menunjukkan penghargaan terhadap perbedaan tanpa mengorbankan persatuan.\n\nIntegritas juga menjadi materi TWK. Integritas berarti konsisten antara pikiran, perkataan, dan perbuatan sesuai nilai moral dan aturan. ASN wajib menolak gratifikasi, menghindari konflik kepentingan, serta bersikap jujur dan bertanggung jawab.\n\nNilai dasar ASN dirumuskan dalam BerAKHLAK: Berorientasi Pelayanan, Akuntabel, Kompeten, Harmonis, Loyal, Adaptif, dan Kolaboratif. Hafalkan kepanjangannya karena sering muncul dalam soal.";
        tips = [
          "Ingat asal semboyan: kitab Sutasoma, Mpu Tantular.",
          "Hafalkan kepanjangan BerAKHLAK.",
          "Dalam kasus gratifikasi, jawaban terbaik adalah menolak dan melaporkan sesuai ketentuan.",
          "Pilih jawaban yang menunjukkan toleransi aktif, bukan sekadar diam.",
        ];
      },
      {
        id = 5;
        subtest = #tiu;
        title = "Kemampuan Verbal";
        summary = "Sinonim, antonim, analogi, dan penalaran logis (silogisme) untuk subtes TIU.";
        body = "Kemampuan verbal mengukur penguasaan kosakata dan logika bahasa. Jenis soal yang umum adalah sinonim (persamaan kata), antonim (lawan kata), analogi (hubungan kata), dan penalaran logis.\n\nUntuk sinonim dan antonim, perbanyak membaca dan gunakan KBBI. Perhatikan kata serapan dan istilah ilmiah seperti konklusi, ambigu, elaborasi, dan nirlaba. Jika ragu, coba masukkan pilihan jawaban ke dalam kalimat.\n\nPada soal analogi, tentukan dulu hubungan pasangan kata pertama, misalnya pelaku–objek (dokter : pasien), alat–fungsi (pena : menulis), atau sifat–benda (panas : api). Lalu cari pasangan pilihan dengan hubungan yang sama persis.\n\nPenalaran logis mencakup silogisme dan logika proposisi. Kuasai pola modus ponens, modus tollens, silogisme hipotetis, serta negasi pernyataan berkuantor: negasi “semua” adalah “ada/beberapa … tidak”.";
        tips = [
          "Rumuskan hubungan analogi dalam satu kalimat sebelum melihat pilihan.",
          "Untuk silogisme, gambar diagram Venn sederhana.",
          "Negasi “semua A adalah B” adalah “ada A yang bukan B”.",
          "Jangan terjebak pilihan yang terdengar benar tetapi tidak didukung premis.",
        ];
      },
      {
        id = 6;
        subtest = #tiu;
        title = "Kemampuan Numerik";
        summary = "Deret angka, aritmetika dasar, perbandingan, persentase, dan soal cerita.";
        body = "Kemampuan numerik menguji kecepatan dan ketepatan berhitung. Materinya meliputi deret angka, operasi bilangan, pecahan dan desimal, persentase, perbandingan, serta soal cerita seperti kecepatan, pekerjaan, dan untung-rugi.\n\nPada deret angka, cari pola selisih antarsuku. Jika selisihnya belum berpola, cari selisih tingkat kedua, pola perkalian, atau pola selang-seling (dua deret yang bergantian). Deret Fibonacci juga sering muncul.\n\nUntuk soal cerita, terjemahkan kalimat ke persamaan. Contoh: perbandingan berbalik nilai pada soal pekerjaan (jumlah pekerja × hari tetap), rumus jarak = kecepatan × waktu, dan harga jual = modal × (100% + untung%).\n\nLatih teknik hitung cepat, misalnya 25% = 1/4, 20% = 1/5, dan 12,5% = 1/8. Ubah desimal menjadi pecahan agar perhitungan lebih ringkas.";
        tips = [
          "Hafalkan pecahan setara persentase umum (1/4, 1/5, 1/8, 1/3).",
          "Coba substitusi pilihan jawaban jika persamaan terasa rumit.",
          "Pada deret, periksa selisih, rasio, lalu pola selang-seling.",
          "Lewati soal yang terlalu lama dan kembali di akhir waktu.",
        ];
      },
      {
        id = 7;
        subtest = #tiu;
        title = "Kemampuan Figural";
        summary = "Pola gambar, rotasi, serial huruf, dan penalaran ruang (spasial).";
        body = "Kemampuan figural mengukur penalaran visual dan spasial. Soal biasanya berupa serial gambar, analogi gambar, ketidaksamaan gambar, serta bentuk ruang seperti kubus dan jaring-jaring.\n\nPerhatikan unsur yang berubah pada setiap langkah: arah rotasi (searah atau berlawanan jarum jam), besar sudut (45°, 90°, 180°), jumlah unsur yang bertambah, warna yang berganti, atau posisi yang bergeser.\n\nSoal pola huruf dapat diselesaikan dengan mengubah huruf menjadi angka urutan alfabet (A=1, B=2, dan seterusnya), lalu mencari pola selisihnya seperti pada deret angka.\n\nUntuk soal kubus, ingat struktur kubus 3×3×3: terdapat 8 kubus sudut (3 sisi berwarna), 12 kubus rusuk (2 sisi), 6 kubus tengah sisi (1 sisi), dan 1 kubus inti (tanpa warna).";
        tips = [
          "Fokus pada satu unsur gambar dulu (misal arah), lalu unsur berikutnya.",
          "Ubah huruf menjadi angka urutan alfabet.",
          "Hafalkan pola kubus 3×3×3 (8, 12, 6, 1).",
          "Bayangkan rotasi langkah demi langkah, jangan langsung menebak.",
        ];
      },
      {
        id = 8;
        subtest = #tkp;
        title = "Pelayanan Publik";
        summary = "Sikap ASN dalam melayani masyarakat: ramah, cepat, adil, dan sesuai prosedur.";
        body = "Pelayanan publik adalah inti tugas ASN. Pelayanan yang baik bersifat ramah, cepat, tepat, transparan, adil, dan tidak diskriminatif. Masyarakat berhak memperoleh layanan sesuai standar tanpa pungutan di luar ketentuan.\n\nDalam soal TKP, jawaban dengan bobot tertinggi biasanya menunjukkan sikap proaktif membantu, tetap tenang menghadapi keluhan, mengutamakan kepentingan masyarakat, dan tetap berpegang pada prosedur.\n\nHindari pilihan yang menolak melayani, melempar tanggung jawab ke orang lain, atau melanggar aturan demi kepentingan tertentu. Kelompok rentan seperti lansia, penyandang disabilitas, dan ibu hamil patut mendapat perhatian khusus.\n\nSetiap pilihan TKP memiliki nilai 1 sampai 5. Tidak ada jawaban yang bernilai nol, sehingga semua soal sebaiknya dijawab.";
        tips = [
          "Pilih jawaban yang menyelesaikan masalah warga, bukan sekadar menenangkan.",
          "Tolak setiap bentuk imbalan di luar ketentuan.",
          "Utamakan keramahan dan solusi meskipun warga sedang marah.",
          "Jawab semua soal TKP karena tidak ada nilai nol.",
        ];
      },
      {
        id = 9;
        subtest = #tkp;
        title = "Profesionalisme dan Integritas Kerja";
        summary = "Tanggung jawab, disiplin, pengendalian diri, dan semangat berprestasi dalam bekerja.";
        body = "Profesionalisme berarti bekerja sesuai kompetensi, tanggung jawab, dan kode etik. ASN profesional disiplin waktu, menyelesaikan tugas tepat waktu, serta berani mengakui dan memperbaiki kesalahan.\n\nPengendalian diri tampak saat menghadapi kritik, tekanan, atau konflik. Sikap terbaik adalah tetap tenang, menerima masukan secara terbuka, dan menjadikannya bahan perbaikan, bukan membalas dengan emosi.\n\nSemangat berprestasi ditunjukkan dengan mengevaluasi kegagalan, terus belajar, dan mengembangkan kompetensi meskipun tanpa imbalan tambahan. Inisiatif yang baik disampaikan melalui jalur yang benar, misalnya mengusulkan perbaikan kepada atasan.\n\nIntegritas menuntut keberanian menolak perintah yang melanggar aturan dengan cara yang santun serta menjaga kerahasiaan data dan informasi.";
        tips = [
          "Jawaban terbaik biasanya menggabungkan tanggung jawab dan komunikasi.",
          "Pilih sikap mengakui kesalahan lalu memperbaikinya.",
          "Tolak perintah yang melanggar aturan secara sopan disertai penjelasan.",
          "Hindari pilihan yang emosional atau menyalahkan pihak lain.",
        ];
      },
      {
        id = 10;
        subtest = #tkp;
        title = "Jejaring Kerja dan Sosial Budaya";
        summary = "Kerja sama tim, membangun relasi, toleransi, dan adaptasi di lingkungan beragam.";
        body = "Jejaring kerja adalah kemampuan membangun dan memelihara hubungan kerja yang produktif, baik di dalam tim maupun lintas instansi. ASN diharapkan aktif berkomunikasi, mau berbagi pengetahuan, dan terbuka terhadap pendapat orang lain.\n\nDalam kerja tim, keputusan bersama perlu dihormati meskipun berbeda dengan pendapat pribadi. Perbedaan pendapat diselesaikan dengan musyawarah dan data, bukan dengan memaksakan kehendak.\n\nAspek sosial budaya menguji kemampuan beradaptasi dan bertoleransi di lingkungan yang beragam suku, agama, dan budaya. Sikap yang diharapkan adalah menghormati adat setempat, aktif dalam kegiatan sosial, dan menjaga netralitas, terutama dalam politik.\n\nPilihan bernilai tinggi menunjukkan keterlibatan aktif yang positif, bukan sekadar menghindari konflik.";
        tips = [
          "Pilih jawaban yang aktif membangun komunikasi.",
          "Hormati keputusan tim dan dukung pelaksanaannya.",
          "ASN wajib netral dalam politik praktis.",
          "Toleransi yang baik bersifat aktif: menghormati dan membantu.",
        ];
      },
      {
        id = 11;
        subtest = #tkp;
        title = "Teknologi Informasi dan Anti Radikalisme";
        summary = "Pemanfaatan TIK yang aman dan bijak, literasi digital, serta sikap menolak radikalisme.";
        body = "ASN dituntut adaptif terhadap teknologi informasi dan komunikasi. Sikap yang diharapkan adalah antusias mempelajari aplikasi baru, membantu rekan yang kesulitan, dan memanfaatkan teknologi untuk meningkatkan kualitas layanan.\n\nKeamanan informasi juga penting. Jangan membagikan kata sandi, waspadai email phishing, dan jaga kerahasiaan data pribadi masyarakat. Perangkat kantor digunakan untuk kepentingan dinas.\n\nLiterasi digital mencakup kebiasaan memeriksa kebenaran informasi sebelum menyebarkannya. Hoaks dapat memecah belah masyarakat, sehingga verifikasi melalui sumber resmi adalah langkah utama.\n\nAnti radikalisme berarti menolak paham yang ingin mengganti ideologi Pancasila atau menggunakan kekerasan. ASN perlu bersikap tegas menolak ajakan tersebut, tidak ikut menyebarkan, dan melaporkan kepada pihak berwenang bila diperlukan.";
        tips = [
          "Pilih sikap belajar dan berbagi saat ada teknologi baru.",
          "Laporkan email atau tautan mencurigakan ke tim TI.",
          "Verifikasi berita ke sumber resmi sebelum membagikan.",
          "Tolak tegas dan laporkan ajakan yang bertentangan dengan Pancasila.",
        ];
      },
    ];
  };

  // Static sample question bank: 30 TWK, 35 TIU, 45 TKP
  public func questions() : [Types.Question] {
    [
      // ===== TWK =====
      mc(1, #twk, "Pancasila disahkan sebagai dasar negara oleh PPKI pada tanggal …", ["1 Juni 1945", "22 Juni 1945", "17 Agustus 1945", "18 Agustus 1945", "29 Mei 1945"], #d, "PPKI mengesahkan UUD 1945 yang di dalam Pembukaannya memuat Pancasila pada 18 Agustus 1945, sehari setelah Proklamasi."),
      mc(2, #twk, "Sila keempat Pancasila dilambangkan dengan …", ["Bintang", "Rantai", "Pohon beringin", "Kepala banteng", "Padi dan kapas"], #d, "Kepala banteng melambangkan sila keempat karena banteng adalah hewan sosial yang suka berkumpul, sesuai makna musyawarah."),
      mc(3, #twk, "Penghapusan “tujuh kata” dalam rumusan sila pertama Piagam Jakarta dilakukan dengan pertimbangan utama …", ["Permintaan pemerintah Jepang", "Menjaga persatuan bangsa atas keberatan wakil dari Indonesia bagian timur", "Hasil pemungutan suara BPUPKI", "Usulan Sekutu", "Menyesuaikan dengan konstitusi negara lain"], #b, "Atas keberatan tokoh dari Indonesia bagian timur, PPKI pada 18 Agustus 1945 mengubah sila pertama menjadi “Ketuhanan Yang Maha Esa” demi persatuan."),
      mc(4, #twk, "Tokoh yang pertama kali mengemukakan istilah “Pancasila” dalam sidang BPUPKI pada 1 Juni 1945 adalah …", ["Mohammad Yamin", "Soepomo", "Ir. Soekarno", "Mohammad Hatta", "Ki Bagus Hadikusumo"], #c, "Ir. Soekarno menyampaikan pidato pada 1 Juni 1945 dan memperkenalkan nama Pancasila, sehingga tanggal itu ditetapkan sebagai Hari Lahir Pancasila."),
      mc(5, #twk, "UUD 1945 telah mengalami amandemen sebanyak …", ["Dua kali", "Tiga kali", "Empat kali", "Lima kali", "Enam kali"], #c, "Amandemen UUD 1945 dilakukan empat kali, yaitu pada tahun 1999, 2000, 2001, dan 2002."),
      mc(6, #twk, "“Negara Indonesia adalah negara hukum” tercantum dalam UUD 1945 …", ["Pasal 1 ayat (1)", "Pasal 1 ayat (2)", "Pasal 1 ayat (3)", "Pasal 27 ayat (1)", "Pasal 28D ayat (1)"], #c, "Pasal 1 ayat (3) UUD 1945 hasil amandemen ketiga menegaskan bahwa Indonesia adalah negara hukum."),
      mc(7, #twk, "Menurut Pasal 1 ayat (2) UUD 1945, kedaulatan berada di tangan …", ["MPR", "Presiden", "Rakyat dan dilaksanakan menurut Undang-Undang Dasar", "DPR", "Partai politik"], #c, "Pasal 1 ayat (2) berbunyi: kedaulatan berada di tangan rakyat dan dilaksanakan menurut Undang-Undang Dasar."),
      mc(8, #twk, "Lembaga negara yang berwenang mengubah dan menetapkan Undang-Undang Dasar adalah …", ["DPR", "MPR", "Presiden", "Mahkamah Konstitusi", "DPD"], #b, "Pasal 3 ayat (1) UUD 1945 menyatakan MPR berwenang mengubah dan menetapkan Undang-Undang Dasar."),
      mc(9, #twk, "Lembaga yang berwenang menguji undang-undang terhadap UUD 1945 adalah …", ["Mahkamah Agung", "Komisi Yudisial", "Mahkamah Konstitusi", "DPR", "BPK"], #c, "Pasal 24C ayat (1) memberi kewenangan kepada Mahkamah Konstitusi untuk menguji undang-undang terhadap UUD. Mahkamah Agung menguji peraturan di bawah undang-undang."),
      mc(10, #twk, "Hak dan kewajiban warga negara untuk ikut serta dalam upaya pembelaan negara diatur dalam UUD 1945 …", ["Pasal 27 ayat (1)", "Pasal 27 ayat (2)", "Pasal 27 ayat (3)", "Pasal 28", "Pasal 31 ayat (1)"], #c, "Pasal 27 ayat (3): setiap warga negara berhak dan wajib ikut serta dalam upaya pembelaan negara."),
      mc(11, #twk, "Semboyan Bhinneka Tunggal Ika diambil dari kitab …", ["Negarakertagama karya Mpu Prapanca", "Sutasoma karya Mpu Tantular", "Arjunawiwaha karya Mpu Kanwa", "Pararaton", "Bharatayudha karya Mpu Sedah"], #b, "Bhinneka Tunggal Ika berasal dari kitab Sutasoma karya Mpu Tantular pada masa Kerajaan Majapahit."),
      mc(12, #twk, "Ikrar Sumpah Pemuda dihasilkan dalam …", ["Kongres Pemuda I tahun 1926", "Kongres Pemuda II tahun 1928", "Sidang BPUPKI tahun 1945", "Kongres Budi Utomo tahun 1908", "Konferensi Meja Bundar tahun 1949"], #b, "Sumpah Pemuda diikrarkan pada 28 Oktober 1928 dalam Kongres Pemuda II di Batavia."),
      mc(13, #twk, "Tanggal berdirinya Budi Utomo yang diperingati sebagai Hari Kebangkitan Nasional adalah …", ["20 Mei 1908", "28 Oktober 1928", "10 November 1945", "1 Juni 1945", "2 Mei 1889"], #a, "Budi Utomo berdiri pada 20 Mei 1908 dan tanggal tersebut diperingati sebagai Hari Kebangkitan Nasional."),
      mc(14, #twk, "Deklarasi Djuanda tahun 1957 penting bagi Indonesia karena …", ["Menetapkan ibu kota negara", "Menegaskan Indonesia sebagai negara kepulauan yang wilayah lautnya menyatu", "Membentuk TNI", "Mengakhiri agresi militer Belanda", "Menetapkan bahasa Indonesia sebagai bahasa negara"], #b, "Deklarasi Djuanda menyatakan laut di antara pulau-pulau Indonesia adalah bagian wilayah NKRI, menjadi dasar wawasan nusantara dan konsep negara kepulauan."),
      mc(15, #twk, "Menurut Pasal 1 ayat (1) UUD 1945, Negara Indonesia ialah …", ["Negara federal berbentuk republik", "Negara kesatuan berbentuk kerajaan", "Negara kesatuan berbentuk republik", "Negara serikat", "Negara persemakmuran"], #c, "Pasal 1 ayat (1): Negara Indonesia ialah Negara Kesatuan yang berbentuk Republik."),
      mc(16, #twk, "Ketentuan bahwa bentuk Negara Kesatuan Republik Indonesia tidak dapat diubah tercantum dalam …", ["Pasal 1 ayat (1)", "Pasal 18 ayat (1)", "Pasal 25A", "Pasal 37 ayat (5)", "Pasal 30 ayat (1)"], #d, "Pasal 37 ayat (5) UUD 1945 menyatakan khusus mengenai bentuk NKRI tidak dapat dilakukan perubahan."),
      mc(17, #twk, "Sikap yang mencerminkan pengamalan sila ketiga Pancasila adalah …", ["Beribadah tepat waktu", "Mengutamakan kepentingan bangsa di atas kepentingan pribadi dan golongan", "Memutuskan sesuatu melalui musyawarah", "Membayar pajak tepat waktu", "Menghormati hak asasi orang lain"], #b, "Sila ketiga “Persatuan Indonesia” menekankan persatuan dan kepentingan bangsa di atas kepentingan pribadi atau golongan."),
      mc(18, #twk, "Membantu korban bencana tanpa membedakan suku dan agama merupakan pengamalan sila …", ["Pertama", "Kedua", "Ketiga", "Keempat", "Kelima"], #b, "Sila kedua “Kemanusiaan yang adil dan beradab” mengajarkan kepedulian dan perlakuan yang sama terhadap sesama manusia."),
      mc(19, #twk, "Contoh bela negara non-fisik yang tepat bagi seorang pelajar adalah …", ["Mengikuti wajib militer", "Belajar dengan tekun dan berprestasi", "Ikut bertempur di perbatasan", "Membeli senjata", "Menghindari kegiatan sekolah"], #b, "Bela negara non-fisik dilakukan sesuai peran masing-masing; bagi pelajar, belajar tekun dan berprestasi adalah wujud nyata bela negara."),
      mc(20, #twk, "Lembaga yang bertugas memeriksa pengelolaan dan tanggung jawab tentang keuangan negara adalah …", ["KPK", "BPK", "Bank Indonesia", "Kementerian Keuangan", "Ombudsman"], #b, "Pasal 23E UUD 1945 menyatakan pemeriksaan pengelolaan dan tanggung jawab keuangan negara dilakukan oleh Badan Pemeriksa Keuangan."),
      mc(21, #twk, "Menurut Pasal 7 UUD 1945, Presiden dan Wakil Presiden memegang jabatan selama …", ["4 tahun dan dapat dipilih kembali tanpa batas", "5 tahun dan sesudahnya dapat dipilih kembali dalam jabatan yang sama hanya untuk satu kali masa jabatan", "5 tahun tanpa dapat dipilih kembali", "6 tahun untuk satu kali masa jabatan", "Seumur hidup"], #b, "Pasal 7 hasil amandemen membatasi masa jabatan presiden 5 tahun dan hanya dapat dipilih kembali satu kali dalam jabatan yang sama."),
      mc(22, #twk, "Lambang negara Garuda Pancasila dengan semboyan Bhinneka Tunggal Ika diatur dalam UUD 1945 …", ["Pasal 35", "Pasal 36", "Pasal 36A", "Pasal 36B", "Pasal 36C"], #c, "Pasal 35 mengatur bendera, Pasal 36 bahasa negara, Pasal 36A lambang negara, dan Pasal 36B lagu kebangsaan."),
      mc(23, #twk, "Seorang ASN ditawari hadiah oleh rekanan yang sedang mengikuti pengadaan di kantornya. Sikap yang menunjukkan integritas adalah …", ["Menerima karena tidak diminta", "Menerima lalu membagikannya kepada rekan kerja", "Menolak dan melaporkan sesuai ketentuan gratifikasi", "Menerima setelah pengadaan selesai", "Meminta hadiah diantar ke rumah"], #c, "Hadiah dari pihak yang berkepentingan merupakan gratifikasi yang wajib ditolak dan dilaporkan. Integritas berarti konsisten menaati aturan dan nilai kejujuran."),
      mc(24, #twk, "Huruf “H” dalam nilai dasar ASN BerAKHLAK merupakan singkatan dari …", ["Hormat", "Handal", "Harmonis", "Hemat", "Humanis"], #c, "BerAKHLAK: Berorientasi Pelayanan, Akuntabel, Kompeten, Harmonis, Loyal, Adaptif, dan Kolaboratif."),
      mc(25, #twk, "Tokoh yang mengetik naskah Proklamasi Kemerdekaan Indonesia adalah …", ["Sukarni", "Sayuti Melik", "Ahmad Soebardjo", "B.M. Diah", "Chairul Saleh"], #b, "Naskah Proklamasi ditulis tangan oleh Soekarno, kemudian diketik oleh Sayuti Melik dengan beberapa perubahan."),
      mc(26, #twk, "Tujuan golongan muda membawa Soekarno dan Hatta ke Rengasdengklok adalah …", ["Melindungi keduanya dari Sekutu", "Mendesak agar proklamasi segera dilaksanakan tanpa campur tangan Jepang", "Merumuskan dasar negara", "Membentuk PPKI", "Menyusun kabinet pertama"], #b, "Golongan muda ingin proklamasi dilakukan secepatnya tanpa pengaruh Jepang setelah Jepang menyerah kepada Sekutu."),
      mc(27, #twk, "Usaha pertahanan dan keamanan negara menurut Pasal 30 ayat (2) UUD 1945 dilaksanakan melalui …", ["Sistem pertahanan militer murni", "Sistem pertahanan dan keamanan rakyat semesta", "Sistem pertahanan kolektif", "Sistem keamanan regional", "Sistem pertahanan berbasis aliansi"], #b, "Pasal 30 ayat (2): usaha pertahanan dan keamanan negara dilaksanakan melalui sistem pertahanan dan keamanan rakyat semesta, dengan TNI dan Polri sebagai kekuatan utama dan rakyat sebagai kekuatan pendukung."),
      mc(28, #twk, "Pancasila sebagai ideologi terbuka berarti …", ["Nilai dasarnya dapat diganti sesuai keinginan penguasa", "Nilai dasarnya tetap, tetapi nilai instrumental dan praksisnya dapat dikembangkan sesuai perkembangan zaman", "Pancasila dapat digantikan ideologi lain", "Pancasila hanya berlaku untuk kalangan tertentu", "Pancasila tidak perlu diamalkan"], #b, "Ideologi terbuka mempertahankan nilai dasar yang tetap, sedangkan penerapannya dapat menyesuaikan dinamika masyarakat."),
      mc(29, #twk, "Ketentuan bahwa pemerintahan daerah menjalankan otonomi seluas-luasnya, kecuali urusan yang ditentukan sebagai urusan Pemerintah Pusat, tercantum dalam …", ["Pasal 18 ayat (1)", "Pasal 18 ayat (5)", "Pasal 18A", "Pasal 18B", "Pasal 22D"], #b, "Pasal 18 ayat (5) UUD 1945 mengatur asas otonomi seluas-luasnya bagi pemerintahan daerah."),
      mc(30, #twk, "Tujuan negara Indonesia seperti “memajukan kesejahteraan umum” dan “mencerdaskan kehidupan bangsa” tercantum dalam Pembukaan UUD 1945 alinea …", ["Pertama", "Kedua", "Ketiga", "Keempat", "Penutup Batang Tubuh"], #d, "Alinea keempat Pembukaan UUD 1945 memuat tujuan negara, bentuk negara, dan rumusan dasar negara Pancasila."),

      // ===== TIU =====
      mc(31, #tiu, "Sinonim kata KONKLUSI adalah …", ["Pendahuluan", "Kesimpulan", "Hipotesis", "Pertanyaan", "Pembahasan"], #b, "Konklusi berarti kesimpulan atau hasil akhir dari suatu pemikiran."),
      mc(32, #tiu, "Sinonim kata AMBIGU adalah …", ["Jelas", "Bermakna ganda", "Tegas", "Singkat", "Rancu ejaan"], #b, "Ambigu berarti bermakna lebih dari satu sehingga menimbulkan keraguan tafsir."),
      mc(33, #tiu, "Sinonim kata NIRLABA adalah …", ["Merugi", "Bangkrut", "Tidak mencari keuntungan", "Bebas pajak", "Milik negara"], #c, "Nir berarti tidak/tanpa dan laba berarti keuntungan; nirlaba berarti tidak bertujuan mencari keuntungan."),
      mc(34, #tiu, "Sinonim kata ELABORASI adalah …", ["Peringkasan", "Penjabaran secara rinci", "Penolakan", "Pengurangan", "Perayaan"], #b, "Elaborasi berarti penggarapan atau penjabaran sesuatu secara tekun, cermat, dan rinci."),
      mc(35, #tiu, "Antonim kata PROGRESIF adalah …", ["Maju", "Modern", "Kolot", "Cepat", "Agresif"], #c, "Progresif berarti ke arah kemajuan; lawannya adalah kolot atau konservatif."),
      mc(36, #tiu, "Antonim kata ABSTRAK adalah …", ["Konkret", "Semu", "Maya", "Teoretis", "Rumit"], #a, "Abstrak berarti tidak berwujud; lawannya konkret, yaitu nyata dan berwujud."),
      mc(37, #tiu, "Antonim kata FIKTIF adalah …", ["Khayalan", "Rekaan", "Faktual", "Imajinatif", "Fantasi"], #c, "Fiktif berarti rekaan atau tidak nyata; lawannya faktual, yaitu berdasarkan kenyataan."),
      mc(38, #tiu, "DOKTER : PASIEN = … : …", ["Guru : Murid", "Pilot : Pesawat", "Petani : Sawah", "Hakim : Palu", "Penulis : Buku"], #a, "Hubungannya pelaku dan orang yang dilayani. Dokter melayani pasien sebagaimana guru melayani (mengajar) murid."),
      mc(39, #tiu, "PANAS : API = … : …", ["Basah : Kering", "Dingin : Es", "Terang : Gelap", "Angin : Topan", "Air : Hujan"], #b, "Panas adalah sifat api; dingin adalah sifat es. Hubungannya sifat dan benda yang memilikinya."),
      mc(40, #tiu, "PENA : MENULIS = … : …", ["Buku : Membaca", "Gunting : Memotong", "Mata : Melihat", "Kertas : Melipat", "Jalan : Berlari"], #b, "Pena adalah alat untuk menulis; gunting adalah alat untuk memotong. Hubungannya alat dan fungsinya. Mata adalah organ, bukan alat buatan."),
      mc(41, #tiu, "Semua pegawai wajib mengikuti apel pagi. Budi adalah pegawai. Kesimpulan yang tepat adalah …", ["Budi tidak wajib mengikuti apel pagi", "Budi wajib mengikuti apel pagi", "Sebagian pegawai tidak mengikuti apel", "Budi kadang mengikuti apel pagi", "Tidak dapat disimpulkan"], #b, "Karena semua pegawai wajib apel dan Budi termasuk pegawai, maka Budi wajib mengikuti apel pagi (silogisme kategoris)."),
      mc(42, #tiu, "Jika hujan turun, maka jalan basah. Jalan tidak basah. Kesimpulan yang tepat adalah …", ["Hujan turun", "Jalan kering karena panas", "Hujan tidak turun", "Mungkin hujan turun", "Jalan basah"], #c, "Pola modus tollens: jika p maka q; bukan q; maka bukan p. Jadi hujan tidak turun."),
      mc(43, #tiu, "Semua peserta yang lulus SKD mengikuti SKB. Sebagian peserta dari Bandung lulus SKD. Kesimpulan yang tepat adalah …", ["Semua peserta dari Bandung mengikuti SKB", "Sebagian peserta dari Bandung mengikuti SKB", "Tidak ada peserta dari Bandung yang mengikuti SKB", "Semua peserta SKB berasal dari Bandung", "Sebagian peserta dari Bandung tidak mengikuti SKD"], #b, "Peserta Bandung yang lulus SKD pasti mengikuti SKB, sehingga sebagian peserta dari Bandung mengikuti SKB."),
      mc(44, #tiu, "Jika Ani rajin belajar, maka ia lulus ujian. Jika Ani lulus ujian, maka ia bahagia. Kesimpulan yang tepat adalah …", ["Jika Ani bahagia, maka ia rajin belajar", "Jika Ani tidak rajin belajar, maka ia tidak bahagia", "Jika Ani rajin belajar, maka ia bahagia", "Ani lulus ujian", "Ani tidak bahagia"], #c, "Silogisme hipotetis: jika p maka q, jika q maka r; maka jika p maka r."),
      mc(45, #tiu, "Negasi dari pernyataan “Semua siswa hadir di kelas” adalah …", ["Semua siswa tidak hadir di kelas", "Tidak ada siswa yang hadir", "Ada siswa yang tidak hadir di kelas", "Beberapa siswa hadir di kelas", "Semua siswa hadir di luar kelas"], #c, "Negasi pernyataan berkuantor universal “semua” adalah “ada/beberapa … tidak”."),
      mc(46, #tiu, "Bilangan berikutnya dari deret 2, 5, 10, 17, 26, … adalah …", ["35", "36", "37", "38", "39"], #c, "Selisihnya 3, 5, 7, 9 (bilangan ganjil berurutan). Selisih berikutnya 11, sehingga 26 + 11 = 37."),
      mc(47, #tiu, "Bilangan berikutnya dari deret 3, 6, 12, 24, … adalah …", ["30", "36", "42", "48", "52"], #d, "Setiap suku dikalikan 2, sehingga 24 × 2 = 48."),
      mc(48, #tiu, "Bilangan berikutnya dari deret 1, 1, 2, 3, 5, 8, … adalah …", ["10", "11", "12", "13", "14"], #d, "Deret Fibonacci: setiap suku adalah jumlah dua suku sebelumnya, 5 + 8 = 13."),
      mc(49, #tiu, "Bilangan berikutnya dari deret 100, 95, 85, 70, … adalah …", ["45", "50", "55", "60", "65"], #b, "Selisihnya berkurang 5, 10, 15, sehingga berikutnya dikurangi 20: 70 − 20 = 50."),
      mc(50, #tiu, "Bilangan berikutnya dari deret 2, 4, 3, 6, 5, 10, … adalah …", ["8", "9", "11", "12", "20"], #b, "Polanya bergantian ×2 lalu −1: 2×2=4, 4−1=3, 3×2=6, 6−1=5, 5×2=10, 10−1=9."),
      mc(51, #tiu, "25% dari 480 adalah …", ["100", "110", "120", "125", "140"], #c, "25% = 1/4, sehingga 480 ÷ 4 = 120."),
      mc(52, #tiu, "Hasil dari 0,25 × 0,4 + 1/5 adalah …", ["0,1", "0,2", "0,3", "0,4", "0,5"], #c, "0,25 × 0,4 = 0,1 dan 1/5 = 0,2. Jadi 0,1 + 0,2 = 0,3."),
      mc(53, #tiu, "Hasil dari √144 + 3² adalah …", ["18", "19", "20", "21", "24"], #d, "√144 = 12 dan 3² = 9, sehingga 12 + 9 = 21."),
      mc(54, #tiu, "Sebuah barang seharga Rp200.000 mendapat diskon 15%. Harga yang harus dibayar adalah …", ["Rp160.000", "Rp165.000", "Rp170.000", "Rp175.000", "Rp185.000"], #c, "Diskon 15% × Rp200.000 = Rp30.000, sehingga harga bayar Rp200.000 − Rp30.000 = Rp170.000."),
      mc(55, #tiu, "Suatu pekerjaan dapat diselesaikan 6 orang dalam 12 hari. Jika dikerjakan 9 orang dengan kemampuan sama, pekerjaan selesai dalam …", ["6 hari", "7 hari", "8 hari", "9 hari", "18 hari"], #c, "Perbandingan berbalik nilai: 6 × 12 = 72 hari-orang, sehingga 72 ÷ 9 = 8 hari."),
      mc(56, #tiu, "Sebuah mobil melaju dengan kecepatan rata-rata 60 km/jam untuk menempuh jarak 150 km. Waktu yang diperlukan adalah …", ["2 jam", "2 jam 15 menit", "2 jam 30 menit", "2 jam 45 menit", "3 jam"], #c, "Waktu = jarak ÷ kecepatan = 150 ÷ 60 = 2,5 jam = 2 jam 30 menit."),
      mc(57, #tiu, "Rata-rata lima bilangan adalah 12. Jika ditambah satu bilangan, rata-ratanya menjadi 13. Bilangan yang ditambahkan adalah …", ["13", "15", "16", "18", "20"], #d, "Jumlah awal 5 × 12 = 60; jumlah baru 6 × 13 = 78. Bilangan tambahan = 78 − 60 = 18."),
      mc(58, #tiu, "Perbandingan umur A dan B adalah 3 : 5. Jika jumlah umur mereka 48 tahun, umur A adalah …", ["15 tahun", "18 tahun", "20 tahun", "24 tahun", "30 tahun"], #b, "Umur A = 3/8 × 48 = 18 tahun."),
      mc(59, #tiu, "Jika x + 2y = 10 dan x − y = 1, maka nilai x × y adalah …", ["8", "10", "12", "14", "15"], #c, "Kurangkan kedua persamaan: 3y = 9, maka y = 3 dan x = 4. Jadi x × y = 12."),
      mc(60, #tiu, "Pedagang membeli barang seharga Rp500.000 dan menjualnya dengan keuntungan 20%. Harga jualnya adalah …", ["Rp520.000", "Rp550.000", "Rp580.000", "Rp600.000", "Rp620.000"], #d, "Harga jual = modal × 120% = Rp500.000 × 1,2 = Rp600.000."),
      mc(61, #tiu, "Huruf berikutnya dari pola A, C, E, G, … adalah …", ["H", "I", "J", "K", "L"], #b, "Polanya melompati satu huruf (+2): A(1), C(3), E(5), G(7), I(9)."),
      mc(62, #tiu, "Huruf berikutnya dari pola B, D, G, K, … adalah …", ["N", "O", "P", "Q", "R"], #c, "Dalam angka: 2, 4, 7, 11; selisih 2, 3, 4, sehingga berikutnya +5 = 16, yaitu huruf P."),
      mc(63, #tiu, "Sebuah gambar panah awalnya menghadap ke atas. Setiap langkah, panah diputar 90° searah jarum jam. Setelah tiga langkah, panah menghadap ke …", ["Atas", "Kanan", "Bawah", "Kiri", "Serong kanan atas"], #d, "Atas → kanan (langkah 1) → bawah (langkah 2) → kiri (langkah 3)."),
      mc(64, #tiu, "Gambar pertama berisi 1 titik, gambar kedua 3 titik, gambar ketiga 6 titik, dan gambar keempat 10 titik yang tersusun membentuk segitiga. Banyak titik pada gambar kelima adalah …", ["12", "13", "14", "15", "16"], #d, "Pola bilangan segitiga: selisih bertambah 2, 3, 4, sehingga berikutnya 10 + 5 = 15."),
      mc(65, #tiu, "Sebuah kubus dicat seluruh permukaannya, lalu dipotong menjadi 27 kubus kecil yang sama besar. Banyak kubus kecil yang tepat dua sisinya berwarna adalah …", ["6", "8", "12", "18", "24"], #c, "Kubus 3×3×3 memiliki 12 rusuk dan setiap rusuk memuat 1 kubus kecil dengan tepat dua sisi berwarna, jadi 12."),

      // ===== TKP =====
      tkp(66, "Lima menit sebelum jam layanan berakhir, seorang warga datang dengan berkas lengkap untuk mengurus dokumen. Sikap Anda …", [
        ("Menolak dan memintanya kembali besok", 1),
        ("Melayani dengan ramah dan menyelesaikannya sesuai prosedur", 5),
        ("Melayani tetapi dengan tergesa-gesa", 3),
        ("Meminta rekan lain yang melayaninya", 2),
        ("Menerima berkas dan berjanji menyelesaikannya besok pagi", 4),
      ], "Warga masih datang dalam jam layanan dan berkasnya lengkap, sehingga ASN berorientasi pelayanan tetap melayani dengan baik hingga tuntas."),
      tkp(67, "Seorang warga marah-marah karena antrean layanan sangat lama. Sikap Anda …", [
        ("Membalas dengan nada tinggi agar ia diam", 1),
        ("Diam saja dan melanjutkan pekerjaan", 2),
        ("Memanggil petugas keamanan", 3),
        ("Menjelaskan bahwa antrean berlaku untuk semua orang", 4),
        ("Mendengarkan dengan tenang, meminta maaf, menjelaskan kondisi, dan membantu sesuai aturan", 5),
      ], "Menghadapi keluhan dengan empati, penjelasan, dan solusi menunjukkan pengendalian diri dan pelayanan prima."),
      tkp(68, "Seorang pemohon memberikan amplop berisi uang agar urusannya dipercepat. Sikap Anda …", [
        ("Menerima karena ia memberi secara sukarela", 1),
        ("Menolak dengan sopan dan menjelaskan bahwa layanan diproses sesuai prosedur tanpa biaya tambahan", 5),
        ("Menolak dengan marah di depan pemohon lain", 3),
        ("Menerima lalu menyumbangkannya", 2),
        ("Menolak dan memproses sesuai urutan tanpa memberi penjelasan", 4),
      ], "Pemberian semacam itu adalah gratifikasi. Menolak dengan santun sekaligus mengedukasi pemohon merupakan sikap paling tepat."),
      tkp(69, "Seorang lansia kesulitan mengisi formulir layanan daring di kantor Anda. Sikap Anda …", [
        ("Memintanya kembali bersama anggota keluarga", 3),
        ("Menyuruhnya belajar menggunakan aplikasi terlebih dahulu", 1),
        ("Memberikan brosur panduan pengisian", 4),
        ("Membimbing dan membantunya mengisi formulir hingga selesai", 5),
        ("Mengarahkannya ke loket lain", 2),
      ], "Kelompok rentan perlu dibantu secara langsung agar memperoleh layanan yang setara."),
      tkp(70, "Atasan memberi tugas mendadak saat pekerjaan Anda sebelumnya belum selesai. Sikap Anda …", [
        ("Menolak karena masih ada pekerjaan lain", 1),
        ("Mengerjakan tugas baru dan meninggalkan pekerjaan lama tanpa memberi tahu", 2),
        ("Meminta rekan mengerjakan pekerjaan lama", 3),
        ("Menyusun prioritas dan mengomunikasikan tenggat yang realistis kepada atasan", 5),
        ("Lembur mengerjakan keduanya tanpa koordinasi", 4),
      ], "Manajemen prioritas disertai komunikasi dengan atasan memastikan kedua tugas tertangani dengan baik."),
      tkp(71, "Anda menyadari ada kesalahan input data pada laporan yang sudah dikirim ke atasan. Sikap Anda …", [
        ("Segera mengakui, memperbaiki, dan melaporkannya kepada atasan", 5),
        ("Diam saja dan berharap tidak ketahuan", 1),
        ("Memperbaiki diam-diam tanpa memberi tahu", 3),
        ("Menyalahkan sistem yang bermasalah", 2),
        ("Menunggu atasan bertanya lalu mengakuinya", 4),
      ], "Tanggung jawab dan kejujuran ditunjukkan dengan mengakui kesalahan dan segera memperbaikinya secara terbuka."),
      tkp(72, "Rekan kerja Anda sering terlambat sehingga sebagian pekerjaannya dibebankan kepada Anda. Sikap Anda …", [
        ("Ikut datang terlambat", 1),
        ("Menyindirnya di grup kantor", 2),
        ("Tetap mengerjakan tanpa berkomentar", 3),
        ("Melaporkannya langsung kepada atasan", 4),
        ("Membicarakannya secara baik-baik dan pribadi dengan rekan tersebut", 5),
      ], "Komunikasi langsung yang santun adalah langkah pertama terbaik untuk menyelesaikan masalah kerja sama."),
      tkp(73, "Anda baru ditempatkan di unit kerja baru dengan rekan-rekan yang belum Anda kenal. Sikap Anda …", [
        ("Bergaul hanya dengan rekan yang berasal dari daerah yang sama", 1),
        ("Aktif memperkenalkan diri dan menjalin komunikasi dengan semua rekan", 5),
        ("Menunggu rekan menyapa lebih dulu", 2),
        ("Berinteraksi hanya bila ada keperluan pekerjaan", 3),
        ("Menanyakan karakter rekan-rekan kepada atasan", 4),
      ], "Membangun jejaring kerja membutuhkan inisiatif untuk berkomunikasi secara terbuka dengan semua rekan."),
      tkp(74, "Dalam rapat tim terjadi perbedaan pendapat yang tajam tentang cara menyelesaikan program. Sikap Anda …", [
        ("Menyerahkan keputusan sepenuhnya kepada atasan", 4),
        ("Mempertahankan pendapat sendiri", 2),
        ("Keluar dari rapat", 1),
        ("Mendengarkan semua pendapat dan mencari titik temu berdasarkan data", 5),
        ("Mengikuti suara terbanyak tanpa diskusi", 3),
      ], "Musyawarah berbasis data menghasilkan keputusan terbaik dan menjaga keharmonisan tim."),
      tkp(75, "Anda ditugaskan ke daerah yang budayanya sangat berbeda dengan daerah asal Anda. Sikap Anda …", [
        ("Meminta dipindahkan", 1),
        ("Tetap membawa kebiasaan sendiri", 2),
        ("Berinteraksi dengan warga seperlunya", 3),
        ("Belajar bahasa daerah bila ada waktu luang", 4),
        ("Mempelajari dan menghormati adat setempat serta aktif beradaptasi", 5),
      ], "Adaptasi aktif dan penghormatan terhadap budaya lokal memudahkan pelaksanaan tugas dan diterima masyarakat."),
      tkp(76, "Rekan kerja Anda yang berbeda agama akan merayakan hari besar keagamaannya, padahal jadwalnya bertepatan dengan piket kantor. Sikap Anda …", [
        ("Menawarkan diri menggantikan piketnya dan mengucapkan selamat", 5),
        ("Membiarkannya mengatur sendiri", 2),
        ("Menyarankannya bertukar jadwal dengan orang lain", 3),
        ("Mengucapkan selamat saja", 4),
        ("Mengingatkan bahwa piket adalah kewajiban", 1),
      ], "Toleransi aktif ditunjukkan dengan menghormati dan membantu rekan menjalankan ibadahnya."),
      tkp(77, "Di grup percakapan kantor ada rekan yang mengirim candaan bernada SARA. Sikap Anda …", [
        ("Ikut tertawa agar suasana cair", 1),
        ("Diam saja", 3),
        ("Keluar dari grup", 2),
        ("Menegur dengan sopan dan mengingatkan pentingnya menjaga toleransi", 5),
        ("Melaporkan kepada admin grup", 4),
      ], "Candaan SARA dapat memecah belah. Menegur dengan santun menjaga keharmonisan tanpa memperkeruh suasana."),
      tkp(78, "Kantor Anda menerapkan aplikasi baru untuk administrasi persuratan. Sikap Anda …", [
        ("Tetap menggunakan cara manual", 1),
        ("Meminta rekan mengoperasikannya untuk Anda", 2),
        ("Menggunakannya bila diwajibkan", 3),
        ("Menunggu pelatihan resmi", 4),
        ("Mempelajarinya dengan antusias dan membantu rekan yang kesulitan", 5),
      ], "ASN adaptif mempelajari teknologi baru secara proaktif dan berbagi pengetahuan dengan rekan."),
      tkp(79, "Anda menerima email yang mengatasnamakan tim TI dan meminta kata sandi akun kantor Anda. Sikap Anda …", [
        ("Tidak mengeklik tautan dan melaporkannya kepada tim TI resmi", 5),
        ("Mengeklik tautan untuk memeriksa", 1),
        ("Menghapus email tersebut", 4),
        ("Meneruskannya ke rekan untuk ditanyakan", 2),
        ("Membalas email untuk menanyakan identitas pengirim", 3),
      ], "Email semacam ini berpotensi phishing. Melaporkan ke tim TI melindungi akun Anda dan rekan lain."),
      tkp(80, "Seorang rekan meminta data pribadi warga dari sistem untuk kepentingan pribadinya. Sikap Anda …", [
        ("Memberikannya karena ia rekan dekat", 1),
        ("Memberikan sebagian data saja", 2),
        ("Berpura-pura lupa kata sandi", 3),
        ("Menanyakan kepada atasan terlebih dahulu", 4),
        ("Menolak dan menjelaskan bahwa data warga wajib dijaga kerahasiaannya", 5),
      ], "Data pribadi masyarakat dilindungi dan hanya digunakan untuk kepentingan dinas."),
      tkp(81, "Seorang teman menyebarkan ajakan menolak Pancasila sebagai dasar negara di media sosial. Sikap Anda …", [
        ("Ikut membagikannya", 1),
        ("Mengabaikannya", 2),
        ("Berhenti mengikuti akunnya", 3),
        ("Mendiskusikannya dengan teman lain", 4),
        ("Mengingatkannya dengan argumen yang baik dan melaporkan bila tetap berlanjut", 5),
      ], "Sikap anti radikalisme berarti menolak paham yang bertentangan dengan Pancasila secara aktif dan bijak."),
      tkp(82, "Anda menerima pesan berantai tentang kebijakan pemerintah yang belum jelas kebenarannya. Sikap Anda …", [
        ("Langsung menyebarkannya agar orang lain tahu", 1),
        ("Menyebarkan dengan catatan “belum tentu benar”", 2),
        ("Menanyakan kebenarannya di grup", 3),
        ("Menyimpannya saja", 4),
        ("Memeriksa kebenarannya melalui sumber resmi sebelum menyikapinya", 5),
      ], "Literasi digital menuntut verifikasi informasi agar tidak ikut menyebarkan hoaks."),
      tkp(83, "Target kinerja Anda tahun ini tidak tercapai. Sikap Anda …", [
        ("Mengevaluasi penyebabnya dan menyusun rencana perbaikan", 5),
        ("Menyalahkan keadaan", 1),
        ("Pasrah menerima", 2),
        ("Meminta target diturunkan", 3),
        ("Bekerja lebih keras tanpa evaluasi", 4),
      ], "Semangat berprestasi ditunjukkan dengan belajar dari kegagalan dan memperbaiki strategi."),
      tkp(84, "Ada kesempatan pelatihan peningkatan kompetensi di luar jam kerja tanpa tunjangan tambahan. Sikap Anda …", [
        ("Mengikuti tetapi tidak serius", 1),
        ("Menolak karena tidak ada tunjangan", 2),
        ("Mengikuti bila diwajibkan", 3),
        ("Mengikuti bila mendapat sertifikat", 4),
        ("Mengikuti dengan sungguh-sungguh karena bermanfaat bagi kompetensi", 5),
      ], "Pengembangan diri adalah kebutuhan ASN profesional, bukan semata-mata karena imbalan."),
      tkp(85, "Atasan mengkritik hasil kerja Anda di depan rekan-rekan. Sikap Anda …", [
        ("Membalas dan membela diri dengan emosi", 1),
        ("Bercerita kepada rekan sambil menjelekkan atasan", 2),
        ("Diam tetapi merasa kesal", 3),
        ("Menerima dengan tenang dan menjadikannya bahan perbaikan", 5),
        ("Mengklarifikasi kepada atasan secara pribadi setelah rapat", 4),
      ], "Pengendalian diri dan keterbukaan terhadap kritik menunjukkan kedewasaan profesional."),
      tkp(86, "Beban kerja Anda sedang tinggi sehingga Anda merasa tertekan. Sikap Anda …", [
        ("Marah-marah kepada rekan", 1),
        ("Mengambil izin sakit", 2),
        ("Bekerja sambil mengeluh", 3),
        ("Meminta bantuan rekan", 4),
        ("Mengatur waktu, menentukan prioritas, dan tetap tenang", 5),
      ], "Kemampuan mengelola tekanan dengan manajemen waktu menunjukkan profesionalisme."),
      tkp(87, "Anda menilai prosedur layanan di unit Anda terlalu berbelit. Sikap Anda …", [
        ("Mengeluhkannya di media sosial", 1),
        ("Mengubah prosedur sendiri tanpa izin", 2),
        ("Diam dan tetap menjalankan prosedur", 3),
        ("Mendiskusikannya dengan rekan kerja", 4),
        ("Mengusulkan perbaikan kepada atasan disertai kajian sederhana", 5),
      ], "Inisiatif perbaikan yang disampaikan melalui jalur resmi menunjukkan kreativitas dan tanggung jawab."),
      tkp(88, "Pekerjaan Anda sudah selesai, lalu tim lain meminta bantuan menyelesaikan tugas mendesak. Sikap Anda …", [
        ("Membantu sambil berbagi cara kerja yang efisien", 5),
        ("Menolak karena bukan tugas Anda", 1),
        ("Membantu bila diperintah atasan", 3),
        ("Membantu sebentar lalu pulang", 2),
        ("Membantu sesuai yang diminta", 4),
      ], "Kolaborasi dan berbagi pengetahuan memperkuat kinerja organisasi."),
      tkp(89, "Atasan meminta Anda membuat laporan perjalanan dinas fiktif. Sikap Anda …", [
        ("Mengikutinya karena perintah atasan", 1),
        ("Mengikutinya sambil mencatat sebagai bukti", 2),
        ("Berpura-pura tidak memahami perintah", 3),
        ("Menolak dengan sopan dan menjelaskan risiko hukumnya", 5),
        ("Langsung melapor ke inspektorat tanpa berbicara dengan atasan", 4),
      ], "Integritas menuntut keberanian menolak perintah yang melanggar hukum dengan cara yang santun."),
      tkp(90, "Seorang warga menanyakan layanan yang bukan wewenang unit Anda. Sikap Anda …", [
        ("Mengatakan itu bukan urusan Anda", 1),
        ("Menyuruhnya bertanya ke petugas keamanan", 2),
        ("Menjawab sebisanya walau ragu", 3),
        ("Memberikan nomor kontak unit terkait", 4),
        ("Mengarahkan ke unit yang tepat dengan informasi yang jelas dan lengkap", 5),
      ], "Pelayanan yang baik tetap membantu warga mendapatkan informasi yang benar meskipun bukan wewenang unit sendiri."),
      tkp(91, "Sistem layanan mengalami gangguan saat antrean sedang panjang. Sikap Anda …", [
        ("Menghubungi tim TI dan meminta warga menunggu", 4),
        ("Menutup layanan", 1),
        ("Diam saja menunggu sistem pulih", 2),
        ("Meminta warga pulang dan kembali besok", 3),
        ("Menginformasikan gangguan, meminta maaf, memberi estimasi, dan menjalankan prosedur manual bila tersedia", 5),
      ], "Transparansi informasi dan solusi alternatif menjaga kualitas layanan saat terjadi gangguan."),
      tkp(92, "Seorang warga pengguna kursi roda datang ke kantor yang belum memiliki jalur landai. Sikap Anda …", [
        ("Memintanya menunggu di luar", 1),
        ("Membantunya masuk, memberi layanan prioritas, dan mengusulkan pengadaan jalur landai", 5),
        ("Membantunya masuk lalu memintanya mengantre", 3),
        ("Meminta keluarganya yang mengurus", 2),
        ("Membantunya masuk dan memberi layanan prioritas", 4),
      ], "Pelayanan inklusif membantu kebutuhan saat ini sekaligus mengupayakan perbaikan fasilitas ke depan."),
      tkp(93, "Teman dekat Anda meminta didahulukan dalam antrean layanan. Sikap Anda …", [
        ("Mendahulukannya", 1),
        ("Meminta rekan lain melayaninya lebih dulu", 2),
        ("Melayaninya di luar jam kerja", 3),
        ("Menyuruhnya mengantre tanpa basa-basi", 4),
        ("Menolak dengan halus dan memintanya mengantre seperti warga lain", 5),
      ], "Pelayanan publik harus adil dan tidak diskriminatif, termasuk terhadap kerabat atau teman."),
      tkp(94, "Anda ditunjuk menjadi koordinator proyek bersama beberapa instansi lain. Sikap Anda …", [
        ("Membangun koordinasi aktif dan jadwal komunikasi rutin dengan semua instansi", 5),
        ("Mengerjakan bagian instansi sendiri saja", 2),
        ("Menunggu instansi lain menghubungi", 1),
        ("Berkoordinasi hanya saat ada masalah", 3),
        ("Membagi tugas lewat surat resmi saja", 4),
      ], "Kerja sama lintas instansi berhasil bila komunikasi dibangun secara aktif dan terstruktur."),
      tkp(95, "Warga di lingkungan tempat tinggal Anda mengadakan kerja bakti pada hari libur. Sikap Anda …", [
        ("Tidak ikut karena ingin beristirahat", 1),
        ("Memberikan sumbangan konsumsi saja", 3),
        ("Ikut bila diajak tetangga", 2),
        ("Ikut berpartisipasi aktif bersama warga", 5),
        ("Ikut sebentar lalu pulang", 4),
      ], "Partisipasi aktif dalam kegiatan sosial menunjukkan kepedulian dan kemampuan bermasyarakat."),
      tkp(96, "Anda diminta membuat laporan rutin, dan tersedia templat digital yang belum pernah Anda gunakan. Sikap Anda …", [
        ("Tetap membuat laporan secara manual", 1),
        ("Meminta rekan membuatkannya", 2),
        ("Mempelajari templat tersebut dan memanfaatkan fiturnya agar lebih efisien", 5),
        ("Menggunakan templat seadanya", 3),
        ("Menanyakan cara pakainya kepada rekan", 4),
      ], "Memanfaatkan teknologi untuk efisiensi kerja menunjukkan sikap adaptif."),
      tkp(97, "Dalam sebuah kegiatan di lingkungan kantor, penceramah menyampaikan ajakan intoleran terhadap kelompok lain. Sikap Anda …", [
        ("Menyebarkan rekamannya agar viral", 2),
        ("Ikut menyetujui", 1),
        ("Meninggalkan acara diam-diam", 3),
        ("Mendiskusikannya dengan rekan setelah acara", 4),
        ("Tidak ikut menyebarkan dan melaporkannya kepada pimpinan atau pihak berwenang", 5),
      ], "Penyebaran paham intoleran perlu dicegah melalui jalur resmi tanpa memperkeruh suasana."),
      tkp(98, "Anggaran kegiatan yang Anda tangani dipotong cukup besar. Sikap Anda …", [
        ("Membatalkan kegiatan", 1),
        ("Mengeluhkan kebijakan tersebut", 2),
        ("Menunda kegiatan sampai anggaran tersedia", 3),
        ("Mencari alternatif pelaksanaan yang hemat agar tujuan kegiatan tetap tercapai", 5),
        ("Mengurangi target kegiatan", 4),
      ], "Kreativitas dalam keterbatasan sumber daya menunjukkan profesionalisme dan orientasi hasil."),
      tkp(99, "Anda dimutasi ke bagian yang tidak sesuai dengan latar belakang pendidikan Anda. Sikap Anda …", [
        ("Menolak mutasi", 1),
        ("Menerima tetapi bekerja seadanya", 2),
        ("Menerima dan segera mengajukan pindah kembali", 3),
        ("Menerima dan bertanya kepada rekan bila ada kesulitan", 4),
        ("Menerima dan bersungguh-sungguh mempelajari bidang baru", 5),
      ], "ASN siap ditempatkan di mana saja dan terus belajar untuk menguasai tugas baru."),
      tkp(100, "Anda menemukan dompet berisi uang dan identitas di ruang kantor. Sikap Anda …", [
        ("Menyerahkannya kepada pemilik atau petugas yang berwenang", 5),
        ("Mengambil uangnya dan membuang dompetnya", 1),
        ("Membiarkannya di tempat", 2),
        ("Menyimpannya sampai ada yang mencari", 3),
        ("Mengumumkannya di grup kantor lalu menyimpannya", 4),
      ], "Kejujuran ditunjukkan dengan segera mengembalikan barang milik orang lain melalui jalur yang tepat."),
      tkp(101, "Seorang warga mengkritik pelayanan kantor Anda di media sosial. Sikap Anda …", [
        ("Membalas dengan membela diri", 1),
        ("Mengabaikannya", 2),
        ("Melaporkannya kepada atasan", 3),
        ("Menanggapi dengan sopan, memberi klarifikasi, dan menindaklanjuti keluhannya", 5),
        ("Meminta warga menghapus unggahannya", 4),
      ], "Kritik masyarakat adalah masukan berharga. Tanggapan santun disertai tindak lanjut meningkatkan kepercayaan publik."),
      tkp(102, "Rapat penting kantor dijadwalkan bersamaan dengan acara keluarga. Sikap Anda …", [
        ("Tidak menghadiri rapat tanpa pemberitahuan", 1),
        ("Menghadiri acara keluarga dan meminta rekan mencatat rapat", 3),
        ("Menghadiri rapat dan mengatur ulang waktu bersama keluarga", 5),
        ("Menghadiri rapat dengan perasaan terpaksa", 4),
        ("Izin sakit agar bisa ke acara keluarga", 2),
      ], "Mengutamakan tugas kedinasan sambil mengatur kepentingan pribadi menunjukkan profesionalisme."),
      tkp(103, "Usulan Anda ditolak dalam rapat tim, dan tim memilih usulan lain. Sikap Anda …", [
        ("Menerima dengan lapang dada dan mendukung pelaksanaan keputusan tim", 5),
        ("Tidak mau terlibat dalam pelaksanaan", 1),
        ("Terus mempersoalkan keputusan", 2),
        ("Mendukung setengah hati", 3),
        ("Menerima dan meminta masukan atas usulan Anda", 4),
      ], "Menghormati keputusan bersama dan mendukungnya menunjukkan kerja sama tim yang baik."),
      tkp(104, "Jalan menuju kantor sering macet sehingga Anda berisiko terlambat. Sikap Anda …", [
        ("Tetap berangkat seperti biasa", 2),
        ("Menyalahkan kondisi lalu lintas", 1),
        ("Berangkat lebih awal setiap hari", 5),
        ("Memberi tahu atasan setiap kali terlambat", 3),
        ("Mencari rute alternatif bila sempat", 4),
      ], "Disiplin waktu ditunjukkan dengan antisipasi, yaitu berangkat lebih awal."),
      tkp(105, "Dalam tugas kelompok, ada anggota yang tidak berkontribusi. Sikap Anda …", [
        ("Mengerjakan bagiannya tanpa berkata apa-apa", 3),
        ("Mengeluarkannya dari kelompok", 2),
        ("Membicarakannya di belakang", 1),
        ("Mengajaknya berbicara dan membagi tugas secara jelas", 5),
        ("Melaporkannya kepada atasan", 4),
      ], "Komunikasi langsung dan pembagian tugas yang jelas mendorong semua anggota berkontribusi."),
      tkp(106, "Menjelang pemilu, tetangga mengajak Anda bergabung sebagai tim sukses salah satu calon. Sikap Anda sebagai ASN …", [
        ("Bergabung karena di luar jam kerja", 1),
        ("Bergabung tanpa memakai atribut", 2),
        ("Menolak tetapi ikut membagikan materi kampanye", 3),
        ("Menolak tanpa memberi alasan", 4),
        ("Menolak dengan sopan dan menjelaskan kewajiban netralitas ASN", 5),
      ], "ASN wajib netral dalam politik praktis dan tidak boleh menjadi tim sukses."),
      tkp(107, "Anda melihat rekan menggunakan komputer kantor untuk bermain gim saat jam kerja. Sikap Anda …", [
        ("Ikut bermain", 1),
        ("Membiarkannya", 2),
        ("Mengingatkannya dengan sopan agar fokus pada pekerjaan", 5),
        ("Melaporkannya kepada atasan", 4),
        ("Menyindirnya di depan rekan lain", 3),
      ], "Teguran santun antarrekan menjaga disiplin kerja dan penggunaan fasilitas dinas yang semestinya."),
      tkp(108, "Anda diajak bergabung dengan organisasi yang bertujuan mengganti ideologi negara. Sikap Anda …", [
        ("Bergabung untuk mengetahui kegiatannya", 2),
        ("Bergabung karena tertarik", 1),
        ("Menolak tetapi tetap berteman dekat dengan pengajak tanpa mengingatkan", 3),
        ("Menolak dengan tegas", 4),
        ("Menolak dengan tegas dan melaporkannya kepada pihak berwenang", 5),
      ], "ASN wajib setia kepada Pancasila dan UUD 1945 serta turut mencegah gerakan yang mengancam ideologi negara."),
      tkp(109, "Seorang warga menelepon menanyakan persyaratan sebuah layanan. Sikap Anda …", [
        ("Memintanya datang langsung ke kantor", 2),
        ("Menyuruhnya mencari sendiri di internet", 1),
        ("Menjelaskan persyaratan secara singkat", 3),
        ("Menjelaskan secara lengkap dan jelas serta menginformasikan kanal resmi untuk informasi lanjutan", 5),
        ("Menjelaskan secara lengkap", 4),
      ], "Informasi yang lengkap dan jelas memudahkan warga sehingga layanan lebih efisien."),
      tkp(110, "Rekan yang lebih muda lebih menguasai aplikasi kerja daripada Anda. Sikap Anda …", [
        ("Merasa gengsi dan menghindarinya", 1),
        ("Menunggu pelatihan resmi", 3),
        ("Mempelajari sendiri secara diam-diam", 4),
        ("Belajar kepadanya tanpa gengsi", 5),
        ("Meminta dia mengerjakan bagian Anda", 2),
      ], "Semangat belajar tidak dibatasi usia atau senioritas; belajar dari siapa pun menunjukkan sikap adaptif."),
    ];
  };
};
