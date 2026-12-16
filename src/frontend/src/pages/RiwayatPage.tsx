import { type ResultSummary, Subtest } from "@/backend";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Skeleton } from "@/components/ui/skeleton";
import { useMyResults } from "@/hooks/useQueries";
import { SUBTESTS, SUBTEST_ORDER, formatDateTime } from "@/lib/cpns";
import { namaPaket } from "@/lib/paket";
import { riwayatBab } from "@/lib/tryoutBab";
import { useInternetIdentity } from "@caffeineai/core-infrastructure";
import { Link } from "@tanstack/react-router";
import {
  AlertTriangle,
  ChevronRight,
  ClipboardList,
  History,
  RotateCcw,
} from "lucide-react";
import { useMemo } from "react";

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
          ? "rounded-[6px] border-success/30 bg-success/10 font-semibold text-success"
          : "rounded-[6px] border-destructive/30 bg-destructive/10 font-semibold text-destructive"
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
        className="group flex flex-col gap-4 rounded-[12px] border border-border bg-card p-3.5 transition-colors duration-200 hover:border-primary/40 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring md:flex-row md:items-center md:gap-4 md:p-5"
      >
        <div className="flex min-w-0 flex-wrap items-center justify-between gap-2.5 md:w-40 md:shrink-0 md:flex-col md:items-start xl:w-48">
          <div className="min-w-0">
            <p className="font-mono text-xs font-semibold uppercase tracking-wider text-primary">
              Tryout SKD
            </p>
            <p className="mt-1 text-sm font-semibold text-foreground">
              {formatDateTime(result.createdAt)}
            </p>
          </div>
          <span className="md:hidden">
            <StatusBadge passed={result.passed} />
          </span>
        </div>

        <dl className="grid min-w-0 flex-1 grid-cols-4 divide-x divide-border">
          {SUBTEST_ORDER.map((s) => {
            const info = SUBTESTS[s];
            const { score, ok } = subScore(result, s);
            return (
              <div key={s} className="min-w-0 px-2 py-1 sm:px-3">
                <dt
                  className={`font-mono text-xs font-semibold ${info.textClass}`}
                >
                  {info.code}
                </dt>
                <dd
                  className={`mt-0.5 text-base font-bold tabular-nums sm:text-lg ${ok ? "text-foreground" : "text-destructive"}`}
                >
                  {score.toString()}
                </dd>
              </div>
            );
          })}
          <div className="min-w-0 rounded-r-[6px] bg-muted/50 px-2 py-1 text-primary sm:px-3">
            <dt className="font-mono text-xs font-semibold">Total</dt>
            <dd className="mt-0.5 text-base font-bold tabular-nums sm:text-lg">
              {result.total.toString()}
            </dd>
          </div>
        </dl>

        <div className="hidden shrink-0 items-center gap-2 md:flex">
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
  const { data, isPending, isError, refetch, isFetching } = useMyResults();
  const { identity } = useInternetIdentity();
  const principal = identity?.getPrincipal();
  const localResults =
    principal && !principal.isAnonymous() ? riwayatBab(principal.toText()) : [];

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
      className="mx-auto max-w-[1160px] px-4 py-8 md:px-8 md:py-12"
    >
      <header className="mb-6 flex flex-col items-start gap-4 border-b border-border pb-5 md:mb-8 md:flex-row md:items-end md:justify-between md:pb-6">
        <div>
          <p className="flex items-center gap-2.5 font-mono text-xs font-semibold uppercase tracking-wider text-primary">
            <span className="grid h-8 w-8 shrink-0 place-items-center rounded-[6px] border border-border bg-card">
              <History className="h-4 w-4" aria-hidden="true" />
            </span>
            Riwayat Anda
          </p>
          <h1 className="mt-3 font-display text-3xl font-bold tracking-tight text-foreground md:text-4xl">
            Riwayat Tryout
          </h1>
          <p className="mt-3 text-sm leading-relaxed text-muted-foreground sm:text-base">
            {results.length > 0
              ? `${results.length} tryout tersimpan di akun · ${passedCount} memenuhi ambang batas`
              : "Pantau perkembangan nilai SKD Anda dari setiap tryout."}
          </p>
        </div>
        {(results.length > 0 || localResults.length > 0) && (
          <Button
            asChild
            className="min-h-11 rounded-[6px] shadow-none"
            data-ocid="riwayat.primary_button"
          >
            <Link to="/tryout">Mulai Tryout Baru</Link>
          </Button>
        )}
      </header>

      {isPending ? (
        <ul
          data-ocid="riwayat.loading_state"
          className="space-y-3"
          aria-busy="true"
        >
          {Array.from({ length: 4 }, (_, i) => `skeleton-${i}`).map((id) => (
            <li key={id}>
              <Skeleton className="h-32 w-full rounded-[12px] md:h-24" />
            </li>
          ))}
        </ul>
      ) : isError ? (
        <div
          data-ocid="riwayat.error_state"
          className="flex flex-col items-center rounded-[12px] border border-border bg-card px-6 py-12 text-center"
        >
          <span className="mb-4 grid h-12 w-12 place-items-center rounded-[6px] bg-destructive/10 text-destructive">
            <AlertTriangle className="h-6 w-6" aria-hidden="true" />
          </span>
          <h2 className="font-display text-xl font-semibold text-foreground">
            Gagal memuat riwayat tryout dari server
          </h2>
          <p className="mt-1 max-w-md text-sm text-muted-foreground">
            Periksa koneksi Anda lalu coba lagi.
          </p>
          <Button
            type="button"
            variant="outline"
            className="mt-5 min-h-11 rounded-[6px] shadow-none"
            onClick={() => void refetch()}
            disabled={isFetching}
            data-ocid="riwayat.retry_button"
          >
            <RotateCcw className="mr-2 h-4 w-4" aria-hidden="true" />
            {isFetching ? "Memuat ulang…" : "Coba Lagi"}
          </Button>
        </div>
      ) : results.length === 0 && localResults.length === 0 ? (
        <div
          data-ocid="riwayat.empty_state"
          className="flex flex-col items-center rounded-[12px] border border-border bg-card px-6 py-12 text-center md:py-16"
        >
          <div className="mb-4 grid h-12 w-12 place-items-center rounded-[6px] border border-border bg-muted/40 text-primary">
            <ClipboardList className="h-6 w-6" aria-hidden="true" />
          </div>
          <h2 className="font-display text-xl font-semibold text-foreground">
            Belum ada riwayat tryout
          </h2>
          <p className="mt-2 max-w-md text-sm text-muted-foreground">
            Kerjakan tryout SKD 110 soal dalam 100 menit. Ringkasan skor paket
            tersimpan di browser ini, bukan di akun Anda.
          </p>
          <Button
            asChild
            className="mt-6 min-h-11 rounded-[6px] shadow-none"
            data-ocid="riwayat.empty_state.primary_button"
          >
            <Link to="/tryout">Mulai Tryout</Link>
          </Button>
        </div>
      ) : null}

      {results.length > 0 && (
        <ul data-ocid="riwayat.list" className="space-y-3">
          {results.map((r, i) => (
            <ResultRow key={r.id.toString()} result={r} index={i + 1} />
          ))}
        </ul>
      )}

      {localResults.length > 0 && (
        <section aria-labelledby="riwayat-lokal" className="mt-6 space-y-3">
          <h2
            id="riwayat-lokal"
            className="font-display text-xl font-semibold text-foreground"
          >
            Ringkasan paket tersimpan di browser ini
          </h2>
          <ul className="space-y-3">
            {localResults.map((r) => (
              <li
                key={`${r.bab}-${r.waktu}`}
                className="flex flex-wrap items-center justify-between gap-3 rounded-[12px] border border-border bg-card p-3.5 md:p-5"
              >
                <div>
                  <p className="font-mono text-xs font-semibold uppercase tracking-wider text-primary">
                    {namaPaket(r.bab)}
                  </p>
                  <p className="mt-1 text-sm font-semibold text-foreground">
                    {new Date(r.waktu).toLocaleString("id-ID", {
                      dateStyle: "medium",
                      timeStyle: "short",
                    })}
                  </p>
                </div>
                <p className="text-sm font-semibold tabular-nums text-foreground">
                  {SUBTEST_ORDER.map((s) => (
                    <span key={s} className="mr-3 inline-block">
                      <span className={SUBTESTS[s].textClass}>
                        {SUBTESTS[s].code}
                      </span>{" "}
                      {r[s]}
                    </span>
                  ))}
                  <span className="inline-block">Total {r.total}</span>
                </p>
                <StatusBadge
                  passed={SUBTEST_ORDER.every(
                    (s) => r[s] >= SUBTESTS[s].passingGrade,
                  )}
                />
              </li>
            ))}
          </ul>
        </section>
      )}
    </section>
  );
}
