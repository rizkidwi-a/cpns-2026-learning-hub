# ADR 0001 — Paket latihan per bab

**Status:** diterima untuk uji coba Bab 59 dan perluasan berikutnya.

**Konteks.** Pilot memuat tiga contoh orisinal di komponen React yang juga mengatur tampilan dan jawaban. Menyalin komponen per bab berarti perbaikan skor atau aksesibilitas perlu diulang. Memasukkan soal ke seed tryout berisiko mengubah komposisi simulasi dan penilaian yang sudah digunakan.

**Keputusan.** Pisahkan inventaris sumber (`content/bab-N/inventaris.csv`) dari soal yang ditampilkan (`paket.json` di folder yang sama). Gunakan satu komponen `PaketLatihan` dan kartu soal yang sudah ada; simpan pilihan hanya dalam sesi komponen. Modul paket tidak menulis riwayat tryout dan tidak memerlukan migrasi backend. ID `bN-NNN` merujuk satu nomor sumber, bukan posisi tampilan. Soal orisinal memiliki opsi dan kunci sendiri; jangan mewarisi urutan kunci PDF.

**Konsekuensi.** Penulis dapat menambah isi tanpa menduplikasi UI. Paket yang hendak ditampilkan harus didaftarkan di halaman Latihan. Data JSON ikut terbangun saat build; penambahan konten memerlukan deploy. Kunci di frontend cocok untuk belajar mandiri, bukan ujian tertutup. Evaluasi pemuatan per bab dan navigasi satu soal per layar sebelum menampilkan paket penuh. Mengubah pilihan arsitektur ini memerlukan ADR baru; menambah soal tidak.
