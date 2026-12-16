import { IsiPaket } from "@/components/IsiPaket";
import { QuestionCard } from "@/components/QuestionCard";
import { Button } from "@/components/ui/button";
import {
  type LatestScore,
  SKD,
  SUBTEST_ORDER,
  subtestInfo,
  useLatestResultStore,
} from "@/lib/cpns";
import { namaPaket, paketPenuh } from "@/lib/paket";
import { bukaHasil, riwayatBab } from "@/lib/tryoutBab";
import { cn } from "@/lib/utils";
import { Link } from "@tanstack/react-router";
import {
  AlertTriangle,
  BarChart3,
  BookOpenText,
  CheckCircle2,
  ClipboardList,
  History,
  RotateCcw,
  XCircle,
} from "lucide-react";
import { type ReactNode, useMemo, useState } from "react";

type Subtest = (typeof SUBTEST_ORDER)[number];
type Filter = "all" | Subtest;

function StatusBadge({ passed, large }: { passed: boolean; large?: boolean }) {
  return (
    <span
      className={cn(
        "inline-flex shrink-0 items-center gap-1.5 whitespace-nowrap rounded-[6px] border font-semibold",
        large ? "px-3 py-1.5 text-sm" : "px-2 py-0.5 text-xs",
        passed
          ? "border-success/40 bg-success/10 text-success"
          : "border-destructive/40 bg-destructive/10 text-destructive",
      )}
    >
      {passed ? (
        <CheckCircle2 className="h-4 w-4" aria-hidden="true" />
      ) : (
        <XCircle className="h-4 w-4" aria-hidden="true" />
      )}
      {passed ? "Lulus" : "Tidak Lulus"}
    </span>
  );
}

function StatePanel({
  ocid,
  icon,
  title,
  children,
}: {
  ocid: string;
  icon: ReactNode;
  title: string;
  children: ReactNode;
}) {
  return (
    <section
      data-ocid={ocid}
      className="mx-auto max-w-[1160px] px-4 py-12 md:px-8 md:py-16"
    >
      <div className="mx-auto flex max-w-md flex-col items-center gap-4 rounded-[12px] border border-border bg-card p-6 text-center motion-safe:animate-fade-up sm:p-8">
        <span className="grid h-12 w-12 place-items-center rounded-[6px] border border-border bg-muted/40 text-primary">
          {icon}
        </span>
        <h1 className="font-display text-2xl font-bold tracking-tight md:text-3xl">
          {title}
        </h1>
        {children}
      </div>
    </section>
  );
}

function TryoutLink({ label, bab }: { label: string; bab?: number }) {
  return (
    <Button
      asChild
      className="min-h-11 rounded-[6px] shadow-none"
      data-ocid="hasil.tryout_link"
    >
      <Link
        {...(bab
          ? { to: "/tryout/$slug" as const, params: { slug: `bab-${bab}` } }
          : { to: "/tryout" as const })}
      >
        <RotateCcw className="h-4 w-4" aria-hidden="true" />
        {label}
      </Link>
    </Button>
  );
}

function RiwayatLink({ label }: { label: string }) {
  return (
    <Button
      asChild
      variant="outline"
      className="min-h-11 rounded-[6px] shadow-none"
      data-ocid="hasil.riwayat_link"
    >
      <Link to="/riwayat">
        <History className="h-4 w-4" aria-hidden="true" />
        {label}
      </Link>
    </Button>
  );
}

function ResultView({ result, bab }: { result: LatestScore; bab: number }) {
  const [filter, setFilter] = useState<Filter>("all");

  const scores = {
    twk: { score: result.twkScore, passed: result.twkPassed },
    tiu: { score: result.tiuScore, passed: result.tiuPassed },
    tkp: { score: result.tkpScore, passed: result.tkpPassed },
  };

  const numbered = useMemo(
    () => result.review.map((item, i) => ({ item, number: i + 1 })),
    [result.review],
  );
  const perSubtes =
    filter === "all"
      ? numbered
      : numbered.filter(({ item }) => item.subtest === filter);
  const [status, setStatus] = useState("all");
  const statusFilters = [
    { key: "all", label: "Semua jawaban" },
    {
      key: "benar",
      label:
        filter === "tkp"
          ? "5 poin"
          : filter === "all"
            ? "Benar / TKP 5 poin"
            : "Benar",
    },
    {
      key: "salah",
      label:
        filter === "tkp"
          ? "1–4 poin"
          : filter === "all"
            ? "Salah / TKP 1–4 poin"
            : "Salah",
    },
    { key: "kosong", label: "Tidak dijawab" },
  ];
  function cocok({ item }: (typeof numbered)[number], key: string) {
    return (
      key === "all" ||
      key === (!item.chosen ? "kosong" : item.points === 5n ? "benar" : "salah")
    );
  }
  const visible = perSubtes.filter((q) => cocok(q, status));
  const filters: { key: Filter; label: string; count: number }[] = [
    { key: "all", label: "Semua", count: numbered.length },
    ...SUBTEST_ORDER.map((s) => ({
      key: s,
      label: subtestInfo(s).code,
      count: numbered.filter(({ item }) => item.subtest === s).length,
    })),
  ];

  return (
    <div
      data-ocid="hasil.page"
      className="mx-auto max-w-[1160px] px-4 pb-12 md:px-8 md:pb-16"
    >
      <section className="border-b border-border py-8 md:py-12">
        <div>
          <p className="flex items-center gap-2.5 font-mono text-xs font-semibold uppercase tracking-wider text-primary">
            <span className="grid h-8 w-8 shrink-0 place-items-center rounded-[6px] border border-border bg-card">
              <BarChart3 className="h-4 w-4" aria-hidden="true" />
            </span>
            <span>
              {result.ringkasanLokal
                ? "Hasil tersimpan"
                : "Hasil tryout terbaru"}
            </span>
          </p>
          <h1 className="mt-3 break-words font-display text-3xl font-bold tracking-tight md:text-4xl">
            Hasil Tryout {namaPaket(bab)}
          </h1>

          <div
            data-ocid="hasil.total.card"
            className="mt-5 flex flex-col gap-4 rounded-[12px] border border-border border-l-2 border-l-accent bg-card p-5 sm:flex-row sm:items-center sm:justify-between sm:p-6"
          >
            <div>
              <p className="font-mono text-xs font-semibold uppercase tracking-wider text-muted-foreground">
                Total skor
              </p>
              <p className="mt-1 whitespace-nowrap text-5xl font-bold leading-none tracking-tight tabular-nums text-primary sm:text-6xl">
                {result.total.toString()}
                <span className="text-xl font-medium text-muted-foreground">
                  {" "}
                  / {SKD.maxTotal}
                </span>
              </p>
            </div>
            <div className="flex flex-col items-start gap-2 border-t border-border pt-4 sm:items-end sm:border-t-0 sm:pt-0">
              <StatusBadge passed={result.passed} large />
              <p className="max-w-sm text-sm leading-relaxed text-muted-foreground sm:text-right">
                {result.passed
                  ? "Selamat! Semua subtes memenuhi nilai ambang batas SKD."
                  : "Belum memenuhi seluruh ambang batas. Pelajari pembahasan di bawah dan coba lagi."}
              </p>
            </div>
          </div>

          {result.ringkasanLokal ? (
            <p className="mt-3 text-sm leading-relaxed text-muted-foreground">
              Skor dan jawaban tersimpan di browser ini. Buka Riwayat untuk
              membaca kembali pembahasan.
            </p>
          ) : (
            <output
              data-ocid="hasil.storage.error_state"
              className="mt-3 flex items-start gap-2 text-sm leading-relaxed text-destructive"
            >
              <AlertTriangle
                className="mt-0.5 size-4 shrink-0"
                aria-hidden="true"
              />
              Skor dan jawaban gagal disimpan di browser perangkat ini. Anda
              tetap bisa membaca skor dan pembahasan di halaman ini.
            </output>
          )}

          <div className="mt-4 grid gap-3 md:grid-cols-3 md:gap-4">
            {SUBTEST_ORDER.map((s, i) => {
              const info = subtestInfo(s);
              const { score, passed } = scores[s];
              const pct = Math.min(100, (Number(score) / info.maxScore) * 100);
              const pgPct = (info.passingGrade / info.maxScore) * 100;
              return (
                <article
                  key={s}
                  data-ocid={`hasil.subtest.card.${i + 1}`}
                  className="min-w-0 rounded-[12px] border border-border bg-card p-4 lg:p-5"
                >
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <h2
                      className={cn(
                        "rounded-[6px] border px-2.5 py-1 font-mono text-xs font-semibold tracking-wide",
                        info.badgeClass,
                      )}
                    >
                      {info.code}
                    </h2>
                    <StatusBadge passed={passed} />
                  </div>
                  <p className="mt-2 text-sm leading-snug text-muted-foreground">
                    {info.name}
                  </p>
                  <p className="mt-3 text-3xl font-bold tracking-tight tabular-nums">
                    {score.toString()}
                    <span className="text-base font-medium text-muted-foreground">
                      {" "}
                      / {info.maxScore}
                    </span>
                  </p>
                  <div className="relative mt-3 h-2 rounded-full bg-muted">
                    <div
                      className={cn("h-2 rounded-full", info.bgClass)}
                      style={{ width: `${pct}%` }}
                    />
                    <div
                      className="absolute -top-0.5 h-3 w-0.5 rounded-full bg-foreground"
                      style={{ left: `${pgPct}%` }}
                      aria-hidden="true"
                    />
                  </div>
                  <p className="mt-2 text-sm text-muted-foreground">
                    Ambang batas:{" "}
                    <strong className="text-foreground">
                      {info.passingGrade}
                    </strong>
                  </p>
                </article>
              );
            })}
          </div>

          <div className="mt-5 flex flex-wrap gap-2 sm:gap-3">
            <TryoutLink label="Ulangi Tryout" bab={bab} />
            {result.ringkasanLokal && <RiwayatLink label="Lihat Riwayat" />}
          </div>
        </div>
      </section>

      <section className="pt-8 md:pt-10" aria-labelledby="pembahasan-title">
        <div className="flex flex-col gap-4 lg:flex-row lg:items-end lg:justify-between">
          <div>
            <h2
              id="pembahasan-title"
              className="flex items-center gap-3 font-display text-xl font-bold tracking-tight sm:text-2xl"
            >
              <span className="grid h-9 w-9 shrink-0 place-items-center rounded-[6px] border border-border bg-card text-primary">
                <BookOpenText className="h-4 w-4" aria-hidden="true" />
              </span>
              Pembahasan Soal
            </h2>
            <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
              Jawaban Anda, kunci (TWK/TIU) atau bobot (TKP), poin, dan
              pembahasan.
            </p>
          </div>
          <div className="flex flex-wrap gap-2" aria-label="Filter subtes">
            {filters.map((f) => (
              <button
                key={f.key}
                type="button"
                data-ocid={`hasil.filter.tab.${f.key}`}
                aria-pressed={filter === f.key}
                onClick={() => setFilter(f.key)}
                className={cn(
                  "min-h-11 rounded-[6px] border px-2.5 text-xs font-semibold transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring sm:px-4 sm:text-sm",
                  filter === f.key
                    ? "border-primary bg-primary text-primary-foreground"
                    : "border-border bg-card text-foreground hover:bg-secondary",
                )}
              >
                {f.label}{" "}
                <span className="tabular-nums opacity-90">({f.count})</span>
              </button>
            ))}
          </div>
        </div>

        <fieldset
          className="mt-4 flex flex-wrap gap-2"
          aria-label="Filter jawaban"
        >
          {statusFilters.map((f) => (
            <Button
              key={f.key}
              type="button"
              variant={status === f.key ? "default" : "outline"}
              className="min-h-11 rounded-[6px]"
              aria-pressed={status === f.key}
              data-ocid={`hasil.status.${f.key}`}
              onClick={() => setStatus(f.key)}
            >
              {f.label} ({perSubtes.filter((q) => cocok(q, f.key)).length})
            </Button>
          ))}
        </fieldset>
        {visible.length === 0 ? (
          <div
            data-ocid="hasil.review.empty_state"
            className="mt-5 rounded-[12px] border border-dashed border-border bg-card p-8 text-center text-sm text-muted-foreground"
          >
            Tidak ada soal yang sesuai dengan filter ini.
          </div>
        ) : (
          <ol className="mt-5 space-y-4" data-ocid="hasil.review.list">
            {visible.map(({ item, number }) => (
              <li key={item.questionId.toString()}>
                <QuestionCard
                  ocid={`hasil.review.item.${number}`}
                  number={number}
                  total={numbered.length}
                  subtest={item.subtest}
                  text={item.questionText}
                  options={item.options}
                  selected={item.chosen ?? null}
                  reveal
                  correctOption={item.correctOption}
                  explanation={item.explanation}
                  points={item.points}
                />
              </li>
            ))}
          </ol>
        )}
      </section>
    </div>
  );
}

function DetailTidakTersedia() {
  return (
    <StatePanel
      ocid="hasil.detail.empty"
      icon={<ClipboardList className="size-6" aria-hidden="true" />}
      title="Pembahasan tidak tersedia"
    >
      <p>
        Data jawaban tidak ditemukan di browser ini atau tidak cocok dengan
        versi paket saat ini.
      </p>
      <RiwayatLink label="Kembali ke Riwayat" />
    </StatePanel>
  );
}

export function HasilRiwayat({ waktu }: { waktu: string }) {
  const row = riwayatBab().find((r) => String(r.waktu) === waktu);
  if (!row?.jawaban || !paketPenuh.some((p) => p.bab === row.bab))
    return <DetailTidakTersedia />;
  return (
    <IsiPaket bab={row.bab}>
      {(paket) => {
        const result = bukaHasil(row, paket);
        return result ? (
          <ResultView result={result} bab={row.bab} />
        ) : (
          <DetailTidakTersedia />
        );
      }}
    </IsiPaket>
  );
}

export default function HasilPage() {
  const latest = useLatestResultStore((s) => s.result);

  if (!latest?.paketBab) {
    return (
      <StatePanel
        ocid="hasil.empty_state"
        icon={<ClipboardList className="h-6 w-6" aria-hidden="true" />}
        title="Belum ada hasil tryout"
      >
        <p className="leading-relaxed text-muted-foreground">
          Hasil lengkap dan pembahasan tersedia setelah tryout selesai. Buka
          Riwayat untuk melihat hasil yang tersimpan di browser ini.
        </p>
        <div className="flex flex-wrap justify-center gap-2">
          <RiwayatLink label="Kembali ke Riwayat" />
          <TryoutLink label="Mulai Tryout" />
        </div>
      </StatePanel>
    );
  }
  return <ResultView result={latest} bab={latest.paketBab} />;
}
