import {
  type LatestScore,
  OPTION_KEYS,
  SUBTESTS,
  type SUBTEST_ORDER,
} from "@/lib/cpns";
import type { Paket } from "@/lib/paket";

export type OptionKey = (typeof OPTION_KEYS)[number];
type Subtest = (typeof SUBTEST_ORDER)[number];
type ScoreResult = Omit<
  LatestScore,
  "paketLabel" | "paketBab" | "ringkasanLokal"
>;

// Jangan tampilkan kunci, bobot atau pembahasan selama ujian.
export function soalUjian(paket: Paket) {
  return paket.latihan.map((q) => ({
    id: BigInt(q.id.split("-")[1]),
    subtest: SUBTESTS[q.subtest as Subtest].key,
    text: q.soal,
    options: q.opsi.map((text, i) => ({ key: OPTION_KEYS[i], text })),
  }));
}
export function nilaiBab(
  paket: Paket,
  answers: Record<string, OptionKey>,
): ScoreResult {
  const scores = { twk: 0n, tiu: 0n, tkp: 0n };
  const review = soalUjian(paket).map((q, i) => {
    const source = paket.latihan[i];
    const chosen = answers[q.id.toString()];
    const points = BigInt(source.bobot[OPTION_KEYS.indexOf(chosen)] ?? 0);
    scores[q.subtest] += points;
    return {
      questionId: q.id,
      subtest: q.subtest,
      questionText: q.text,
      chosen,
      points,
      options: q.options.map((o, j) => ({
        ...o,
        weight: q.subtest === "tkp" ? BigInt(source.bobot[j]) : undefined,
      })),
      correctOption: OPTION_KEYS[source.bobot.indexOf(5)],
      explanation: [
        source.alasan,
        ...(source.alasan_opsi ?? []).map(
          (s, j) =>
            `${OPTION_KEYS[j].toUpperCase()} · ${source.bobot[j]} poin: ${s}`,
        ),
      ].join("\n\n"),
    };
  });
  const twkPassed = scores.twk >= SUBTESTS.twk.passingGrade;
  const tiuPassed = scores.tiu >= SUBTESTS.tiu.passingGrade;
  const tkpPassed = scores.tkp >= SUBTESTS.tkp.passingGrade;
  return {
    review,
    twkScore: scores.twk,
    tiuScore: scores.tiu,
    tkpScore: scores.tkp,
    total: scores.twk + scores.tiu + scores.tkp,
    twkPassed,
    tiuPassed,
    tkpPassed,
    passed: twkPassed && tiuPassed && tkpPassed,
  };
}
export type RingkasanBab = {
  bab: number;
  versi: string;
  waktu: number;
  jawaban?: (OptionKey | null)[];
  twk: number;
  tiu: number;
  tkp: number;
  total: number;
};
export const HISTORY_KEY = "cpns.tryout.bab.history.v1.lokal";

export function riwayatBab(): RingkasanBab[] {
  try {
    const data = JSON.parse(localStorage.getItem(HISTORY_KEY) ?? "[]");
    return Array.isArray(data)
      ? data.filter(
          (r) =>
            r &&
            typeof r.versi === "string" &&
            ["bab", "waktu", "twk", "tiu", "tkp", "total"].every((k) =>
              Number.isFinite(r[k]),
            ),
        )
      : [];
  } catch {
    return [];
  }
}
export function bukaHasil(row: RingkasanBab, paket: Paket): LatestScore | null {
  const { jawaban } = row;
  if (
    paket.bab !== row.bab ||
    paket.versi !== row.versi ||
    !Array.isArray(jawaban) ||
    jawaban.length !== paket.latihan.length
  )
    return null;

  const answers: Record<string, OptionKey> = {};
  for (const [i, key] of jawaban.entries()) {
    if (key === null) continue;
    if (!OPTION_KEYS.includes(key)) return null;
    // Paket lengkap memiliki nomor soal berurutan mulai dari 1.
    answers[String(i + 1)] = key;
  }
  const result = nilaiBab(paket, answers);
  if (
    Number(result.twkScore) !== row.twk ||
    Number(result.tiuScore) !== row.tiu ||
    Number(result.tkpScore) !== row.tkp ||
    Number(result.total) !== row.total
  )
    return null;
  return { ...result, paketBab: row.bab, ringkasanLokal: true };
}

export function simpanBab(paket: Paket, r: ScoreResult) {
  const row: RingkasanBab = {
    bab: paket.bab,
    versi: paket.versi,
    waktu: Date.now(),
    jawaban: r.review.map((item) => item.chosen ?? null),
    twk: Number(r.twkScore),
    tiu: Number(r.tiuScore),
    tkp: Number(r.tkpScore),
    total: Number(r.total),
  };
  try {
    localStorage.setItem(
      HISTORY_KEY,
      JSON.stringify([row, ...riwayatBab()].slice(0, 50)),
    );
    return true;
  } catch {
    return false;
  }
}
