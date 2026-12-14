import { type ReviewItem, Subtest } from "@/backend";
import { AuthButton } from "@/components/Layout";
import { QuestionCard } from "@/components/QuestionCard";
import { Button } from "@/components/ui/button";
import { Skeleton } from "@/components/ui/skeleton";
import { errorMessage, useMyResult } from "@/hooks/useQueries";
import {
  type LatestScore,
  SKD,
  SUBTEST_ORDER,
  formatDateTime,
  subtestInfo,
  useLatestResultStore,
} from "@/lib/cpns";
import { namaPaket } from "@/lib/paket";
import { cn } from "@/lib/utils";
import { useInternetIdentity } from "@caffeineai/core-infrastructure";
import { Link, useParams } from "@tanstack/react-router";
import {
  AlertTriangle,
  CheckCircle2,
  ClipboardList,
  FileQuestion,
  History,
  Info,
  RotateCcw,
  XCircle,
} from "lucide-react";
import { type ReactNode, useMemo, useState } from "react";

type Filter = "all" | Subtest;

function parseId(raw: string | undefined): bigint | null {
  if (!raw || !/^\d+$/.test(raw)) return null;
  return BigInt(raw);
}

function StatusBadge({ passed, large }: { passed: boolean; large?: boolean }) {
  return (
    <span
      className={cn(
        "inline-flex items-center gap-1.5 rounded-full border font-semibold uppercase tracking-wider",
        large ? "px-3.5 py-1.5 text-sm" : "px-2.5 py-0.5 text-xs",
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
    <section data-ocid={ocid} className="bg-sheet-dots px-4 py-16 md:py-24">
      <div className="mx-auto flex max-w-md animate-fade-up flex-col items-center gap-4 rounded-lg border border-border bg-card p-8 text-center shadow-card">
        <span className="flex h-12 w-12 items-center justify-center rounded-full bg-secondary text-primary">
          {icon}
        </span>
        <h1 className="text-2xl font-bold md:text-3xl">{title}</h1>
        {children}
      </div>
    </section>
  );
}

function TryoutLink({
  label,
  bab,
}: { label: string; bab?: LatestScore["paketBab"] }) {
  return (
    <Button asChild className="rounded-md" data-ocid="hasil.tryout_link">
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

function LoadingState() {
  const ids = Array.from({ length: 3 }, (_, i) => `skeleton-${i}`);
  return (
    <section
      data-ocid="hasil.loading_state"
      aria-busy="true"
      className="container space-y-6 px-4 py-10 md:px-8"
    >
      <Skeleton className="h-10 w-64" />
      <Skeleton className="h-32 w-full rounded-lg" />
      <div className="grid gap-4 md:grid-cols-3">
        {ids.map((id) => (
          <Skeleton key={id} className="h-40 rounded-lg" />
        ))}
      </div>
      <Skeleton className="h-64 w-full rounded-lg" />
    </section>
  );
}

function ResultView({
  result,
  createdAt,
  saved,
}: {
  result: LatestScore;
  createdAt?: bigint;
  saved: boolean;
}) {
  const { isAuthenticated } = useInternetIdentity();
  const [filter, setFilter] = useState<Filter>("all");

  const scores: Record<Subtest, { score: bigint; passed: boolean }> = {
    [Subtest.twk]: { score: result.twkScore, passed: result.twkPassed },
    [Subtest.tiu]: { score: result.tiuScore, passed: result.tiuPassed },
    [Subtest.tkp]: { score: result.tkpScore, passed: result.tkpPassed },
  };

  const numbered = useMemo(
    () => result.review.map((item: ReviewItem, i) => ({ item, number: i + 1 })),
    [result.review],
  );
  const visible =
    filter === "all"
      ? numbered
      : numbered.filter(({ item }) => item.subtest === filter);
  const filters: { key: Filter; label: string; count: number }[] = [
    { key: "all", label: "Semua", count: numbered.length },
    ...SUBTEST_ORDER.map((s) => ({
      key: s as Filter,
      label: subtestInfo(s).code,
      count: numbered.filter(({ item }) => item.subtest === s).length,
    })),
  ];

  return (
    <div data-ocid="hasil.page" className="pb-16">
      <section className="border-b border-border bg-sheet-dots">
        <div className="container px-4 py-10 md:px-8 md:py-14">
          <p className="text-xs font-semibold uppercase tracking-widest text-muted-foreground">
            {saved ? "Hasil tersimpan" : "Hasil tryout terbaru"}
            {createdAt !== undefined && ` · ${formatDateTime(createdAt)}`}
          </p>
          <h1 className="mt-2 text-3xl font-bold md:text-4xl">
            Hasil Tryout{" "}
            {result.paketBab
              ? namaPaket(result.paketBab)
              : (result.paketLabel ?? "SKD")}
          </h1>

          <div
            data-ocid="hasil.total.card"
            className="mt-6 flex flex-col gap-5 rounded-lg border border-border bg-card p-6 shadow-card md:flex-row md:items-center md:justify-between"
          >
            <div>
              <p className="text-sm text-muted-foreground">Total skor</p>
              <p className="font-mono text-5xl font-bold tabular text-foreground">
                {result.total.toString()}
                <span className="text-xl text-muted-foreground">
                  {" "}
                  / {SKD.maxTotal}
                </span>
              </p>
            </div>
            <div className="flex flex-col items-start gap-2 md:items-end">
              <StatusBadge passed={result.passed} large />
              <p className="max-w-sm text-sm text-muted-foreground md:text-right">
                {result.passed
                  ? "Selamat! Semua subtes memenuhi nilai ambang batas SKD."
                  : "Belum memenuhi seluruh ambang batas. Pelajari pembahasan di bawah dan coba lagi."}
              </p>
            </div>
          </div>

          {result.paketLabel && (
            <p className="mt-4 text-sm">
              {result.ringkasanLokal
                ? "Ringkasan skor tersimpan di riwayat paket pada browser ini."
                : "Ringkasan gagal disimpan di browser ini."}
            </p>
          )}
          {!result.paketLabel && !saved && !isAuthenticated && (
            <div
              data-ocid="hasil.signin_note.panel"
              className="mt-4 flex flex-col gap-3 rounded-lg border border-accent/40 bg-accent/10 p-4 sm:flex-row sm:items-center sm:justify-between"
            >
              <p className="flex items-start gap-2 text-sm leading-relaxed text-foreground">
                <Info
                  className="mt-0.5 h-4 w-4 shrink-0 text-accent"
                  aria-hidden="true"
                />
                Hasil ini belum tersimpan. Masuk sebelum mengerjakan tryout agar
                hasil Anda tersimpan di Riwayat.
              </p>
              <AuthButton className="w-full sm:w-auto" />
            </div>
          )}

          <div className="mt-6 grid gap-4 md:grid-cols-3">
            {SUBTEST_ORDER.map((s, i) => {
              const info = subtestInfo(s);
              const { score, passed } = scores[s];
              const pct = Math.min(100, (Number(score) / info.maxScore) * 100);
              const pgPct = (info.passingGrade / info.maxScore) * 100;
              return (
                <article
                  key={s}
                  data-ocid={`hasil.subtest.card.${i + 1}`}
                  className={cn(
                    "rounded-lg border border-border border-t-4 bg-card p-5 shadow-card",
                    info.ruleClass,
                  )}
                >
                  <div className="flex items-center justify-between gap-2">
                    <h2 className="text-2xl font-bold">{info.code}</h2>
                    <StatusBadge passed={passed} />
                  </div>
                  <p className="text-sm text-muted-foreground">{info.name}</p>
                  <p className="mt-4 font-mono text-3xl font-bold tabular">
                    {score.toString()}
                    <span className="text-base text-muted-foreground">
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
                      className="absolute -top-1 h-4 w-0.5 bg-foreground"
                      style={{ left: `${pgPct}%` }}
                      aria-hidden="true"
                    />
                  </div>
                  <p className="mt-2 text-sm text-muted-foreground">
                    Passing grade:{" "}
                    <strong className="text-foreground">
                      {info.passingGrade}
                    </strong>
                  </p>
                </article>
              );
            })}
          </div>

          <div className="mt-6 flex flex-wrap gap-3">
            <TryoutLink label="Ulangi Tryout" bab={result.paketBab} />
            {isAuthenticated && !result.paketLabel && (
              <Button
                asChild
                variant="outline"
                className="rounded-md"
                data-ocid="hasil.riwayat_link"
              >
                <Link to="/riwayat">
                  <History className="h-4 w-4" aria-hidden="true" />
                  Lihat Riwayat
                </Link>
              </Button>
            )}
          </div>
        </div>
      </section>

      <section
        className="container px-4 pt-10 md:px-8"
        aria-labelledby="pembahasan-title"
      >
        <div className="flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
          <div>
            <h2 id="pembahasan-title" className="text-2xl font-bold">
              Pembahasan Soal
            </h2>
            <p className="text-sm text-muted-foreground">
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
                  "min-h-11 rounded-md border px-4 text-sm font-semibold transition-smooth focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring md:min-h-9",
                  filter === f.key
                    ? "border-primary bg-primary text-primary-foreground"
                    : "border-border bg-card text-foreground hover:bg-secondary",
                )}
              >
                {f.label}{" "}
                <span className="font-mono tabular opacity-80">
                  ({f.count})
                </span>
              </button>
            ))}
          </div>
        </div>

        {visible.length === 0 ? (
          <div
            data-ocid="hasil.review.empty_state"
            className="mt-6 rounded-lg border border-dashed border-border p-10 text-center text-muted-foreground"
          >
            Tidak ada soal untuk subtes ini.
          </div>
        ) : (
          <ol className="mt-6 space-y-5" data-ocid="hasil.review.list">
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

function SavedResult({ rawId }: { rawId: string }) {
  const id = parseId(rawId);
  const query = useMyResult(id);

  if (id === null || (query.isSuccess && !query.data)) {
    return (
      <StatePanel
        ocid="hasil.not_found.empty_state"
        icon={<FileQuestion className="h-6 w-6" aria-hidden="true" />}
        title="Hasil tidak ditemukan"
      >
        <p className="leading-relaxed text-muted-foreground">
          Hasil tryout ini tidak ada atau bukan milik akun Anda.
        </p>
        <Button
          asChild
          variant="outline"
          className="rounded-md"
          data-ocid="hasil.riwayat_link"
        >
          <Link to="/riwayat">Kembali ke Riwayat</Link>
        </Button>
      </StatePanel>
    );
  }
  if (query.isError) {
    return (
      <StatePanel
        ocid="hasil.error_state"
        icon={
          <AlertTriangle
            className="h-6 w-6 text-destructive"
            aria-hidden="true"
          />
        }
        title="Gagal memuat hasil"
      >
        <p className="leading-relaxed text-muted-foreground">
          {errorMessage(query.error)}
        </p>
        <Button
          type="button"
          className="rounded-md"
          data-ocid="hasil.retry_button"
          onClick={() => void query.refetch()}
        >
          <RotateCcw className="h-4 w-4" aria-hidden="true" />
          Coba Lagi
        </Button>
      </StatePanel>
    );
  }
  if (!query.data) return <LoadingState />;
  return (
    <ResultView result={query.data} createdAt={query.data.createdAt} saved />
  );
}

export default function HasilPage() {
  const params = useParams({ strict: false }) as { resultId?: string };
  const latest = useLatestResultStore((s) => s.result);

  if (params.resultId !== undefined)
    return <SavedResult rawId={params.resultId} />;

  if (!latest) {
    return (
      <StatePanel
        ocid="hasil.empty_state"
        icon={<ClipboardList className="h-6 w-6" aria-hidden="true" />}
        title="Belum ada hasil tryout"
      >
        <p className="leading-relaxed text-muted-foreground">
          Kerjakan tryout SKD 110 soal untuk melihat skor TWK, TIU, TKP beserta
          pembahasannya. Masuk terlebih dahulu agar hasil Anda tersimpan.
        </p>
        <TryoutLink label="Mulai Tryout" />
      </StatePanel>
    );
  }
  return <ResultView result={latest} saved={false} />;
}
