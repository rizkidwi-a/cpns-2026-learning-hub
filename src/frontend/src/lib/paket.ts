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

declare const __PAKET_INDEX__: { bab: number; lengkap: boolean }[];
export const paketList = __PAKET_INDEX__;
export const paketPenuh = paketList.filter((p) => p.lengkap);

const loaders = import.meta.glob<Paket>(
  "../../../../content/bab-*/paket.json",
  { import: "default" },
);
export function muatPaket(bab: number) {
  return loaders[`../../../../content/bab-${bab}/paket.json`]();
}
