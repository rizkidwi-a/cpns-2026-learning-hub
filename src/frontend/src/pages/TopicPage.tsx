import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Skeleton } from "@/components/ui/skeleton";
import { useTopic } from "@/hooks/useQueries";
import { subtestInfo } from "@/lib/cpns";
import { cn } from "@/lib/utils";
import { Link, useParams } from "@tanstack/react-router";
import {
  AlertTriangle,
  ArrowLeft,
  BookOpenText,
  CheckCircle2,
  FileQuestion,
  Lightbulb,
  PencilLine,
  RotateCw,
} from "lucide-react";
import { motion, useReducedMotion } from "motion/react";
import type { ReactNode } from "react";

function parseTopicId(raw: string): bigint | null {
  return /^\d+$/.test(raw) ? BigInt(raw) : null;
}

function BackToMateri() {
  return (
    <Link
      to="/materi"
      data-ocid="topic.back_link"
      className="inline-flex min-h-11 items-center gap-2 rounded-[6px] text-sm font-semibold text-primary underline-offset-4 transition-colors hover:underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
    >
      <ArrowLeft className="h-4 w-4" aria-hidden="true" />
      Kembali ke Materi
    </Link>
  );
}

const SKELETON_LINES = Array.from({ length: 6 }, (_, i) => `line-${i}`);

function TopicSkeleton() {
  return (
    <div
      data-ocid="topic.loading_state"
      aria-busy="true"
      className="space-y-6 rounded-[12px] border border-border bg-card p-5 sm:p-8"
    >
      <Skeleton className="h-6 w-20" />
      <Skeleton className="h-10 w-3/4" />
      <Skeleton className="h-5 w-full max-w-xl" />
      <div className="space-y-3 pt-4">
        {SKELETON_LINES.map((id) => (
          <Skeleton key={id} className="h-4 w-full" />
        ))}
      </div>
      <span className="sr-only">Memuat materi…</span>
    </div>
  );
}

function StateCard({
  ocid,
  icon,
  title,
  description,
  children,
}: {
  ocid: string;
  icon: ReactNode;
  title: string;
  description: string;
  children?: ReactNode;
}) {
  return (
    <div
      data-ocid={ocid}
      className="rounded-[12px] border border-border bg-card px-6 py-12 text-center"
    >
      <div className="mx-auto mb-4 grid h-12 w-12 place-items-center rounded-[6px] border border-border bg-muted/40 text-primary">
        {icon}
      </div>
      <h1 className="font-display text-2xl font-bold tracking-tight">
        {title}
      </h1>
      <p className="mx-auto mt-2 max-w-md text-muted-foreground">
        {description}
      </p>
      <div className="mt-6 flex flex-wrap justify-center gap-3">
        {children}
        <Button
          asChild
          variant="outline"
          className="min-h-11 rounded-[6px] shadow-none"
        >
          <Link to="/materi" data-ocid="topic.state_materi_link">
            Lihat semua materi
          </Link>
        </Button>
      </div>
    </div>
  );
}

export default function TopicPage() {
  const { topicId } = useParams({ from: "/materi/$topicId" });
  const id = parseTopicId(topicId);
  const { data: topic, isPending, isError, refetch, isFetching } = useTopic(id);
  const reduceMotion = useReducedMotion();

  let content: ReactNode;

  if (id === null) {
    content = (
      <StateCard
        ocid="topic.empty_state"
        icon={<FileQuestion className="h-6 w-6" aria-hidden="true" />}
        title="Materi tidak ditemukan"
        description="Alamat materi tidak valid. Pilih materi dari daftar untuk mulai belajar."
      />
    );
  } else if (isPending) {
    content = <TopicSkeleton />;
  } else if (isError) {
    content = (
      <StateCard
        ocid="topic.error_state"
        icon={
          <AlertTriangle
            className="h-6 w-6 text-destructive"
            aria-hidden="true"
          />
        }
        title="Gagal memuat materi"
        description="Terjadi kendala saat mengambil materi. Periksa koneksi Anda lalu coba lagi."
      >
        <Button
          type="button"
          data-ocid="topic.retry_button"
          className="min-h-11 rounded-[6px] shadow-none"
          disabled={isFetching}
          onClick={() => void refetch()}
        >
          <RotateCw
            className={cn("mr-2 h-4 w-4", isFetching && "animate-spin")}
            aria-hidden="true"
          />
          Coba lagi
        </Button>
      </StateCard>
    );
  } else if (!topic) {
    content = (
      <StateCard
        ocid="topic.empty_state"
        icon={<FileQuestion className="h-6 w-6" aria-hidden="true" />}
        title="Materi tidak ditemukan"
        description="Materi ini tidak tersedia atau sudah dihapus. Silakan pilih materi lain."
      />
    );
  } else {
    const info = subtestInfo(topic.subtest);
    const paragraphs = topic.body
      .split(/\n\s*\n|\n/)
      .map((p) => p.trim())
      .filter(Boolean);

    content = (
      <motion.article
        data-ocid="topic.article"
        className="min-w-0 rounded-[12px] border border-border bg-card p-5 sm:p-8 md:p-10"
        initial={reduceMotion ? false : { opacity: 0, y: 12 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.3, ease: "easeOut" }}
      >
        <header className="border-b border-border pb-5 sm:pb-6">
          <Badge
            variant="outline"
            data-ocid="topic.subtest_badge"
            className={cn(
              "max-w-full whitespace-normal rounded-[6px] px-2.5 py-1 font-mono font-semibold tracking-wide",
              info.badgeClass,
            )}
          >
            {info.code} · {info.name}
          </Badge>
          <h1 className="mt-3 break-words font-display text-3xl font-bold leading-tight tracking-tight md:text-4xl">
            {topic.title}
          </h1>
          <p className="mt-3 break-words text-base leading-relaxed text-muted-foreground sm:text-lg">
            {topic.summary}
          </p>
        </header>

        <div
          data-ocid="topic.body"
          className="mt-6 max-w-prose space-y-4 font-body text-base leading-relaxed text-foreground sm:space-y-5 sm:leading-8"
        >
          {paragraphs.map((p, i) => (
            // biome-ignore lint/suspicious/noArrayIndexKey: static paragraphs derived from body text
            <p key={`p-${i}`} className="break-words">
              {p}
            </p>
          ))}
        </div>

        {topic.tips.length > 0 && (
          <section
            data-ocid="topic.tips.section"
            aria-labelledby="tips-heading"
            className="mt-8 rounded-[10px] border border-border border-l-2 border-l-accent bg-muted/40 p-4 sm:p-6"
          >
            <h2
              id="tips-heading"
              className="flex items-center gap-3 font-display text-lg font-bold sm:text-xl"
            >
              <span
                className={cn(
                  "grid h-9 w-9 shrink-0 place-items-center rounded-[6px] border",
                  info.badgeClass,
                )}
              >
                <Lightbulb className="h-4 w-4" aria-hidden="true" />
              </span>
              Tips menjawab soal
            </h2>
            <ul data-ocid="topic.tips.list" className="mt-4 space-y-3">
              {topic.tips.map((tip, i) => (
                <li
                  key={tip}
                  data-ocid={`topic.tips.item.${i + 1}`}
                  className="flex gap-3 leading-relaxed"
                >
                  <CheckCircle2
                    className={cn("mt-1 h-4 w-4 shrink-0", info.textClass)}
                    aria-hidden="true"
                  />
                  <span className="min-w-0 break-words">{tip}</span>
                </li>
              ))}
            </ul>
          </section>
        )}

        <nav
          aria-label="Langkah berikutnya"
          className="mt-8 flex flex-col gap-3 border-t border-border pt-5 sm:flex-row"
        >
          <Button asChild className="min-h-11 rounded-[6px] shadow-none">
            <Link to="/latihan" data-ocid="topic.latihan_link">
              <PencilLine className="mr-2 h-4 w-4" aria-hidden="true" />
              Latihan soal {info.code}
            </Link>
          </Button>
          <Button
            asChild
            variant="outline"
            className="min-h-11 rounded-[6px] shadow-none"
          >
            <Link to="/materi" data-ocid="topic.materi_link">
              <BookOpenText className="mr-2 h-4 w-4" aria-hidden="true" />
              Materi lainnya
            </Link>
          </Button>
        </nav>
      </motion.article>
    );
  }

  return (
    <section
      data-ocid="topic.page"
      className="mx-auto max-w-[1160px] px-4 py-6 md:px-8 md:py-8"
    >
      <div className="mx-auto max-w-3xl">
        <div className="mb-3 sm:mb-4">
          <BackToMateri />
        </div>
        {content}
      </div>
    </section>
  );
}
