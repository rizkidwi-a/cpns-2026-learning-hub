import { type OptionKey, Subtest } from "@/backend";
import { QuestionCard } from "@/components/QuestionCard";
import { Button } from "@/components/ui/button";
import { OPTION_KEYS } from "@/lib/cpns";
import { useState } from "react";

const contoh = [
  {
    subtest: Subtest.twk, materi: "TWK · Pilar negara",
    ringkas: "Otonomi memberi daerah ruang mengurus kebutuhan setempat, tetapi bukan kedaulatan terpisah. Uji usulan kebijakan dari dua sisi: tujuan bagi warga dan batas kewenangan daerah.",
    soal: "Sebuah kota ingin menjual produk UMKM ke luar negeri. Usulan mana yang mendukung tujuan itu tanpa mengambil alih urusan politik luar negeri?",
    opsi: ["Membuka kedutaan kota di negara tujuan.", "Menetapkan tarif bea masuk nasional.", "Mengadakan pelatihan ekspor bersama instansi yang berwenang.", "Membuat mata uang khusus perdagangan luar negeri.", "Menetapkan sendiri ketentuan visa pembeli asing."],
    bobot: [0, 0, 5, 0, 0], alasan: "Pelatihan memperkuat kemampuan pelaku usaha lokal. Empat opsi lain mengandaikan kota dapat menjalankan kewenangan tingkat nasional.",
  },
  {
    subtest: Subtest.tiu, materi: "TIU · Penalaran logis",
    ringkas: "Untuk menguji simpulan, cari apakah premis menjaminnya dalam semua keadaan. Dari ‘semua A adalah B’ tidak otomatis berlaku ‘semua B adalah A’.",
    soal: "Semua arsip digital memiliki kode. Sebagian berkas audit adalah arsip digital. Simpulan mana yang pasti benar?",
    opsi: ["Semua berkas audit memiliki kode.", "Sebagian berkas audit memiliki kode.", "Setiap berkas berkode adalah arsip digital.", "Tidak ada arsip digital di luar berkas audit.", "Sebagian berkas audit pasti tidak memiliki kode."],
    bobot: [0, 5, 0, 0, 0], alasan: "Ambil satu berkas audit yang disebut sebagai arsip digital oleh premis kedua. Premis pertama menjamin berkas itu berkode, tetapi tidak menyatakan apa pun tentang kode berkas audit lainnya.",
  },
  {
    subtest: Subtest.tkp, materi: "TKP · Menjaga ruang kerja inklusif",
    ringkas: "Bedakan kritik terhadap perilaku dari serangan terhadap identitas. Respons yang baik menghentikan perlakuan diskriminatif, melindungi pihak terdampak, dan menggunakan prosedur yang sesuai.",
    soal: "Di forum kerja, seorang rekan mengusulkan agar warga dari kelompok tertentu tidak dilayani. Apa respons Anda?",
    opsi: ["Diam agar rapat cepat selesai.", "Mengalihkan topik tanpa menanggapi usulan.", "Mengingatkan rekan secara pribadi setelah rapat.", "Menolak usulan di forum dan menegaskan standar layanan yang sama.", "Menolak usulan, menegaskan standar layanan, dan menindaklanjuti melalui penanggung jawab agar akses warga tetap terjaga."],
    bobot: [1, 2, 3, 4, 5], alasan: "Menolak di forum mencegah usulan dianggap disepakati. Tindak lanjut menambah perlindungan nyata bagi warga. Teguran pribadi tetap konstruktif, tetapi membiarkan forum tanpa koreksi saat keputusan dibahas.",
  },
];

export function PilotBab59() {
  const [answers, setAnswers] = useState<Record<number, OptionKey>>({});
  return <details className="mb-8 rounded-lg border bg-card p-5">
    <summary className="cursor-pointer font-semibold">Uji coba Bab 59 · 3 latihan dengan pembahasan</summary>
    <p className="my-4 text-sm text-muted-foreground">Contoh orisinal berdasarkan tema soal 1, 31, dan 66 dari Bab 59 arsip XCOM/Sebelahkampus. Skor latihan ini tidak masuk riwayat tryout.</p>
    {contoh.map((item, i) => {
      const selected = answers[i];
      return <section className="my-6" key={item.subtest}>
        <h2 className="font-bold">{item.materi}</h2>
        <p className="mb-3">{item.ringkas}</p>
        <QuestionCard number={i + 1} total={contoh.length} subtest={item.subtest} text={item.soal}
          options={item.opsi.map((text, j) => ({ key: OPTION_KEYS[j], text, weight: BigInt(item.bobot[j]) }))}
          selected={selected} reveal={selected !== undefined} correctOption={OPTION_KEYS[item.bobot.indexOf(5)]}
          points={selected === undefined ? undefined : BigInt(item.bobot[OPTION_KEYS.indexOf(selected)])}
          explanation={item.alasan} onSelect={(key) => setAnswers(prev => ({ ...prev, [i]: key }))} ocid={`bab59.${item.subtest}`} />
      </section>;
    })}
    <Button variant="outline" onClick={() => setAnswers({})}>Ulangi latihan Bab 59</Button>
  </details>;
}
