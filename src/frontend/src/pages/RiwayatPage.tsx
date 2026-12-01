import { type ResultSummary, Subtest } from "@/backend";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Skeleton } from "@/components/ui/skeleton";
import { useMyResults } from "@/hooks/useQueries";
import { SUBTESTS, SUBTEST_ORDER, formatDateTime } from "@/lib/cpns";
import { Link } from "@tanstack/react-router";
import {
  AlertTriangle,
  ChevronRight,
  ClipboardList,
  History,
  RotateCcw,
} from "lucide-react";
import { useEffect, useMemo } from "react";

function subScore(
  r: ResultSummary,
  s: Subtest,
): { score: bigint; ok: boolean } {
  if (s === Subtest.twk) return { score: r.twkScore, ok: r.twkPassed };
  if (s === Subtest.tiu) return { score: r.tiuScore, ok: r.tiuPassed };
  return { score: r.tkpScore, ok: r.tkpPassed };
}

function StatusBadge({ passed }: { passed: boolean }) {
  return (
    <Badge
      variant="outline"
      className={
        passed
          ? "border-primary/30 bg-primary/10 text-primary"
          : "border-destructive/30 bg-destructive/10 text-destructive"
      }
    >
      {passed ? "Lulus" : "Tidak Lulus"}
    </Badge>
  );
}

function ResultRow({
  result,
  index,
}: { result: ResultSummary; index: number }) {
  return (
    <li>
      <Link
        to="/hasil/$resultId"
        params={{ resultId: result.id.toString() }}
        data-ocid={`riwayat.item.${index}`}
        className="group flex flex-col gap-4 rounded-lg border border-border bg-card p-4 transition-colors duration-200 hover:border-primary/40 hover:bg-muted/40 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring md:flex-row md:items-center md:gap-6 md:p-5"
      >
        <div className="flex min-w-0 items-center justify-between gap-3 md:w-56 md:flex-col md:items-start">
          <div className="min-w-0">
            <p className="text-xs font-medium uppercase tracking-wider text-muted-foreground">
              Tryout SKD
            </p>
            <p className="truncate font-medium text-foreground">
              {formatDateTime(result.createdAt)}
            </p>
          </div>
          <span className="md:hidden">
            <StatusBadge passed={result.passed} />
          </span>
        </div>

        <dl className="grid flex-1 grid-cols-4 gap-2">
          {SUBTEST_ORDER.map((s) => {
            const info = SUBTESTS[s];
            const { score, ok } = subScore(result, s);
            return (
              <div
                key={s}
                className={`rounded-md border-t-2 bg-muted/50 px-3 py-2 ${info.ruleClass}`}
              >
                <dt className={`text-xs font-semibold ${info.textClass}`}>
                  {info.code}
                </dt>
                <dd
                  className={`font-mono text-lg font-semibold tabular-nums ${ok ? "text-foreground" : "text-destructive"}`}
                >
                  {score.toString()}
                </dd>
              </div>
            );
          })}
          <div className="rounded-md border-t-2 border-t-foreground bg-muted/50 px-3 py-2">
            <dt className="text-xs font-semibold text-foreground">Total</dt>
            <dd className="font-mono text-lg font-bold tabular-nums text-foreground">
              {result.total.toString()}
            </dd>
          </div>
        </dl>

        <div className="hidden items-center gap-3 md:flex">
          <StatusBadge passed={result.passed} />
          <ChevronRight
            aria-hidden="true"
            className="h-5 w-5 text-muted-foreground transition-transform duration-200 group-hover:translate-x-0.5"
          />
        </div>
      </Link>
    </li>
  );
}

export default function RiwayatPage() {
  const { data, isLoading, isError, refetch, isFetching } = useMyResults();

  useEffect(() => {
    void refetch();
  }, [refetch]);

  const results = useMemo(
    () =>
      [...(data ?? [])].sort((a, b) =>
        b.createdAt > a.createdAt ? 1 : b.createdAt < a.createdAt ? -1 : 0,
      ),
    [data],
  );
  const passedCount = results.filter((r) => r.passed).length;

  return (
    <section
      data-ocid="riwayat.page"
      className="container max-w-5xl px-4 py-10 md:px-8 md:py-16"
    >
      <header className="mb-8 flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
        <div>
          <p className="mb-2 flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-muted-foreground">
            <History className="h-4 w-4" aria-hidden="true" />
            Riwayat Anda
          </p>
          <h1 className="font-display text-3xl font-bold text-foreground md:text-4xl">
            Riwayat Tryout
          </h1>
          <p className="mt-2 text-muted-foreground">
            {results.length > 0
              ? `${results.length} tryout tercatat · ${passedCount} lulus passing grade`
              : "Pantau perkembangan nilai SKD Anda dari setiap tryout."}
          </p>
        </div>
        {results.length > 0 && (
          <Button asChild data-ocid="riwayat.primary_button">
            <Link to="/tryout">Mulai Tryout Baru</Link>
          </Button>
        )}
      </header>

      {isLoading ? (
        <ul
          data-ocid="riwayat.loading_state"
          className="space-y-3"
          aria-busy="true"
        >
          {Array.from({ length: 4 }, (_, i) => `skeleton-${i}`).map((id) => (
            <li key={id}>
              <Skeleton className="h-28 w-full rounded-lg md:h-20" />
            </li>
          ))}
        </ul>
      ) : isError ? (
        <div
          data-ocid="riwayat.error_state"
          className="flex flex-col items-center rounded-lg border border-destructive/30 bg-destructive/5 px-6 py-12 text-center"
        >
          <AlertTriangle
            className="mb-3 h-10 w-10 text-destructive"
            aria-hidden="true"
          />
          <h2 className="text-lg font-semibold text-foreground">
            Gagal memuat riwayat tryout
          </h2>
          <p className="mt-1 max-w-md text-sm text-muted-foreground">
            Periksa koneksi Anda lalu coba lagi.
          </p>
          <Button
            type="button"
            variant="outline"
            className="mt-5"
            onClick={() => void refetch()}
            disabled={isFetching}
            data-ocid="riwayat.retry_button"
          >
            <RotateCcw className="mr-2 h-4 w-4" aria-hidden="true" />
            {isFetching ? "Memuat ulang…" : "Coba Lagi"}
          </Button>
        </div>
      ) : results.length === 0 ? (
        <div
          data-ocid="riwayat.empty_state"
          className="flex flex-col items-center rounded-lg border border-dashed border-border bg-card px-6 py-14 text-center"
        >
          <div className="mb-4 flex h-14 w-14 items-center justify-center rounded-full bg-primary/10">
            <ClipboardList
              className="h-7 w-7 text-primary"
              aria-hidden="true"
            />
          </div>
          <h2 className="font-display text-xl font-semibold text-foreground">
            Belum ada riwayat tryout
          </h2>
          <p className="mt-2 max-w-md text-sm text-muted-foreground">
            Kerjakan tryout SKD 110 soal dalam 100 menit. Hasil dan pembahasan
            akan tersimpan di sini.
          </p>
          <Button
            asChild
            className="mt-6"
            data-ocid="riwayat.empty_state.primary_button"
          >
            <Link to="/tryout">Mulai Tryout</Link>
          </Button>
        </div>
      ) : (
        <ul data-ocid="riwayat.list" className="space-y-3">
          {results.map((r, i) => (
            <ResultRow key={r.id.toString()} result={r} index={i + 1} />
          ))}
        </ul>
      )}
    </section>
  );
}
