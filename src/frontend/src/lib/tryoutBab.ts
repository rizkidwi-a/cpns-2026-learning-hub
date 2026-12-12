import {
  type OptionKey,
  type ScoreResult,
  Subtest,
  type TryoutQuestion,
} from "@/backend";
import { OPTION_KEYS, SUBTESTS } from "@/lib/cpns";
import paket from "../../../../content/bab-59/paket.json";

export const BAB = paket.bab;
export const VERSI = paket.versi;
export const labelBab = `Bab ${BAB} · v${VERSI}`;
// Only exam-safe fields go to QuestionCard during the timed session.
export const questionsBab: TryoutQuestion[] = paket.latihan.map((q) => ({
  id: BigInt(q.id.split("-")[1]),
  subtest: Subtest[q.subtest],
  text: q.soal,
  options: q.opsi.map((text, i) => ({ key: OPTION_KEYS[i], text })),
}));
export function nilaiBab(answers: Record<string, OptionKey>): ScoreResult {
  const scores = { twk: 0n, tiu: 0n, tkp: 0n };
  const review = questionsBab.map((q, i) => {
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
        weight: q.subtest === Subtest.tkp ? BigInt(source.bobot[j]) : undefined,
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
  twk: number;
  tiu: number;
  tkp: number;
  total: number;
};
const historyKey = (owner: string) => `cpns.tryout.bab.history.v1.${owner}`;
export function riwayatBab(owner: string): RingkasanBab[] {
  try {
    const data = JSON.parse(localStorage.getItem(historyKey(owner)) ?? "[]");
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
export function simpanBab(owner: string, r: ScoreResult) {
  const row: RingkasanBab = {
    bab: BAB,
    versi: VERSI,
    waktu: Date.now(),
    twk: Number(r.twkScore),
    tiu: Number(r.tiuScore),
    tkp: Number(r.tkpScore),
    total: Number(r.total),
  };
  try {
    localStorage.setItem(
      historyKey(owner),
      JSON.stringify([row, ...riwayatBab(owner)].slice(0, 50)),
    );
    return true;
  } catch {
    return false;
  }
}
