// Cheatsheet data: TKP Lembar 37-46 (section = #tkp) and
// Kompilasi Hafalan Kilat Lembar 47-50 (section = #kompilasi).
// Copied faithfully from the Cheatsheet SKD CPNS 2026 PDF.
import Types "../types/cheatsheet";

module {
  public func lembar() : [Types.Lembar] {
    [
      {
        number = 37;
        section = #tkp;
        bab = ?"TKP Bab 1";
        title = "Kerangka 6 Pilar TKP, Sistem Penilaian & 5 Prinsip Emas";
        cues = [
          { question = "Jumlah soal, skor & PG TKP?"; answer = "45 soal (gradasi 1–5); maks 225; PG Umum 166, Disabilitas/Papua 150." },
          { question = "6 Pilar Kisi-Kisi TKP 2026?"; answer = "Pelayanan Publik, Jejaring Kerja, Sosial Budaya, TIK, Profesionalisme, Anti Radikalisme." },
          { question = "Tindakan nyata vs perasaan pasif?"; answer = "Langkah konkret = Skor 5; sekadar prihatin/berharap = Skor 2–3." },
          { question = "Teknik eliminasi TKP?"; answer = "Eliminasi berjenjang (5 → 2 opsi), lalu pilih yang paling berdampak sistemik." },
        ];
        notes = [
          {
            heading = "1. PETA 6 PILAR KOMPETENSI TKP & KATA KUNCI SKOR 5";
            blocks = [
              #paragraph("TKP terdiri atas 45 soal (bobot 45%, skala nilai 1 sampai 5 di tiap opsi, kosong = 0, skor maks 225, target aman 195–210 poin). Alokasi waktu ideal: 38–42 menit."),
              #table({
                headers = ["Pilar TKP", "Kata Kunci Penentu Skor 5"];
                rows = [
                  ["1. Pelayanan Publik", "Ramah, cepat, tepat, tanggap, patuh SOP, transparan, adil (nondiskriminatif), solutif."],
                  ["2. Jejaring Kerja", "Kolaboratif, terbuka, komunikatif, membagi tugas adil, musyawarah mufakat, harmoni tim."],
                  ["3. Sosial Budaya", "Adaptif, toleran, empati sosial, inklusif, peduli kelompok rentan/disabilitas, rukun."],
                  ["4. TIK", "Antusias belajar teknologi baru, pemanfaatan sistem digital, verifikasi hoaks, keamanan data."],
                  ["5. Profesionalisme", "Fokus tupoksi, tuntas, tepat waktu, berintegritas (anti suap/gratifikasi), pengembangan diri."],
                  ["6. Anti Radikalisme", "Menolak tegas kekerasan/intoleransi, merangkul lewat dialog persuasif, deteksi dini, lapor aparat."],
                ];
              }),
            ];
          },
          {
            heading = "2. LIMA PRINSIP EMAS EKSEKUSI TKP DI LAYAR CAT";
            blocks = [
              #bullets([
                "1. Jangan pernah mengosongkan nomor (karena opsi terendah pun bernilai 1 poin).",
                "2. Identifikasi peran & kewenangan: Staf = layani & teruskan ke unit teknis (jangan lampaui wewenang); Pimpinan = tegas, delegasi adil, bertanggung jawab penuh atas tim.",
                "3. Tindakan nyata mengalahkan niat pasif; 4. Eliminasi 5 → 2 opsi; 5. Jaga konsistensi sikap.",
              ]),
            ];
          },
        ];
        summary = "TKP menguji 6 pilar ASN dengan gradasi nilai 1–5 (45 soal, PG Umum 166). Kunci skor 5 selalu memuat tindakan nyata sesuai batas kewenangan jabatan, patuh aturan, dan berdampak solutif.";
      },
      {
        number = 38;
        section = #tkp;
        bab = ?"TKP Bab 2";
        title = "Pilar 1: Pelayanan Publik (UU No. 25/2009) & Jebakan SOP";
        cues = [
          { question = "Dasar hukum Pelayanan Publik?"; answer = "UU No. 25 Tahun 2009 (barang, jasa, administratif)." },
          { question = "Dilema kasihan vs melanggar SOP?"; answer = "Jangan langgar SOP; berikan jalan keluar sah sesuai aturan." },
          { question = "Keluhan di luar divisi Anda?"; answer = "Terima & catat ramah, lalu teruskan ke divisi teknis terkait." },
          { question = "3 Skala prioritas membantu orang?"; answer = "1. Bantu langsung → 2. Koordinasi rekan → 3. Tolak santun jika melanggar." },
        ];
        notes = [
          {
            heading = "1. ASAS & ENAM UNSUR OPERASIONAL PELAYANAN PUBLIK";
            blocks = [
              #paragraph("Berdasarkan UU No. 25 Tahun 2009, pelayanan publik berasaskan kepastian hukum, keterbukaan, kesamaan hak (nondiskriminatif / anti-prioritas kenalan), partisipatif, akuntabilitas, dan keprofesionalan."),
              #table({
                headers = ["Unsur Pelayanan", "Respons Ideal ASN (Skor 5)"];
                rows = [
                  ["Pelaksanaan Pelayanan", "Melayani dengan 3S (senyum, sapa, salam), cekatan, tepat sasaran, tidak menunda tugas."],
                  ["Pengelolaan Pengaduan", "Mendengarkan keluhan sabar tanpa defensif, meminta maaf, dan menindaklanjuti sesuai wewenang."],
                  ["Pengelolaan Informasi", "Menjelaskan syarat/alur secara runtut dan membimbing warga memakai sistem layanan daring."],
                  ["Pengawasan Internal", "Menolak tegas pungli/percaloan/gratifikasi dan melaporkan penyimpangan SOP."],
                  ["Penyuluhan & Konsultasi", "Mengedukasi warga dengan bahasa sederhana dan memberi alternatif solusi sah sesuai regulasi."],
                ];
              }),
            ];
          },
          {
            heading = "2. TAKTIK MEMBEDAH JEBAKAN SOAL PELAYANAN PUBLIK";
            blocks = [
              #paragraph("Dilema Kemanusiaan vs Pelanggaran SOP"),
              #paragraph("Berbahaya: Jika warga memaksa meminta obat keras tanpa resep atau meloloskan berkas tidak lengkap karena alasan darurat, jangan melanggar SOP. Tawarkan solusi sah (misal cek dokter jaga di lokasi untuk membuat resep resmi, atau tolak sopan sambil jelaskan prosedur)."),
              #paragraph("Antrean Panjang / Gangguan Sistem: Tenangkan warga, jelaskan kendala secara transparan, serta berkoordinasi menambah loket/petugas atau mengarahkan ke pendaftaran daring."),
            ];
          },
        ];
        summary = "Pelayanan publik yang unggul memadukan sikap ramah-solutif dengan kepatuhan mutlak pada SOP. Jangan pernah melanggar aturan demi iba atau meninggalkan pos loket untuk mengurus tugas di luar kewenangan.";
      },
      {
        number = 39;
        section = #tkp;
        bab = ?"TKP Bab 3";
        title = "Pilar 2: Jejaring Kerja, Kepemimpinan & Manajemen Konflik";
        cues = [
          { question = "5 Pilar Jejaring Kerja?"; answer = "Kesamaan visi, kepercayaan, saling menguntungkan, komunikasi terbuka, komitmen target." },
          { question = "Respons saat tim berkonflik?"; answer = "Ajak diskusi terbuka & objektif untuk mencari titik temu (bukan memihak/diam)." },
          { question = "Rekan kerja tertinggal target?"; answer = "Diskusikan bersama tim dan bahu-membahu membantu demi target tim." },
          { question = "Usulan Anda ditolak di rapat?"; answer = "Terima lapang dada dan perbaiki usulan berdasarkan masukan forum." },
        ];
        notes = [
          {
            heading = "1. MATRIKS SKENARIO JEJARING KERJA (SKOR 5 VS JEBAKAN)";
            blocks = [
              #paragraph("Kolaborasi birokrasi bertumpu pada kesamaan visi, kepercayaan timbal balik, prinsip saling menguntungkan, komunikasi dua arah terbuka, dan komitmen terhadap target bersama."),
              #table({
                headers = ["Skenario Kasus", "Pola Jawaban Skor 5", "Jebakan yang Ditolak"];
                rows = [
                  ["Konflik / Kubu Tim", "Mengajak seluruh anggota berdiskusi terbuka dan objektif mencari titik temu demi tujuan tim.", "Memihak salah satu kubu, mendiamkan konflik, atau langsung mengadu ke atasan tanpa diskusi."],
                  ["Peran Pimpinan / Ketua Tim", "Meminta masukan anggota, membagi tugas adil sesuai kompetensi, memberi arahan jelas, dan ikut bertanggung jawab atas kegagalan.", "Memutuskan otoriter/sepihak, mengerjakan semua sendiri, atau menyalahkan bawahan saat gagal."],
                  ["Rekan Sakit / Lalai Target", "Mendiskusikan kendala bersama tim dan bahu-membahu membantu menyelesaikan tugas agar target tercapai tepat waktu.", "Membiarkan rekan menanggung akibat sendiri karena merasa bukan bagian tugas pribadi."],
                  ["Rapat & Kritik Usulan", "Jika terlambat: duduk tenang menyimak lalu tunggu giliran bicara. Jika dikritik: terima lapang dada dan sempurnakan usulan.", "Langsung menyela pembicaraan saat baru datang atau tersinggung lalu pasif."],
                  ["Mutasi / Rekan Ruangan Baru", "Proaktif memperkenalkan diri, mempelajari aturan kerja unit baru, dan membangun suasana akrab.", "Menunggu disapa lebih dulu atau membalas sikap dingin rekan dengan ketidakramahan."],
                ];
              }),
            ];
          },
        ];
        summary = "Jejaring kerja mengutamakan kepentingan keberhasilan tim di atas ego individu. Sebagai pimpinan maupun anggota, selesaikan konflik lewat musyawarah terbuka, bantu rekan yang kesulitan, dan proaktif beradaptasi di unit baru.";
      },
      {
        number = 40;
        section = #tkp;
        bab = ?"TKP Bab 4";
        title = "Pilar 3: Sosial Budaya, Adaptasi & Perlindungan Minoritas";
        cues = [
          { question = "Difusi, Akulturasi, Asimilasi, Akomodasi?"; answer = "Difusi: sebar; Akulturasi: padu tanpa hilang asli; Asimilasi: lebur; Akomodasi: redakan konflik." },
          { question = "Sikap saat mutasi ke daerah adat berbeda?"; answer = "Menyesuaikan diri & mengikuti kebiasaan setempat selama tidak melanggar hukum/agama." },
          { question = "Warga/rekan minoritas dikucilkan?"; answer = "Aktif menyadarkan lingkungan untuk menghormati keberagaman & merangkul." },
          { question = "Acara sosial bentrok jam kerja?"; answer = "Win-win solution: izin terlambat sebentar atau hadir setelah jam kerja selesai." },
        ];
        notes = [
          {
            heading = "1. DINAMIKA SOSIAL BUDAYA & INDIKATOR PERILAKU UNGGUL";
            blocks = [
              #paragraph("ASN berperan sebagai perekat dan pemersatu bangsa di tengah masyarakat majemuk. Pahami empat proses sosial budaya: Difusi (penyebaran unsur budaya), Akulturasi (perpaduan budaya luar tanpa menghilangkan ciri asli), Asimilasi (peleburan membentuk budaya baru), dan Akomodasi (penyesuaian diri untuk meredakan pertentangan dan mencapai harmoni)."),
              #paragraph("Adaptasi Lintas Budaya saat Penugasan Daerah: Ketika ditugaskan ke daerah dengan bahasa, pakaian adat, atau ritme kerja berbeda, sikap bernilai 5 adalah menyesuaikan diri dan mengikuti kebiasaan setempat sebagai wujud penghormatan yang tulus selama tidak bertentangan dengan hukum dan keyakinan agama."),
              #paragraph("Empati Aktif terhadap Kelompok Rentan & Disabilitas: Saat melihat lansia kesulitan menyeberang, penyandang disabilitas didiskriminasi, atau warga terkena bencana, pilih tindakan pertolongan langsung sesuai kemampuan sekaligus mengoordinasikan bantuan lingkungan sekitar."),
              #paragraph("Perlindungan Minoritas dari Pengucilan: Ambil peran aktif menyadarkan tetangga/rekan bahwa keberagaman adalah keniscayaan yang harus dihormati dan mengajak semua pihak berbaur rukun."),
              #paragraph("Keseimbangan Sosial & Pekerjaan (Win-Win Solution): Jika takziah tetangga atau kerja bakti bentrok dengan jam kantor, minta izin resmi terlambat sebentar untuk hadir lalu kembali bekerja, atau berpartisipasi seusai jam kerja."),
            ];
          },
        ];
        summary = "Dalam kasus sosial budaya, pilih sikap adaptif terhadap kearifan lokal, empati aktif membantu kelompok rentan/disabilitas, melindungi minoritas dari pengucilan, dan mencari solusi win-win antara tugas kantor dan kewajiban sosial.";
      },
      {
        number = 41;
        section = #tkp;
        bab = ?"TKP Bab 5";
        title = "Pilar 4: Teknologi Informasi & Komunikasi (TIK / SPBE)";
        cues = [
          { question = "Instansi luncurkan aplikasi baru?"; answer = "Sambut antusias, pelajari mandiri/bertanya ke tim IT hingga mahir." },
          { question = "Rekan senior gagap teknologi?"; answer = "Bantu dan bimbing dengan sabar agar seluruh tim produktif." },
          { question = "Proyektor/jaringan error saat rapat?"; answer = "Tangani teknis mandiri/pakai cadangan & koordinasi cepat ke tim IT." },
          { question = "Beredar hoaks soal instansi?"; answer = "Verifikasi fakta, jangan sebarkan, dan sampaikan klarifikasi edukatif." },
        ];
        notes = [
          {
            heading = "1. LIMA DIMENSI PENGUJIAN PILAR TIK DALAM BIROKRASI";
            blocks = [
              #paragraph("Pilar TIK menilai kesiapan ASN mendukung Sistem Pemerintahan Berbasis Elektronik (SPBE), pemecahan masalah teknis kerja, serta literasi dan keamanan siber."),
              #table({
                headers = ["Dimensi Kasus TIK", "Situasi di Layar Ujian", "Keputusan Terbaik (Skor 5)"];
                rows = [
                  ["1. Penerapan Sistem Baru", "Instansi beralih dari kerja manual ke aplikasi digital baru, dan Anda belum mahir.", "Menyambut antusias pembaruan, segera mempelajari panduan secara mandiri maupun bertanya ke tim IT hingga mahir."],
                  ["2. Berbagi Pengetahuan", "Anda mahir TIK, sementara rekan senior kesulitan mengoperasikan aplikasi kerja.", "Membantu dan membimbing rekan kerja dengan sabar agar kinerja tim meningkat bersama."],
                  ["3. Gangguan Teknis", "Proyektor mati saat presentasi atau jaringan terganggu menjelang tenggat waktu.", "Melakukan penanganan teknis mandiri sebisanya (perangkat/aplikasi cadangan) sekaligus berkoordinasi cepat dengan tim IT."],
                  ["4. Literasi & Hoaks", "Beredar informasi simpang siur/hoaks di media sosial yang menyerang kebijakan instansi.", "Memverifikasi validitas data terlebih dahulu, tidak ikut menyebarkan, dan menyampaikan klarifikasi resmi yang edukatif."],
                  ["5. Keamanan Data", "Pengelolaan dokumen rahasia negara secara daring, tautan asing, atau Wi-Fi kantor.", "Menjaga kerahasiaan akun/data instansi secara ketat, waspada penipuan siber, dan memakai internet kantor khusus untuk kerja."],
                ];
              }),
            ];
          },
        ];
        summary = "ASN unggul bersikap antusias terhadap digitalisasi SPBE, sabar mengajari rekan yang belum mahir TIK, sigap mencari solusi cadangan saat gangguan teknis, serta menjaga kerahasiaan data dan menangkal hoaks.";
      },
      {
        number = 42;
        section = #tkp;
        bab = ?"TKP Bab 6";
        title = "Pilar 5: Profesionalisme & Empat Skenario Dilema Kerja";
        cues = [
          { question = "Lembur vs acara keluarga biasa?"; answer = "Prioritaskan penyelesaian tugas lembur terlebih dahulu." },
          { question = "Lembur vs keluarga gawat darurat?"; answer = "Minta izin resmi kepada atasan untuk menangani kondisi darurat tersebut." },
          { question = "Diminta atasan rekayasa laporan?"; answer = "Tolak tegas dan laporkan data apa adanya sesuai fakta meski berisiko." },
          { question = "Diklat hari libur / potong tukin?"; answer = "Bersedia penuh mengikuti demi peningkatan kompetensi dan kinerja organisasi." },
        ];
        notes = [
          {
            heading = "1. EMPAT SKENARIO KUNCI PROFESIONALISME ASN";
            blocks = [
              #paragraph("Profesionalisme adalah komitmen menjalankan tugas sesuai tuntutan jabatan, kode etik, dan regulasi dengan orientasi kualitas hasil (outcome)."),
              #paragraph("1. Dilema Tugas vs Kepentingan Pribadi/Keluarga: Jika agenda pribadi bukan kondisi gawat darurat nyawa (misal acara keluarga atau janji biasa), prioritaskan tugas/lembur kantor atau minta izin mengantar sebentar lalu kembali menyelesaikan lembur. Namun, jika menyangkut gawat darurat kesehatan/keselamatan keluarga inti (pasangan sakit parah demam tinggi), pilih opsi meminta izin resmi kepada atasan untuk menanganinya secara bertanggung jawab."),
              #paragraph("2. Integritas Anti-KKN & Manipulasi: Tolak tegas suap seleksi, permintaan atasan merekayasa laporan keuangan, pemakaian inventaris kantor untuk urusan pribadi, maupun kecurangan presensi rekan. Laporkan data apa adanya dan jaga rahasia jabatan."),
              #paragraph("3. Semangat Pengembangan Diri Berkelanjutan: Bersedia penuh mengikuti diklat di hari libur, tugas belajar meski tunjangan kinerja dipotong, atau mutasi ke unit baru yang menantang demi kemajuan organisasi."),
              #paragraph("4. Ketangguhan Menghadapi Kegagalan & Kritik: Hindari menyalahkan orang lain atau berlarut sedih. Lakukan introspeksi, evaluasi akar masalah, perbaiki hasil kerja dengan teliti, dan tingkatkan kinerja."),
            ];
          },
        ];
        summary = "Profesionalisme menempatkan tugas negara di atas urusan pribadi non-darurat, namun tetap manusiawi pada kondisi gawat darurat keluarga inti dengan izin atasan. Tolak segala manipulasi data dan sambut kesempatan belajar/diklat.";
      },
      {
        number = 43;
        section = #tkp;
        bab = ?"TKP Bab 7";
        title = "Pilar 6: Anti Radikalisme, Deteksi Dini & Situasi Darurat";
        cues = [
          { question = "4 Ciri Utama Paham Radikal?"; answer = "Intoleran, Fanatik, Eksklusif, Revolusioner/Kekerasan." },
          { question = "Rekan kerja mulai eksklusif/ekstrem?"; answer = "Tolak ajakan ekstrem secara tegas namun tetap rangkul lewat dialog persuasif." },
          { question = "Temukan tas mencurigakan di umum?"; answer = "Jangan sentuh/gegabah sendiri; segera lapor ke petugas keamanan/aparat." },
          { question = "Terjadi ledakan & Anda masih pusing?"; answer = "Amankan diri sendiri ke tempat terlindung dulu, lalu hubungi aparat/ambulans." },
        ];
        notes = [
          {
            heading = "1. KARAKTERISTIK PAHAM RADIKAL & SALURAN PENYUSUPAN";
            blocks = [
              #paragraph("Radikalisme menghendaki perubahan tatanan sosial/politik hingga mengganti ideologi Pancasila dan UUD 1945 dengan cara intoleran/kekerasan. Empat cirinya: Intoleran, Fanatik (merasa paling benar & mengkafirkan pihak lain), Eksklusif (menutup diri dari masyarakat), dan Revolusioner/Kekerasan. Menyusup melalui kajian tertutup, media digital, pertemanan, pendidikan, hingga relasi kerja."),
            ];
          },
          {
            heading = "2. MATRIKS TINDAKAN PENCEGAHAN, PERSUASIF & INTERVENSI";
            blocks = [
              #table({
                headers = ["Tahap Penanganan", "Tindakan Tepat ASN / Warga Negara (Skor 5)"];
                rows = [
                  ["1. Pencegahan (Preventif)", "Pola asuh keluarga demokratis & toleran; menyaring informasi provokatif; memperkuat budaya kebersamaan & nasionalisme di kantor; mengedepankan asas praduga tak bersalah sambil tetap waspada."],
                  ["2. Pendekatan Persuasif", "Menolak ajakan yang bertentangan dengan Pancasila secara tegas namun santun, serta tetap merangkul orangnya melalui komunikasi dan dialog kebangsaan agar kembali berbaur."],
                  ["3. Intervensi & Pelaporan", "Jika menemukan tas tak bertuan, candaan bom, atau indikasi jaringan teror: segera lapor kepada sekuriti/aparat berwenang tanpa bertindak gegabah sendirian; beri keterangan jujur kepada penyidik."],
                  ["4. Darurat Ledakan / Teror", "Utamakan mengamankan diri sendiri ke tempat terlindung hingga kondisi stabil dari bahaya susulan, baru kemudian menghubungi pihak berwajib/ambulans dan menolong korban lain."],
                ];
              }),
            ];
          },
        ];
        summary = "Hadapi gejala radikalisme secara berjenjang: dialog persuasif untuk rekan yang mulai eksklusif, lapor aparat tanpa gegabah saat menemukan benda/indikasi teror, dan amankan diri lebih dulu saat terjadi ledakan.";
      },
      {
        number = 44;
        section = #tkp;
        bab = ?"TKP Bab 8";
        title = "Kamus Kompetensi ASN (Bagian 1: No. 1–11 | Berpikir & Diri)";
        cues = [
          { question = "Ciri Perilaku Level Puncak (Skor 5)?"; answer = "Proaktif, strategis, membina orang lain, berdampak sistemik." },
          { question = "Fleksibilitas vs Inovasi?"; answer = "Fleksibilitas: akomodasi sudut pandang. Inovasi: ciptakan gagasan orisinal." },
          { question = "Berpikir Analitis vs Konseptual?"; answer = "Analitis: urai akar masalah. Konseptual: hubungkan pola jadi konsep baru." },
          { question = "Inisiatif vs Semangat Berprestasi?"; answer = "Inisiatif: antisipatif sebelum diminta. Prestasi: evaluasi untuk melampaui standar." },
        ];
        notes = [
          {
            heading = "PEMETAAN SUB-KOMPETENSI MANAJERIAL ASN (NO. 1–11)";
            blocks = [
              #table({
                headers = ["Sub-Kompetensi", "Perilaku Level Rendah (Skor 1–2)", "Perilaku Level Puncak (Skor 5)"];
                rows = [
                  ["1. Fleksibilitas Berpikir", "Sadar ada beda pendapat tanpa mau menyesuaikan.", "Mengakomodasi & mendayagunakan sudut pandang lain untuk solusi."],
                  ["2. Inovasi", "Terpaku cara kerja lama/rutin tanpa tindakan baru.", "Menciptakan/mengadaptasi gagasan orisinal penambah efektivitas."],
                  ["3. Berpikir Analitis", "Hanya melihat permukaan masalah tanpa urai penyebab.", "Merumuskan pendekatan komprehensif berbasis akar masalah & dampak."],
                  ["4. Berpikir Konseptual", "Menarik kesimpulan terburu-buru dari data parsial.", "Menghubungkan pola data menjadi rumusan konsep layanan masa depan."],
                  ["5. Adaptasi Perubahan", "Menganggap perubahan tidak penting / terpaksa aturan.", "Mengembangkan kemampuan diri & pendekatan baru secara efektif."],
                  ["6. Integritas", "Patuh etika sebatas pada diri sendiri karena takut sanksi.", "Menjadi teladan konsisten & menciptakan lingkungan kerja berintegritas."],
                  ["7. Keuletan", "Mudah menyerah saat menemui hambatan kerja.", "Menelaah kegagalan & mencari strategi alternatif hingga tuntas."],
                  ["8. Pengendalian Diri", "Bertindak impulsif atau melampiaskan kekesalan.", "Tetap tenang, berpikir positif, dan mencairkan suasana tekanan."],
                  ["9. Komitmen Organisasi", "Bekerja sekadar menggugurkan kewajiban pribadi.", "Menyelaraskan kepentingan pribadi demi visi-misi & citra organisasi."],
                  ["10. Inisiatif", "Pasif menunggu perintah atasan & rutinitas.", "Mengambil langkah aktif antisipatif mencegah masalah membesar."],
                  ["11. Semangat Berprestasi", "Menyelesaikan tugas sebatas standar minimal.", "Evaluasi berkelanjutan & ciptakan metode baru melampaui standar."],
                ];
              }),
            ];
          },
        ];
        summary = "Pada sub-kompetensi pengelolaan diri dan berpikir (1–11), opsi skor 1–2 bersifat pasif/reaktif, sedangkan opsi skor 5 selalu bersifat antisipatif, berbasis akar masalah, menjadi teladan, dan melampaui standar minimal.";
      },
      {
        number = 45;
        section = #tkp;
        bab = ?"TKP Bab 8";
        title = "Kamus Kompetensi ASN (Bagian 2: No. 12–22 | Orang & Tugas)";
        cues = [
          { question = "Mengembangkan Orang Lain?"; answer = "Membimbing sesuai keahlian & memberi umpan balik konstruktif." },
          { question = "Kesadaran K3 di kantor?"; answer = "Laporkan potensi bahaya, ajak rekan patuh, usulkan sistem lebih baik." },
          { question = "Negosiasi yang bernilai 5?"; answer = "Membangun kesepakatan win-win berbasis data & analisis risiko." },
          { question = "Pencarian Informasi vs Keteraturan?"; answer = "Informasi: uji validitas data. Keteraturan: cek ulang akurasi & sistem pelacakan." },
        ];
        notes = [
          {
            heading = "PEMETAAN SUB-KOMPETENSI MANAJERIAL ASN (NO. 12–22)";
            blocks = [
              #table({
                headers = ["Sub-Kompetensi", "Perilaku Level Rendah (Skor 1–2)", "Perilaku Level Puncak (Skor 5)"];
                rows = [
                  ["12. Kerja Sama", "Pasif dalam kelompok & bekerja individualistis.", "Membantu anggota kesulitan & bangun kolaborasi akrab dan solid."],
                  ["13. Mengembangkan Orang", "Membiarkan rekan/bawahan berjuang tanpa arahan.", "Membimbing sesuai keahlian, memberi umpan balik & peluang maju."],
                  ["14. Kepemimpinan", "Membiarkan tim tanpa arah atau bertindak otoriter.", "Mendelegasikan tugas adil, memotivasi & mengoptimalkan sumber daya."],
                  ["15. Membimbing", "Memberi instruksi tersirat yang membingungkan.", "Menjelaskan target rinci, membantu saat kendala & evaluasi berkala."],
                  ["16. Berorientasi Pelayanan", "Melayani tergantung suasana hati pribadi.", "Mencari alternatif pelayanan terbaik demi kepuasan masyarakat."],
                  ["17. Kesadaran K3", "Mematuhi K3 hanya saat diawasi organisasi.", "Melaporkan potensi bahaya, mengajak rekan patuh & perbaiki sistem K3."],
                  ["18. Hubungan Kerja", "Pasif terhadap peluang kerja sama lintas unit.", "Mengembangkan & mengevaluasi jaringan kemitraan lintas instansi."],
                  ["19. Negosiasi", "Menerima tanpa analisis atau memaksakan sepihak.", "Membangun kesepakatan win-win solution berbasis data & risiko."],
                  ["20. Pemberdayaan", "Menerima keterbatasan sumber daya secara pasrah.", "Mengoptimalkan peluang & sumber daya baru untuk kemandirian mutu."],
                  ["21. Pencarian Informasi", "Mengumpulkan informasi tanpa verifikasi keabsahan.", "Menggali data sistematis, menguji validitas & simpulkan akurat."],
                  ["22. Perhatian Keteraturan", "Mengabaikan ketelitian berkas & SOP standar.", "Memeriksa ulang akurasi hasil kerja & bangun sistem pelacakan tertib."],
                ];
              }),
            ];
          },
        ];
        summary = "Pada kompetensi pengelolaan orang lain dan tugas (12–22), skor 5 selalu menunjukkan pembimbingan aktif, delegasi adil, kesepakatan win-win berbasis data, serta ketelitian verifikasi informasi.";
      },
      {
        number = 46;
        section = #tkp;
        bab = ?"TKP Bab 8";
        title = "Kamus Kompetensi (No. 23–33) & Pembeda Skor 5 vs Skor 4";
        cues = [
          { question = "3 Pembeda Skor 5 vs Skor 4?"; answer = "1. Sistemik vs Individual; 2. Akar masalah vs Simpati; 3. Persuasif sebelum represif." },
          { question = "Kapan langsung lapor tanpa tegur?"; answer = "Pada ancaman keamanan, radikalisme, atau terorisme." },
          { question = "Manajemen Perubahan skor 5?"; answer = "Mengkomunikasikan perubahan & menanamkan budaya adaptif." },
          { question = "Tanggap Budaya & Interaksi Sosial?"; answer = "Mendayagunakan keragaman & memadukan perbedaan tanpa hilang jati diri." },
        ];
        notes = [
          {
            heading = "1. SUB-KOMPETENSI KOMUNIKASI, PENGELOLAAN & SOSIAL KULTURAL (NO. 23–33)";
            blocks = [
              #table({
                headers = ["Sub-Kompetensi", "Perilaku Level Puncak (Skor 5)"];
                rows = [
                  ["23–24. Komunikasi Lisan/Tulis", "Menyampaikan gagasan sistematis mudah dipahami; menyusun laporan terstruktur berbasis data."],
                  ["25–27. Keputusan, Organisasi, Rencana", "Keputusan cepat berbasis data & bertanggung jawab; koordinasi antar-unit & mitigasi; rencana selaras visi."],
                  ["28–30. Perubahan, Kualitas, Konflik", "Tanamkan budaya adaptif; telaah proses demi standar mutu lebih tinggi; ubah konflik jadi diskusi produktif."],
                  ["31–33. Tanggap Budaya, Empati, Sosial", "Dayagunakan keragaman budaya; aktif bantu & ajak lingkungan peduli; bangun hubungan saling percaya."],
                ];
              }),
            ];
          },
          {
            heading = "2. TIGA PEMBEDA CEPAT UNTUK MENGUNCI SKOR 5 VS SKOR 4";
            blocks = [
              #paragraph("1. Berdampak Sistemik vs Individual: Mengajak/mengoordinasikan rekan membantu korban bencana atau membangun sistem antrean daring (Skor 5) mengalahkan sekadar menyumbang sendirian atau menambah kursi (Skor 4)."),
              #paragraph("2. Menyelesaikan Akar Masalah vs Sekadar Simpati: Mengevaluasi penyebab kesalahan laporan lalu memperbaikinya (Skor 5) mengalahkan sekadar meminta maaf dan menerima penolakan dengan tenang (Skor 4)."),
              #paragraph("3. Persuasif Edukatif Sebelum Represif: Menegur santun dan memberi pemahaman kepada rekan/tetangga yang keliru sebelum melapor ke atasan/RT (Skor 5), kecuali ancaman terorisme/keamanan yang wajib langsung dilaporkan ke aparat (Skor 5)."),
            ];
          },
        ];
        summary = "Saat ragu antara dua opsi terbaik di TKP, pilih yang berdampak sistemik/kolektif, menuntaskan akar masalah, dan mendahulukan dialog persuasif edukatif (kecuali ancaman keamanan/terorisme).";
      },
      {
        number = 47;
        section = #kompilasi;
        bab = ?"Kompilasi Hafalan Kilat 1";
        title = "Garis Waktu Sejarah & Konstitusi (Abad 14 – 1950)";
        cues = [
          { question = "1901 – 1928?"; answer = "Van Ophuijsen (1901), Budi Utomo (1908), Sumpah Pemuda (1928)." },
          { question = "1942 – Juni 1945?"; answer = "Kalijati (9 Mar 42), BPUPKI (29 Apr 45), Pancasila (1 Jun), Piagam Jakarta (22 Jun)." },
          { question = "Agustus 1945?"; answer = "PPKI (7 Ags), Rengasdengklok (16 Ags), Proklamasi (17 Ags), UUD 1945 (18 Ags)." },
          { question = "1947 – 1950?"; answer = "Linggarjati (47), Renville & PDRI (48), KMB & RIS (49), Kembali NKRI (17 Ags 50)." },
        ];
        notes = [
          {
            heading = "TABEL KRONOLOGI LINTAS BAB (ABAD KE-14 SAMPAI 1950)";
            blocks = [
              #table({
                headers = ["Waktu", "Peristiwa Penting", "Waktu", "Peristiwa Penting"];
                rows = [
                  ["Abad ke-14", "Kakawin Sutasoma (Mpu Tantular)", "7 Ags 1945", "PPKI (Dokuritsu Junbi Inkai) dibentuk"],
                  ["1901", "Ejaan Van Ophuijsen disusun", "16 Ags 1945", "Peristiwa Rengasdengklok"],
                  ["20 Mei 1908", "Budi Utomo (Hari Kebangkitan Nasional)", "17 Ags 1945", "Proklamasi Kemerdekaan RI (10.00 WIB)"],
                  ["1912", "Sarekat Islam, Muhammadiyah, Indische Partij", "18 Ags 1945", "Sidang PPKI: UUD 1945, Pancasila, Presiden"],
                  ["28 Okt 1928", "Sumpah Pemuda & lagu Indonesia Raya", "5 Okt & 10 Nov 45", "TKR dibentuk (5 Okt); Pertempuran Surabaya (10 Nov)"],
                  ["9 Mar 1942", "Perjanjian Kalijati (penjajahan Jepang mulai)", "25 Mar 1947", "Perjanjian Linggarjati ditandatangani"],
                  ["9 Mar 1943", "PUTERA dibentuk oleh Empat Serangkai", "17 Jan 1948", "Perjanjian Renville (garis Van Mook)"],
                  ["7 Sep 1944", "Janji Koiso (kemerdekaan Indonesia)", "2 & 18 Sep 1948", "Pidato Hatta bebas aktif; PKI Madiun"],
                  ["14 Feb 1945", "Pemberontakan PETA Blitar (Supriyadi)", "10 & 19 Des 1948", "DUHAM PBB (10 Des); Agresi II & PDRI (19 Des)"],
                  ["29 Apr 1945", "BPUPKI dibentuk (dilantik 28 Mei 1945)", "1 Mar & 27 Des 49", "Serangan Umum Yogya (1 Mar); KMB/RIS (27 Des)"],
                  ["1 & 22 Jun 1945", "Pidato Pancasila (1 Jun); Piagam Jakarta (22 Jun)", "3 Apr & 17 Ags 50", "Mosi Integral Natsir; Kembali ke NKRI (UUDS 1950)"],
                ];
              }),
            ];
          },
        ];
        summary = "Garis waktu 1908–1950 menghubungkan seluruh soal sejarah nasional, perumusan Pancasila, proklamasi, diplomasi kemerdekaan, hingga kembalinya NKRI pada 17 Agustus 1950.";
      },
      {
        number = 48;
        section = #kompilasi;
        bab = ?"Kompilasi Hafalan Kilat 2";
        title = "Garis Waktu (1955–2023) & Angka Kunci SKD";
        cues = [
          { question = "1955 – 1967?"; answer = "KAA & Pemilu (55), Juanda (57), Dekrit (59), G30S (65), Supersemar (66), ASEAN (67)." },
          { question = "1998 – 2004?"; answer = "Reformasi (21 Mei 98), Amandemen I–IV (99–02), Pilpres langsung (2004)." },
          { question = "Angka-angka UUD & Wilayah?"; answer = "16 bab/37 pasal → 21 bab/73 pasal/170 ayat; Teritorial 12 mil, ZEE 200 mil." },
          { question = "Passing Grade SKD 2026 (Umum)?"; answer = "TWK 65, TIU 80, TKP 166 (Total 110 soal / 100 menit)." },
        ];
        notes = [
          {
            heading = "1. GARIS WAKTU 1955–2023 & TABEL ANGKA KUNCI";
            blocks = [
              #table({
                headers = ["Waktu", "Peristiwa Penting", "Fakta / Angka", "Jawaban Kunci"];
                rows = [
                  ["Apr & Sep 1955", "KAA Bandung; Pemilu I (DPR & Konstituante)", "UUD 1945 Awal", "16 bab, 37 pasal, 49 ayat"],
                  ["13 Des 1957", "Deklarasi Juanda (wawasan kepulauan)", "UUD 1945 Amandemen", "21 bab, 73 pasal, 170 ayat"],
                  ["5 Jul 1959", "Dekrit Presiden kembali ke UUD 1945", "Laut Teritorial & ZEE", "12 mil laut & maks. 200 mil laut"],
                  ["30 Sep 1965", "G30S/PKI (1 Okt: Kesaktian Pancasila)", "Butir Pancasila", "45 butir (7, 10, 7, 10, 11)"],
                  ["11 Mar 1966", "Supersemar (awal Orde Baru)", "Bulu Garuda", "Sayap 17, ekor 8, pangkal 19, leher 45"],
                  ["8 Ags 1967", "ASEAN didirikan (Deklarasi Bangkok)", "Hakim MK & Anggota DPD", "9 hakim MK (3 MA, 3 DPR, 3 Pres); 4 DPD/prov"],
                  ["1972 & 1982", "EYD diresmikan (72); UNCLOS (82)", "Anggaran Pendidikan", "Minimal 20% APBN dan APBD"],
                  ["21 Mei 1998", "Reformasi dimulai (Soeharto berhenti)", "Lapor Gratifikasi", "Maksimal 30 hari kerja ke KPK/UPG"],
                  ["1999–2002", "Amandemen I (99), II (00), III (01), IV (02)", "Antikorupsi & Bela Negara", "9 nilai KPK; 5 nilai bela negara (UU 23/2019)"],
                  ["2009–2023", "UU Atribut (09), PSDN (19), EYD V (22), UNESCO (23)", "Letak Astronomis", "6° LU – 11° LS dan 95° BT – 141° BT"],
                ];
              }),
            ];
          },
        ];
        summary = "Gunakan lembar ini untuk pengulangan harian angka-angka kunci (16/37 → 21/73/170, 12 mil/200 mil, 17-8-19-45, 30 hari gratifikasi, 20% pendidikan) sebelum memasuki ruang ujian CAT.";
      },
      {
        number = 49;
        section = #kompilasi;
        bab = ?"Kompilasi Hafalan Kilat 3";
        title = "Ringkasan Rumus Praktis TIU (1 Halaman)";
        cues = [
          { question = "Logika Implikasi (p ⇒ q)?"; answer = "Ekuivalen: ~q ⇒ ~p | ~p ∨ q. Negasi: p ∧ ~q." },
          { question = "Aljabar & Aritmetika?"; answer = "a²−b² = (a+b)(a−b); A%×B = B%×A." },
          { question = "Pekerja & Kerja Bersama?"; answer = "T = (P×Lᵢ)/S; W₂ = (A×B)/(A+B)." },
          { question = "Susul, Papasan & Himpunan?"; answer = "Susul: ΔS/(V₂−V₁); Papasan: S/(V₁+V₂)." },
        ];
        notes = [
          {
            heading = "LEMBAR REFERENSI CEPAT SELURUH RUMUS & KAIDAH TIU";
            blocks = [
              #table({
                headers = ["Subtes", "Formula / Kaidah Kunci"];
                rows = [
                  ["Silogisme", "Ponens: p⇒q, p ⊢ q | Tollens: p⇒q, ~q ⊢ ~p | Hipotetis: p⇒q, q⇒r ⊢ p⇒r | Ekuivalensi: p⇒q ≡ ~q⇒~p ≡ ~p∨q | Negasi: ~(p⇒q) ≡ p∧~q. Kuantor: Semua + Sebagian = Sebagian; Sebagian + Sebagian = Tidak sah."],
                  ["Aljabar & Pangkat", "a² − b² = (a + b)(a − b) | (a ± b)² = a² ± 2ab + b² | aᵐ·aⁿ = aᵐ⁺ⁿ | (a/b)⁻ⁿ = (b/a)ⁿ | A% × B = B% × A | Satuan aⁿ: bagi n dengan 4 (sisa 0 → pangkat 4)."],
                  ["Deret & Barisan", "Suku ke-n: Uₙ = a + (n − 1)b | Jumlah n suku: Sₙ = (n/2)(a + Uₙ). Pola utama: 1 larik, bertingkat, 2/3 larik, Fibonacci, n²±c, n³±c."],
                  ["Perbandingan & Kerja", "Senilai: a₁/b₁ = a₂/b₂ | Berbalik: a₁·b₁ = a₂·b₂ | Tambah pekerja: T = (P × Lᵢ) / S | Kerja bersama 2 subjek: W₂ = (A × B) / (A + B) | 3 subjek: 1/W₃ = 1/A + 1/B + 1/C."],
                  ["Jarak-Kecepatan", "Susul: t = ΔS / (V₂ − V₁) | Papasan sama jam: t = S / (V₁ + V₂) | Papasan beda jam: t = (S − S₁) / (V₁ + V₂) | Rata-rata: V_rata = S_total / t_total."],
                  ["Sosial, Venn & Geometri", "HB = [100/(100±%U/R)] × HJ | Diskon ganda: (100−d₁)%(100−d₂)%H | Bunga: (b/12)·p%·M | Rata-rata gab: (n₁X̄₁+n₂X̄₂)/(n₁+n₂) | Venn: n(S)=n(A)+n(B)−n(A∩B)+n(T) | Pythagoras: (3,4,5), (5,12,13), (7,24,25), (8,15,17)."],
                ];
              }),
            ];
          },
        ];
        summary = "Seluruh formula TIU terangkum dalam satu halaman ini. Latih penggunaannya secara rutin agar proses identifikasi pola soal di layar CAT berlangsung di bawah 45 detik.";
      },
      {
        number = 50;
        section = #kompilasi;
        bab = ?"Kompilasi Hafalan Kilat 4";
        title = "Protokol Lulus SKD (TWK–TIU–TKP)";
        cues = [
          { question = "Pembagian 100 menit CAT BKN?"; answer = "TWK: 25 mnt | TIU: 28 mnt | TKP: 40 mnt | Sisa: 7 mnt cek." },
          { question = "Aturan pengisian jawaban CAT?"; answer = "Jangan pernah ada 1 nomor kosong (tidak ada pengurangan nilai)." },
          { question = "Kunci utama kasus TWK & TKP?"; answer = "Patuh aturan/SOP, utamakan kepentingan publik, dialog persuasif, sistemik." },
          { question = "Target skor aman lolos SKD?"; answer = "TWK ≥ 110, TIU ≥ 140, TKP ≥ 200 (Total ≥ 450)." },
        ];
        notes = [
          {
            heading = "1. STRATEGI MANAJEMEN WAKTU & PENGERJAAN 110 SOAL CAT (100 MENIT)";
            blocks = [
              #table({
                headers = ["Subtes", "Jumlah Soal", "PG Umum", "Target Waktu", "Prinsip Eksekusi"];
                rows = [
                  ["TWK", "30 soal", "65 poin", "20–25 menit", "Fokus kata kunci nilai/pasal; hindari jawaban ekstrem, pasif, atau menyeragamkan."],
                  ["TIU", "35 soal", "80 poin", "25–28 menit", "Kerjakan 3 gelombang (panen soal cepat → analisis sedang → analitis kompleks)."],
                  ["TKP", "45 soal", "166 poin", "38–42 menit", "Eliminasi 5 → 2 opsi; kunci peran jabatan, patuh SOP, dan dampak sistemik."],
                ];
              }),
            ];
          },
          {
            heading = "2. DAFTAR PERIKSA AKHIR SEBELUM MEMASUKI RUANG UJIAN";
            blocks = [
              #paragraph("TWK: Pastikan tidak menukar BPUPKI (perumus) vs PPKI (pengesah), Grasi/Rehabilitasi (MA) vs Amnesti/Abolisi (DPR), serta Desentralisasi (daerah otonom) vs Dekonsentrasi (gubernur wakil pusat)."),
              #paragraph("TIU: Waspadai akar kuadrat (±), tanda kurung pangkat genap, invers tidak sah pada implikasi, dan perbedaan pencerminan (mirror) vs rotasi pada soal figural."),
              #paragraph("TKP: Dahulukan tindakan konkret daripada empati pasif; dahulukan teguran persuasif edukatif sebelum melapor (kecuali ancaman terorisme/keamanan yang wajib langsung dilapor ke aparat)."),
            ];
          },
        ];
        summary = "Kelola 100 menit secara disiplin (TWK 25 mnt, TIU 28 mnt, TKP 40 mnt, verifikasi 7 mnt) dan pastikan seluruh 110 nomor terisi penuh untuk mengamankan posisi peringkat terbaik SKD CPNS 2026.";
      },
    ];
  };
};
