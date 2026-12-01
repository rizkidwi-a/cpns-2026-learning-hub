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
      className="inline-flex min-h-11 items-center gap-2 rounded-md text-sm font-medium text-primary transition-smooth hover:underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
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
      className="mx-auto max-w-md rounded-lg border border-border bg-card p-8 text-center shadow-card"
      data-ocid="lembar.empty_state"
    >
      <FileQuestion
        className="mx-auto h-10 w-10 text-muted-foreground"
        aria-hidden
      />
      <h1 className="mt-4 font-display text-2xl font-bold text-foreground">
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
        className="mx-auto max-w-md rounded-lg border border-destructive/40 bg-card p-8 text-center"
        data-ocid="lembar.error_state"
        role="alert"
      >
        <AlertTriangle
          className="mx-auto h-10 w-10 text-destructive"
          aria-hidden
        />
        <h1 className="mt-4 font-display text-xl font-bold text-foreground">
          Gagal memuat lembar
        </h1>
        <p className="mt-2 break-words text-sm text-muted-foreground">
          {errorMessage(query.error)}. Periksa koneksi Anda lalu coba lagi.
        </p>
        <div className="mt-6 flex flex-wrap items-center justify-center gap-3">
          <Button
            type="button"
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
          className="inline-flex min-h-11 items-center gap-2 rounded-md text-sm font-medium text-primary transition-smooth hover:underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
          data-ocid="lembar.back_link"
        >
          <ArrowLeft className="h-4 w-4" aria-hidden />
          Kembali ke Materi {SECTION_LABEL[lembar.section]}
        </Link>
        <header className="mb-8 mt-4">
          <div className="flex flex-wrap items-center gap-2">
            <span
              className={`rounded-full px-3 py-1 text-xs font-semibold uppercase tracking-wider text-primary-foreground ${cls.bg}`}
              data-ocid="lembar.section_badge"
            >
              {SECTION_LABEL[lembar.section]}
            </span>
            <span className="lembar-num rounded-md bg-primary px-2.5 py-1.5 text-sm uppercase text-primary-foreground">
              {formatLembar(lembar.number)}
            </span>
          </div>
          {lembar.bab ? (
            <p className="mt-4 break-words font-mono text-sm uppercase tracking-wider text-muted-foreground">
              {lembar.bab}
            </p>
          ) : null}
          <h1 className="mt-2 break-words font-display text-3xl font-bold leading-tight text-foreground md:text-5xl">
            {lembar.title}
          </h1>
        </header>
        <LembarContent lembar={lembar} />
      </>
    );
  }

  return (
    <section
      className="mx-auto max-w-5xl px-4 py-8 md:py-12"
      data-ocid="lembar.page"
    >
      {body}
    </section>
  );
}
