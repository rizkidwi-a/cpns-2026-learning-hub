import {
  CheatsheetSection,
  type Cue,
  type Lembar,
  type LembarSummary,
  type NoteBlock,
  type NoteSection,
  type NoteTable,
} from "@/backend";

export { CheatsheetSection };
export type { Cue, Lembar, LembarSummary, NoteBlock, NoteSection, NoteTable };

/** Urutan bagian cheatsheet sesuai PDF. */
export const SECTION_ORDER: readonly CheatsheetSection[] = [
  CheatsheetSection.twk,
  CheatsheetSection.tiu,
  CheatsheetSection.tkp,
  CheatsheetSection.kompilasi,
];

export const SECTION_LABEL: Record<CheatsheetSection, string> = {
  [CheatsheetSection.twk]: "TWK",
  [CheatsheetSection.tiu]: "TIU",
  [CheatsheetSection.tkp]: "TKP",
  [CheatsheetSection.kompilasi]: "Hafalan Kilat",
};

/** Token identitas warna (chart-1..chart-4) per bagian. */
export const SECTION_TOKEN: Record<CheatsheetSection, string> = {
  [CheatsheetSection.twk]: "chart-1",
  [CheatsheetSection.tiu]: "chart-2",
  [CheatsheetSection.tkp]: "chart-3",
  [CheatsheetSection.kompilasi]: "chart-4",
};

/** Kelas Tailwind statis per bagian (agar terdeteksi oleh Tailwind). */
export const SECTION_CLASSES: Record<
  CheatsheetSection,
  { bg: string; text: string; border: string; soft: string }
> = {
  [CheatsheetSection.twk]: {
    bg: "bg-chart-1",
    text: "text-chart-1",
    border: "border-chart-1",
    soft: "bg-chart-1/10",
  },
  [CheatsheetSection.tiu]: {
    bg: "bg-chart-2",
    text: "text-chart-2",
    border: "border-chart-2",
    soft: "bg-chart-2/10",
  },
  [CheatsheetSection.tkp]: {
    bg: "bg-chart-3",
    text: "text-chart-3",
    border: "border-chart-3",
    soft: "bg-chart-3/10",
  },
  [CheatsheetSection.kompilasi]: {
    bg: "bg-chart-4",
    text: "text-chart-4",
    border: "border-chart-4",
    soft: "bg-chart-4/10",
  },
};

/** Ubah varian Candid menjadi kunci string stabil. */
export function sectionKey(section: CheatsheetSection): string {
  return String(section);
}

/** 7n -> "07" */
export function lembarDigits(number: bigint | number): string {
  return number.toString().padStart(2, "0");
}

/** 7n -> "Lembar 07" */
export function formatLembar(number: bigint | number): string {
  return `Lembar ${lembarDigits(number)}`;
}

/** Parse parameter rute $nomor menjadi bigint, atau null bila tidak valid. */
export function parseLembarNumber(raw: string): bigint | null {
  if (!/^\d{1,3}$/.test(raw)) return null;
  return BigInt(raw);
}

// ---- Search param tab di halaman /materi ----

export const MATERI_TABS = ["twk", "tiu", "tkp", "hafalan"] as const;
export type MateriTab = (typeof MATERI_TABS)[number];

export interface MateriSearch {
  tab?: MateriTab;
}

function isMateriTab(value: unknown): value is MateriTab {
  return (
    typeof value === "string" &&
    (MATERI_TABS as readonly string[]).includes(value)
  );
}

export function validateMateriSearch(
  search: Record<string, unknown>,
): MateriSearch {
  return isMateriTab(search.tab) ? { tab: search.tab } : {};
}

/** Tab Materi yang sesuai dengan suatu bagian cheatsheet. */
export const SECTION_TAB: Record<CheatsheetSection, MateriTab> = {
  [CheatsheetSection.twk]: "twk",
  [CheatsheetSection.tiu]: "tiu",
  [CheatsheetSection.tkp]: "tkp",
  [CheatsheetSection.kompilasi]: "hafalan",
};

export function sectionToTab(section: CheatsheetSection): MateriTab {
  return SECTION_TAB[section];
}
