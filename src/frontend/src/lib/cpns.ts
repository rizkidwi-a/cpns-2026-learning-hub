import { OptionKey, type ScoreResult, Subtest } from "@/backend";
import { create } from "zustand";

/** Struktur SKD CPNS 2026 */
export const SKD = {
  totalQuestions: 110,
  durationMinutes: 100,
  maxTotal: 550,
} as const;

export interface SubtestInfo {
  key: Subtest;
  code: string;
  name: string;
  description: string;
  questionCount: number;
  passingGrade: number;
  maxScore: number;
  scoring: string;
  /** Tailwind class sets for consistent subtest identity (chart-1/2/3). */
  badgeClass: string;
  textClass: string;
  bgClass: string;
  ruleClass: string;
}

export const SUBTESTS: Record<Subtest, SubtestInfo> = {
  [Subtest.twk]: {
    key: Subtest.twk,
    code: "TWK",
    name: "Tes Wawasan Kebangsaan",
    description:
      "Nasionalisme, integritas, bela negara, pilar negara, dan bahasa Indonesia.",
    questionCount: 30,
    passingGrade: 65,
    maxScore: 150,
    scoring: "Benar 5 poin, salah atau kosong 0 poin",
    badgeClass: "bg-chart-1/15 text-chart-1 border-chart-1/30",
    textClass: "text-chart-1",
    bgClass: "bg-chart-1",
    ruleClass: "border-t-chart-1",
  },
  [Subtest.tiu]: {
    key: Subtest.tiu,
    code: "TIU",
    name: "Tes Inteligensia Umum",
    description:
      "Kemampuan verbal, numerik, dan figural untuk penalaran logis dan analitis.",
    questionCount: 35,
    passingGrade: 80,
    maxScore: 175,
    scoring: "Benar 5 poin, salah atau kosong 0 poin",
    badgeClass: "bg-chart-2/15 text-chart-2 border-chart-2/30",
    textClass: "text-chart-2",
    bgClass: "bg-chart-2",
    ruleClass: "border-t-chart-2",
  },
  [Subtest.tkp]: {
    key: Subtest.tkp,
    code: "TKP",
    name: "Tes Karakteristik Pribadi",
    description:
      "Pelayanan publik, jejaring kerja, sosial budaya, TIK, profesionalisme, dan anti radikalisme.",
    questionCount: 45,
    passingGrade: 166,
    maxScore: 225,
    scoring: "Setiap pilihan bernilai 1–5 poin, tidak ada jawaban salah",
    badgeClass: "bg-chart-3/15 text-chart-3 border-chart-3/30",
    textClass: "text-chart-3",
    bgClass: "bg-chart-3",
    ruleClass: "border-t-chart-3",
  },
};

/** Urutan subtes sesuai pelaksanaan SKD. */
export const SUBTEST_ORDER: Subtest[] = [Subtest.twk, Subtest.tiu, Subtest.tkp];

export function subtestInfo(subtest: Subtest): SubtestInfo {
  return SUBTESTS[subtest];
}

export const OPTION_KEYS: OptionKey[] = [
  OptionKey.a,
  OptionKey.b,
  OptionKey.c,
  OptionKey.d,
  OptionKey.e,
];

export function optionLetter(key: OptionKey): string {
  return key.toUpperCase();
}

export function optionIndex(key: OptionKey): number {
  return OPTION_KEYS.indexOf(key);
}

/** Format detik ke HH:MM:SS untuk timer CAT. */
export function formatDuration(totalSeconds: number): string {
  const s = Math.max(0, Math.floor(totalSeconds));
  const h = Math.floor(s / 3600);
  const m = Math.floor((s % 3600) / 60);
  const sec = s % 60;
  return [h, m, sec].map((n) => String(n).padStart(2, "0")).join(":");
}

/** Konversi timestamp Motoko (nanodetik) ke Date. */
export function timestampToDate(timestamp: bigint): Date | null {
  const date = new Date(Number(timestamp / 1_000_000n));
  return Number.isNaN(date.getTime()) ? null : date;
}

export function formatDateTime(timestamp: bigint): string {
  const date = timestampToDate(timestamp);
  if (!date) return "Tanggal tidak tersedia";
  return new Intl.DateTimeFormat("id-ID", {
    dateStyle: "medium",
    timeStyle: "short",
  }).format(date);
}

export type LatestScore = ScoreResult & {
  paketLabel?: string;
  paketBab?: 59 | 60;
  ringkasanLokal?: boolean;
};
interface LatestResultState {
  result: LatestScore | null;
  setResult: (result: LatestScore) => void;
  clearResult: () => void;
}

/** Hasil tryout terakhir yang belum disimpan, diteruskan TryoutPage ke /hasil. */
export const useLatestResultStore = create<LatestResultState>((set) => ({
  result: null,
  setResult: (result) => set({ result }),
  clearResult: () => set({ result: null }),
}));
