import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { SKD, SUBTESTS, SUBTEST_ORDER } from "@/lib/cpns";
import { namaPaket } from "@/lib/paket";
import { HISTORY_KEY, type RingkasanBab, riwayatBab } from "@/lib/tryoutBab";
import { Link } from "@tanstack/react-router";
import { ClipboardList, History, RotateCcw } from "lucide-react";
import { useEffect, useState } from "react";

function lulus(result: RingkasanBab) {
  return SUBTEST_ORDER.every((s) => result[s] >= SUBTESTS[s].passingGrade);
}

const formatWaktu = new Intl.DateTimeFormat("id-ID", {
  dateStyle: "medium",
  timeStyle: "short",
});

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

function ResultRow({ result, index }: { result: RingkasanBab; index: number }) {
  const passed = lulus(result);
  const nama = namaPaket(result.bab);
  const waktu = new Date(result.waktu);
  return (
    <li
      data-ocid={`riwayat.item.${index}`}
      className="relative flex flex-col gap-4 rounded-[12px] border border-border bg-card p-3.5 md:flex-row md:items-center md:p-5"
    >
      <div className="flex min-w-0 flex-wrap items-center justify-between gap-2.5 md:w-40 md:shrink-0 md:flex-col md:items-start xl:w-48">
        <div className="min-w-0">
          <p className="font-mono text-xs font-semibold uppercase tracking-wider text-primary">
            {nama}
          </p>
          <p className="mt-1 text-sm font-semibold text-foreground">
            {Number.isNaN(waktu.getTime()) ? (
              "Tanggal tidak tersedia"
            ) : (
              <time dateTime={waktu.toISOString()}>
                {formatWaktu.format(waktu)}
              </time>
            )}
          </p>
        </div>
        <StatusBadge passed={passed} />
      </div>

      <dl className="grid min-w-0 flex-1 grid-cols-4 divide-x divide-border">
        {SUBTEST_ORDER.map((s) => {
          const info = SUBTESTS[s];
          const score = result[s];
          const ok = score >= info.passingGrade;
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

      <div className="flex flex-wrap gap-2 md:flex-col">
        {result.jawaban ? (
          <Link
            to="/riwayat/$waktu"
            params={{ waktu: String(result.waktu) }}
            aria-label={`Lihat pembahasan ${nama}, ${waktu.toLocaleString("id-ID")}`}
            className="flex min-h-11 items-center justify-center rounded-[6px] bg-primary px-3 text-sm font-semibold text-primary-foreground after:absolute after:inset-0 after:rounded-[12px] hover:after:ring-2 hover:after:ring-primary/40"
          >
            Lihat Pembahasan
          </Link>
        ) : (
          <span className="self-center text-xs text-muted-foreground">
            Hanya ringkasan
          </span>
        )}
        <Button
          asChild
          variant="outline"
          className="relative min-h-11 rounded-[6px] shadow-none"
          data-ocid={`riwayat.ulangi_button.${index}`}
        >
          <Link
            to="/tryout/$slug"
            params={{ slug: `bab-${result.bab}` }}
            aria-label={`Ulangi ${nama}`}
          >
            <RotateCcw className="h-4 w-4" aria-hidden="true" />
            Ulangi Paket
          </Link>
        </Button>
      </div>
    </li>
  );
}

function bacaRiwayat() {
  return riwayatBab()
    .sort((a, b) => b.waktu - a.waktu)
    .slice(0, 50);
}

export default function RiwayatPage() {
  const [results, setResults] = useState(bacaRiwayat);
  useEffect(() => {
    function refresh(event: StorageEvent) {
      if (event.key === HISTORY_KEY || event.key === null)
        setResults(bacaRiwayat());
    }
    window.addEventListener("storage", refresh);
    return () => window.removeEventListener("storage", refresh);
  }, []);
  const passedCount = results.filter(lulus).length;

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
              ? `${results.length} tryout tercatat · ${passedCount} memenuhi ambang batas`
              : "Pantau perkembangan nilai SKD Anda dari setiap tryout."}
          </p>
          <p className="mt-1 text-sm leading-relaxed text-muted-foreground">
            Skor dan jawaban 50 tryout terakhir tersimpan di browser ini. Hasil
            lama tanpa data jawaban hanya menampilkan ringkasan.
          </p>
        </div>
        {results.length > 0 && (
          <Button
            asChild
            className="min-h-11 rounded-[6px] shadow-none"
            data-ocid="riwayat.primary_button"
          >
            <Link to="/tryout">Mulai Tryout Baru</Link>
          </Button>
        )}
      </header>

      {results.length === 0 ? (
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
            Kerjakan tryout SKD {SKD.totalQuestions} soal dalam{" "}
            {SKD.durationMinutes} menit. Ringkasan skor muncul di sini jika
            penyimpanan browser tersedia.
          </p>
          <Button
            asChild
            className="mt-6 min-h-11 rounded-[6px] shadow-none"
            data-ocid="riwayat.empty_state.primary_button"
          >
            <Link to="/tryout">Mulai Tryout</Link>
          </Button>
        </div>
      ) : (
        <ul data-ocid="riwayat.list" className="space-y-3">
          {results.map((r, i) => (
            <ResultRow
              key={`${r.waktu}-${r.bab}-${i}`}
              result={r}
              index={i + 1}
            />
          ))}
        </ul>
      )}
    </section>
  );
}
