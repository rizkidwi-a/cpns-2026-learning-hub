# Validasi TIU CPNS — Bab 49–58

Audit mencakup **350 soal**, nomor **31–65** di setiap bab: 350 premis, 1.750 opsi, 350 kunci, dan 350 pembahasan. Data per nomor ada di `validasi-sumber.csv` per bab. `kunci_sumber` adalah huruf dari sumber, bukan rekomendasi nilai; `hasil_telaah` memuat jawaban hitung/logika dan, bila perlu, syarat berlakunya.

| Status | Jumlah | Makna |
|---|---:|---|
| `sesuai` | 292 | Kunci dan pembahasan sesuai dengan satu jawaban terbaik menurut model soal yang lazim. |
| `asumsi_logis` | 50 | Kunci cocok dengan implikasi faktual yang dimaksud, tetapi tidak mengikuti premis jika “wajib” hanya menyatakan kewajiban. |
| `nama_ganda` | 4 | Urutan kunci hanya sah jika dua sebutan yang lazim menunjuk orang yang sama dianggap sebagai pemain berbeda. |
| `distraktor_ekuivalen` | 4 | Jawaban benar tetap unik; dua pengecoh bernilai sama. |

Di bawah interpretasi yang dipakai pembahasan, **semua 350 kunci** menunjuk hasil yang dimaksud. Tidak ada kunci numerik keliru, tidak ada dua opsi numerik yang sama-sama benar, dan tidak ada perbedaan soal, urutan opsi, atau huruf kunci antara JSON dan teks layout setelah normalisasi spasi. Kesesuaian dengan maksud sumber bukan berarti semua butir valid secara literal.

## Temuan yang perlu ditindaklanjuti

### 1. Kewajiban bukan fakta hadir — 50 soal

Berlaku untuk nomor **31, 38, 45, 52, 59 pada setiap bab (49–58)**. Semua pembahasan langsung memakai `lolos → hadir`. Jika kondisi itu memang faktual, modus tollens sah: atlet pertama tidak hadir, jadi tidak lolos. Atlet kedua hadir, tetapi kelolosannya tidak diketahui; tidak sah membalik implikasi. Tidak ada dasar menyatakan atlet pertama mundur atau keduanya tidak lolos, dan opsi yang membolehkan kelolosan tanpa kehadiran bertentangan dengan aturan faktual dalam lingkup atlet yang dimaksud.

Redaksi sebenarnya hanya mengatakan `lolos → wajib hadir`. Atlet bisa lolos, wajib hadir, tetapi melanggar kewajiban dengan tidak hadir. Sebaliknya, ia bisa tidak lolos dan juga tidak hadir. Kedua skenario sesuai dengan premis; status atlet yang hadir juga tetap terbuka. Karena itu **tidak ada opsi yang niscaya benar** pada pembacaan normatif. Untuk mempertahankan kunci, nyatakan bahwa semua atlet yang lolos **mengikuti** pemusatan latihan, atau tambahkan bahwa tak seorang pun yang diwajibkan absen.

### 2. Nama ganda pada urutan pencetak gol — 4 soal

| Bab.nomor | Kunci | Nama ganda | Mengapa pembahasan bermasalah |
|---|---|---|---|
| 51.41 | D | Rodri = Rodri Hernandez | Urutan menempatkan Rodri tepat di atas Rodri Hernandez: seseorang harus mencetak lebih banyak gol daripada dirinya sendiri. |
| 51.48 | B | Saka = Bukayo Saka | Rantai `Saka > Rodri > Daniele De Rossi > Bukayo Saka` menjadi siklus. |
| 51.62 | E | Rodri = Rodri Hernandez | Rantai `Rodri > Kobbie Mainoo > Cole Palmer > Rodri Hernandez` menjadi siklus. |
| 55.41 | D | Saka = Bukayo Saka | Rantai `Saka > Rodri > Sergio Busquets > Bukayo Saka` menjadi siklus. |

Dengan referen nama yang lazim dalam daftar pesepak bola, tidak ada cara mengurutkan lima pemain dengan gol berbeda sesuai premis, sehingga tidak ada opsi sah. Jika soal benar-benar bermaksud dua orang berbeda (misalnya nama panggilan yang kebetulan sama), identitas itu harus dinyatakan. Perbaikan yang lebih jelas: ganti salah satu nama dengan pemain lain secara konsisten di premis, opsi, dan pembahasan. Empat kasus ini ada di teks sumber juga, bukan akibat hilangnya teks dalam JSON.

### 3. Pengecoh setara — 4 soal peluang

Pada keempat soal, ada 6 bola merah dan 4 putih. Jawaban unik ialah **6/10 = 3/5**. Dua pengecoh, `6/12` dan `5/10`, sama-sama bernilai `1/2`; mengganti salah satunya tidak mengubah kunci.

| Bab.nomor | Kunci | Pengecoh setara |
|---|---|---|
| 49.56 | A | B dan D |
| 52.56 | B | A dan C |
| 55.56 | D | A dan C |
| 58.56 | E | A dan D |

### 4. Pemenggalan baris pada nama — 57.60

JSON memuat `Trent Alexander- Arnold` karena sumber layout memenggal nama setelah tanda hubung. Gabungkan menjadi `Trent Alexander-Arnold` jika menyiapkan teks tampilan. Jawaban tetap **pukul 11.00** (`420/(80+60) = 3` jam sejak 08.00); statusnya tetap `sesuai` karena tidak ada pengaruh pada isi.

## Cara uji dan batas kesimpulan

- **Pencocokan sumber:** pisahkan layout per bab serta blok soal/pembahasan, buang header/footer halaman, dan lipat spasi akibat pembungkusan baris. Cocokkan premis, masing-masing opsi A–E, dan huruf kunci. Hitung atau turunkan jawaban dari premis dan opsi tanpa memasukkan kunci maupun pembahasan ke pemecah soal; baru bandingkan dengan alasan, data antara, dan hasil dalam pembahasan. Format pembahasan juga cocok untuk keempat soal nama ganda jika nama dibaca sebagai label terpisah, dan untuk 50 soal kewajiban jika aturan dibaca sebagai implikasi faktual.
- **Aritmetika (200 soal):** uji semua opsi dengan bilangan bulat atau pecahan eksak, tanpa pembulatan. Sebanyak 50 soal peluang memakai pengambilan seragam dari semua bola; 50 soal proyek memakai total orang-hari, produktivitas per orang tetap dan aditif, serta pekerja tambahan masuk sejak awal; 50 soal berpapasan memakai rute yang sama dengan laju konstan, atau laju rata-rata yang berlaku sampai pertemuan. Jika “kecepatan rata-rata” hanya merujuk ke seluruh perjalanan, waktu pertemuan tidak ditentukan tanpa profil laju; jika pekerja masuk setelah proyek berjalan, waktunya juga bergantung pada hari penambahan. Angka bulat pada proyek dan waktu berpapasan bukan hasil pembulatan.
- **Barisan (50 dari 200 soal aritmetika):** setiap barisan memiliki selisih kedua tetap `+2` selama suku yang diberikan. Semua opsi diuji dengan meneruskan pola itu. Keenam suku tidak menentukan kelanjutan secara mutlak: rumus lain bisa mempertahankan semuanya dan memberi suku ketujuh berbeda. `sesuai` berarti cocok dengan pola sederhana yang konsisten dan yang digunakan sumber.
- **Urutan gol (50 soal):** uji semua permutasi lima label dengan empat relasi ketat; semua opsi selain nama di posisi kedua gugur pada interpretasi label terpisah. Uji pula penyatuan alias/nama; empat kasus di atas menjadi kontradiktif. Tidak ditemukan tabrakan nama lain yang mengubah relasi di soal TIU ini.
- **Analogi (50 soal):** hanya ada lima himpunan pasangan, masing-masing muncul sekali per bab dengan opsi diacak. Jawaban terbaik masing-masing adalah *amfiteater–audiens* (tempat dan penonton), *museum–artefak* (tempat dan koleksi, dengan “arsip” dibaca sebagai tempat penyimpanan), *konduktor–simfoni* (pengarah dan yang diatur; taktik adalah strategi, simfoni adalah karya, jadi padanannya tidak persis), *barometer–tekanan udara* (instrumen dan informasi yang ditunjukkan), serta *sanksi pidana–tindak kriminal* (sanksi dan pelanggaran pemicunya; hubungan tipikal, bukan bahwa kartu merah selalu berasal dari satu pelanggaran berat). Empat pengecoh tiap butir berbeda hubungan: penghargaan–prestasi, perlengkapan–aktivitas, pelaku–alat, dan benda–tempat penggunaan. Tidak ada pesaing yang sama kuat pada pembacaan wajar.
- **Cakupan:** validasi hanya terhadap dua artefak teks yang disediakan, bukan citra/halaman PDF asli atau keaslian penerbit. Audit tidak menilai tingkat kesulitan, keterwakilan kisi-kisi, atau mutu psikometrik. Pengulangan pola antarbab (termasuk peringkat kedua selalu Rodri jika semua label dibedakan) membuat jawaban mudah ditebak dari templat; itu bukan perbedaan ekstraksi.
