const BAB_PERTAMA = 59;

export function namaPaket(bab: number) {
  return `Paket ${bab - BAB_PERTAMA + 1}`;
}

export interface Paket {
  bab: number;
  versi: string;
  judul: string;
  pengantar: string;
  latihan: {
    id: string;
    subtest: string;
    materi: string;
    ringkas: string;
    soal: string;
    opsi: string[];
    bobot: number[];
    alasan: string;
    alasan_opsi?: string[];
  }[];
}

export const paketList = Object.values(
  import.meta.glob<Paket>("../../../../content/bab-*/paket.json", {
    eager: true,
    import: "default",
  }),
).sort((a, b) => a.bab - b.bab);

export function lengkap(paket: Paket) {
  return (
    paket.latihan.length === 110 &&
    paket.latihan.every(
      (q, i) =>
        q.id === `b${paket.bab}-${String(i + 1).padStart(3, "0")}` &&
        q.subtest === (i < 30 ? "twk" : i < 65 ? "tiu" : "tkp"),
    )
  );
}
export const paketPenuh = paketList.filter(lengkap);
