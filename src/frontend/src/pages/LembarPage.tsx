import { LembarContent } from "@/components/cheatsheet/LembarContent";
import { Button } from "@/components/ui/button";
import { Skeleton } from "@/components/ui/skeleton";
import { errorMessage, useLembar } from "@/hooks/useQueries";
import {
  SECTION_CLASSES,
  SECTION_LABEL,
  formatLembar,
  parseLembarNumber,
  sectionToTab,
} from "@/lib/cheatsheet";
import { Link, useParams } from "@tanstack/react-router";
import {
  AlertTriangle,
  ArrowLeft,
  FileQuestion,
  FileText,
  RotateCcw,
} from "lucide-react";
import type { ReactNode } from "react";

const SKELETON_CUES = Array.from({ length: 4 }, (_, i) => `cue-${i}`);
const SKELETON_LINES = Array.from({ length: 6 }, (_, i) => `line-${i}`);

function BackToMateri({ label = "Kembali ke Materi" }: { label?: string }) {
  return (
    <Link
      to="/materi"
      search={{}}
      className="inline-flex min-h-11 items-center gap-2 rounded-[6px] text-sm font-semibold text-primary underline-offset-4 hover:underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
      data-ocid="lembar.back_link"
    >
      <ArrowLeft className="h-4 w-4" aria-hidden />
      {label}
    </Link>
  );
}

function LembarSkeleton() {
  return (
    <div className="space-y-6" data-ocid="lembar.loading_state">
      <Skeleton className="h-6 w-28" />
      <Skeleton className="h-10 w-3/4" />
      <div className="cornell-sheet">
        <div className="cornell-cue space-y-4">
          {SKELETON_CUES.map((id) => (
            <div key={id} className="space-y-2">
              <Skeleton className="h-4 w-4/5" />
              <Skeleton className="h-3 w-3/5" />
            </div>
          ))}
        </div>
        <div className="cornell-notes space-y-3">
          {SKELETON_LINES.map((id) => (
            <Skeleton key={id} className="h-4 w-full" />
          ))}
        </div>
      </div>
      <Skeleton className="h-32 w-full" />
    </div>
  );
}

function NotFound() {
  return (
    <div
      className="mx-auto max-w-md rounded-[12px] border border-border bg-card p-6 text-center sm:p-8"
      data-ocid="lembar.empty_state"
    >
      <span className="mx-auto grid h-12 w-12 place-items-center rounded-[6px] border border-border bg-muted/40 text-primary">
        <FileQuestion className="h-6 w-6" aria-hidden="true" />
      </span>
      <h1 className="mt-4 font-display text-2xl font-bold tracking-tight text-foreground">
        Lembar tidak ditemukan
      </h1>
      <p className="mt-2 text-sm text-muted-foreground">
        Nomor lembar ini tidak tersedia di Cheatsheet SKD. Pilih lembar lain
        dari halaman Materi.
      </p>
      <div className="mt-6 flex justify-center">
        <BackToMateri label="Buka halaman Materi" />
      </div>
    </div>
  );
}

export default function LembarPage() {
  const { nomor } = useParams({ from: "/materi/lembar/$nomor" });
  const number = parseLembarNumber(nomor);
  const query = useLembar(number);

  let body: ReactNode;
  if (number === null) {
    body = <NotFound />;
  } else if (query.isError) {
    body = (
      <div
        className="mx-auto max-w-md rounded-[12px] border border-border bg-card p-6 text-center sm:p-8"
        data-ocid="lembar.error_state"
        role="alert"
      >
        <span className="mx-auto grid h-12 w-12 place-items-center rounded-[6px] bg-destructive/10 text-destructive">
          <AlertTriangle className="h-6 w-6" aria-hidden="true" />
        </span>
        <h1 className="mt-4 font-display text-2xl font-bold tracking-tight text-foreground">
          Gagal memuat lembar
        </h1>
        <p className="mt-2 break-words text-sm text-muted-foreground">
          {errorMessage(query.error)}. Periksa koneksi Anda lalu coba lagi.
        </p>
        <div className="mt-6 flex flex-wrap items-center justify-center gap-3">
          <Button
            type="button"
            className="min-h-11 rounded-[6px] shadow-none"
            onClick={() => void query.refetch()}
            data-ocid="lembar.retry_button"
          >
            <RotateCcw className="mr-2 h-4 w-4" aria-hidden />
            Coba lagi
          </Button>
          <BackToMateri />
        </div>
      </div>
    );
  } else if (query.isPending) {
    body = <LembarSkeleton />;
  } else if (!query.data) {
    body = <NotFound />;
  } else {
    const lembar = query.data;
    const cls = SECTION_CLASSES[lembar.section];
    body = (
      <>
        <Link
          to="/materi"
          search={{ tab: sectionToTab(lembar.section) }}
          className="inline-flex min-h-11 items-center gap-2 rounded-[6px] text-sm font-semibold text-primary underline-offset-4 hover:underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
          data-ocid="lembar.back_link"
        >
          <ArrowLeft className="h-4 w-4 shrink-0" aria-hidden="true" />
          Kembali ke Materi {SECTION_LABEL[lembar.section]}
        </Link>
        <header className="mb-5 mt-3 border-b border-border pb-5 sm:mb-7 sm:mt-4 sm:pb-6">
          <div className="flex flex-wrap items-center gap-2">
            <span
              className={`mr-0.5 grid h-8 w-8 shrink-0 place-items-center rounded-[6px] ${cls.soft} ${cls.text}`}
            >
              <FileText className="h-4 w-4" aria-hidden="true" />
            </span>
            <span
              className={`rounded-[6px] px-2.5 py-1 font-mono text-xs font-semibold tracking-wide ${cls.soft} ${cls.text}`}
              data-ocid="lembar.section_badge"
            >
              {SECTION_LABEL[lembar.section]}
            </span>
            <span className="rounded-[6px] border border-border bg-card px-2.5 py-1 font-mono text-xs font-semibold uppercase tracking-wide text-muted-foreground">
              {formatLembar(lembar.number)}
            </span>
          </div>
          {lembar.bab ? (
            <p className="mt-4 max-w-4xl break-words font-mono text-xs font-semibold uppercase tracking-wider text-muted-foreground">
              {lembar.bab}
            </p>
          ) : null}
          <h1 className="mt-2 max-w-4xl break-words font-display text-3xl font-bold leading-tight tracking-tight text-foreground md:text-4xl">
            {lembar.title}
          </h1>
        </header>
        <LembarContent lembar={lembar} />
      </>
    );
  }

  return (
    <section
      className="mx-auto min-w-0 max-w-[1160px] px-4 py-6 md:px-8 md:py-8 [&_.cornell-cue]:border-b [&_.cornell-cue]:border-border [&_.cornell-sheet]:rounded-[12px] [&_.cornell-sheet]:shadow-none md:[&_.cornell-cue]:border-b-0 md:[&_.cornell-cue]:border-r md:[&_.cornell-sheet]:grid-cols-[minmax(0,min(17rem,33%))_minmax(0,1fr)]"
      data-ocid="lembar.page"
    >
      {body}
    </section>
  );
}
