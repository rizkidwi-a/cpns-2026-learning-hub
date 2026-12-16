import { Subtest, type TopicSummary } from "@/backend";
import { LembarCard } from "@/components/cheatsheet/LembarCard";
import { Button } from "@/components/ui/button";
import { Skeleton } from "@/components/ui/skeleton";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { errorMessage, useListLembar, useListTopics } from "@/hooks/useQueries";
import {
  CheatsheetSection,
  MATERI_TABS,
  type MateriTab,
  SECTION_CLASSES,
  SECTION_TAB,
} from "@/lib/cheatsheet";
import { SUBTEST_ORDER, subtestInfo } from "@/lib/cpns";
import { cn } from "@/lib/utils";
import { Link, useNavigate, useSearch } from "@tanstack/react-router";
import {
  AlertTriangle,
  ArrowRight,
  BookOpen,
  BrainCircuit,
  FileText,
  Landmark,
  RotateCcw,
  UsersRound,
  Zap,
} from "lucide-react";
import { useEffect, useState } from "react";

const SKELETON_IDS = Array.from({ length: 6 }, (_, i) => `skeleton-${i}`);
const CONNECTION_GRACE_MS = 5_000;

const SUBTEST_SECTION: Record<Subtest, CheatsheetSection> = {
  [Subtest.twk]: CheatsheetSection.twk,
  [Subtest.tiu]: CheatsheetSection.tiu,
  [Subtest.tkp]: CheatsheetSection.tkp,
};

const SUBTEST_ICON = {
  [Subtest.twk]: Landmark,
  [Subtest.tiu]: BrainCircuit,
  [Subtest.tkp]: UsersRound,
};

const LEMBAR_RANGE: Record<CheatsheetSection, string> = {
  [CheatsheetSection.twk]: "Lembar 01–25",
  [CheatsheetSection.tiu]: "Lembar 26–36",
  [CheatsheetSection.tkp]: "Lembar 37–46",
  [CheatsheetSection.kompilasi]: "Lembar 47–50",
};

function isMateriTab(value: string): value is MateriTab {
  return (MATERI_TABS as readonly string[]).includes(value);
}

function RetryState({
  ocid,
  title,
  error,
  onRetry,
  retrying,
}: {
  ocid: string;
  title: string;
  error: unknown;
  onRetry: () => void;
  retrying: boolean;
}) {
  return (
    <div
      data-ocid={ocid}
      role="alert"
      className="flex flex-col items-center rounded-[12px] border border-border bg-card px-6 py-10 text-center"
    >
      <span className="grid h-11 w-11 place-items-center rounded-[6px] bg-destructive/10 text-destructive">
        <AlertTriangle className="h-5 w-5" aria-hidden="true" />
      </span>
      <h3 className="mt-3 font-display text-lg font-semibold">{title}</h3>
      <p className="mt-1 max-w-md text-sm text-muted-foreground">
        {errorMessage(error)}
      </p>
      <Button
        type="button"
        variant="outline"
        className="mt-5 min-h-11 rounded-[6px] shadow-none"
        onClick={onRetry}
        disabled={retrying}
        data-ocid={`${ocid.replace(/\.error_state$/, "")}.retry_button`}
      >
        <RotateCcw className="mr-2 h-4 w-4" />
        {retrying ? "Memuat ulang…" : "Coba Lagi"}
      </Button>
    </div>
  );
}

function TopicCard({ topic, index }: { topic: TopicSummary; index: number }) {
  const info = subtestInfo(topic.subtest);
  const tone = SECTION_CLASSES[SUBTEST_SECTION[topic.subtest]];
  const Icon = SUBTEST_ICON[topic.subtest];
  return (
    <Link
      to="/materi/$topicId"
      params={{ topicId: topic.id.toString() }}
      data-ocid={`materi.topic.item.${index}`}
      className="group flex h-full min-w-0 flex-col rounded-[12px] border border-border bg-card p-4 transition-colors hover:border-primary/40 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 sm:p-5"
    >
      <div className="flex items-center justify-between gap-3">
        <span
          className={cn(
            "grid h-9 w-9 place-items-center rounded-[6px]",
            tone.soft,
            tone.text,
          )}
        >
          <Icon className="h-5 w-5" aria-hidden="true" />
        </span>
        <span
          className={cn(
            "rounded-[6px] border px-2.5 py-0.5 font-mono text-xs font-semibold tracking-wide",
            info.badgeClass,
          )}
        >
          {info.code}
        </span>
      </div>
      <h3 className="mt-4 break-words font-display text-base font-bold leading-snug text-foreground sm:text-lg">
        {topic.title}
      </h3>
      <p className="mt-2 line-clamp-3 flex-1 text-sm leading-relaxed text-muted-foreground">
        {topic.summary}
      </p>
      <span className="mt-4 inline-flex items-center justify-between gap-2 border-t border-border pt-3 text-sm font-semibold text-primary">
        Pelajari materi
        <ArrowRight
          className="h-4 w-4 shrink-0 motion-safe:transition-transform motion-safe:group-hover:translate-x-0.5"
          aria-hidden="true"
        />
      </span>
    </Link>
  );
}

function EmptySubtest({ subtest }: { subtest: Subtest }) {
  const info = subtestInfo(subtest);
  return (
    <div
      data-ocid={`materi.${info.code.toLowerCase()}.empty_state`}
      className="flex flex-col items-center rounded-[12px] border border-dashed border-border bg-card px-6 py-12 text-center"
    >
      <div className="grid h-12 w-12 place-items-center rounded-[6px] border border-border bg-muted/40 text-primary">
        <BookOpen className="h-6 w-6" aria-hidden="true" />
      </div>
      <h3 className="mt-4 font-display text-lg font-semibold">
        Materi {info.code} belum tersedia
      </h3>
      <p className="mt-1 max-w-md text-sm text-muted-foreground">
        Sambil menunggu materi {info.name} ditambahkan, asah kemampuan Anda
        lewat latihan soal.
      </p>
      <Button
        asChild
        className="mt-5 min-h-11 rounded-[6px] shadow-none"
        data-ocid="materi.empty.primary_button"
      >
        <Link to="/latihan">Mulai Latihan Soal</Link>
      </Button>
    </div>
  );
}

function ConnectionState() {
  return (
    <div
      data-ocid="materi.connection.panel"
      className="flex flex-col items-center rounded-[12px] border border-border bg-card px-6 py-10 text-center sm:py-12"
    >
      <span className="grid h-11 w-11 place-items-center rounded-[6px] border border-border bg-muted/40 text-primary">
        <BookOpen className="h-5 w-5" aria-hidden="true" />
      </span>
      <h2 className="mt-4 font-display text-lg font-bold sm:text-xl">
        Materi belum terhubung
      </h2>
      <p className="mt-2 max-w-sm text-sm leading-relaxed text-muted-foreground">
        Topik dan lembar cheatsheet belum dapat dimuat. Anda bisa membuka
        latihan atau memuat ulang halaman ini.
      </p>
      <div className="mt-5 flex w-full flex-col justify-center gap-2 sm:w-auto sm:flex-row">
        <Button
          asChild
          className="min-h-11 rounded-[6px] shadow-none"
          data-ocid="materi.connection.primary_button"
        >
          <Link to="/latihan">Buka latihan</Link>
        </Button>
        <Button
          type="button"
          variant="outline"
          className="min-h-11 rounded-[6px] shadow-none"
          onClick={() => window.location.reload()}
          data-ocid="materi.connection.retry_button"
        >
          Coba lagi
        </Button>
      </div>
    </div>
  );
}

function CheatsheetList({
  section,
  query,
}: {
  section: CheatsheetSection;
  query: ReturnType<typeof useListLembar>;
}) {
  const { data, isPending, isError, error, refetch, isRefetching } = query;
  const key = SECTION_TAB[section];
  const tone = SECTION_CLASSES[section];
  const sheets = [...(data ?? [])].sort((a, b) =>
    a.number < b.number ? -1 : a.number > b.number ? 1 : 0,
  );

  return (
    <section
      aria-labelledby={`cheatsheet-${key}`}
      data-ocid={`materi.cheatsheet.${key}.section`}
      className="mt-8 border-t border-border pt-5 sm:pt-6"
    >
      <div className="mb-5 flex flex-wrap items-center justify-between gap-x-4 gap-y-3">
        <div className="flex min-w-0 items-center gap-3">
          <span
            className={cn(
              "grid h-10 w-10 shrink-0 place-items-center rounded-[6px]",
              tone.soft,
              tone.text,
            )}
          >
            <FileText className="h-5 w-5" aria-hidden="true" />
          </span>
          <div>
            <h2
              id={`cheatsheet-${key}`}
              className="font-display text-lg font-bold sm:text-xl"
            >
              Cheatsheet
            </h2>
            <p className="text-sm text-muted-foreground">
              Catatan ringkas format Cornell untuk diulang cepat.
            </p>
          </div>
        </div>
        <span className="rounded-[6px] border border-border bg-card px-2.5 py-1 font-mono text-xs font-medium uppercase tracking-wide text-muted-foreground">
          {LEMBAR_RANGE[section]}
        </span>
      </div>

      {isPending ? (
        <div
          data-ocid={`materi.cheatsheet.${key}.loading_state`}
          className="grid gap-3 sm:grid-cols-2 xl:grid-cols-3"
        >
          {SKELETON_IDS.map((id) => (
            <Skeleton key={id} className="h-24 rounded-[12px]" />
          ))}
        </div>
      ) : isError ? (
        <RetryState
          ocid={`materi.cheatsheet.${key}.error_state`}
          title="Cheatsheet gagal dimuat"
          error={error}
          onRetry={() => void refetch()}
          retrying={isRefetching}
        />
      ) : sheets.length === 0 ? (
        <div
          data-ocid={`materi.cheatsheet.${key}.empty_state`}
          className="flex flex-col items-center rounded-[12px] border border-dashed border-border bg-card px-6 py-10 text-center"
        >
          <span
            className={cn(
              "grid h-11 w-11 place-items-center rounded-[6px]",
              tone.soft,
              tone.text,
            )}
          >
            <FileText className="h-5 w-5" aria-hidden="true" />
          </span>
          <h3 className="mt-3 font-display text-base font-semibold">
            Belum ada lembar cheatsheet
          </h3>
          <p className="mt-1 max-w-sm text-sm text-muted-foreground">
            Lembar untuk bagian ini belum tersedia. Silakan pelajari materi lain
            terlebih dahulu.
          </p>
        </div>
      ) : (
        <div
          data-ocid={`materi.cheatsheet.${key}.list`}
          className="grid gap-3 sm:grid-cols-2 xl:grid-cols-3"
        >
          {sheets.map((lembar, i) => (
            <LembarCard
              key={lembar.number.toString()}
              lembar={lembar}
              index={i + 1}
            />
          ))}
        </div>
      )}
    </section>
  );
}

export default function MateriPage() {
  const {
    data,
    isPending,
    fetchStatus,
    isError,
    error,
    refetch,
    isRefetching,
  } = useListTopics();
  const search = useSearch({ from: "/materi" });
  const navigate = useNavigate({ from: "/materi" });
  const tab: MateriTab = search.tab ?? "twk";
  const activeSection =
    tab === "hafalan" ? CheatsheetSection.kompilasi : CheatsheetSection[tab];
  const lembarQuery = useListLembar(activeSection);
  const topics = data ?? [];
  const waitingForConnection =
    isPending &&
    fetchStatus === "idle" &&
    lembarQuery.isPending &&
    lembarQuery.fetchStatus === "idle";
  const [graceElapsed, setGraceElapsed] = useState(false);

  useEffect(() => {
    if (!waitingForConnection) {
      setGraceElapsed(false);
      return;
    }

    const timer = window.setTimeout(
      () => setGraceElapsed(true),
      CONNECTION_GRACE_MS,
    );
    return () => window.clearTimeout(timer);
  }, [waitingForConnection]);

  const showConnectionState = waitingForConnection && graceElapsed;

  const handleTabChange = (value: string) => {
    if (!isMateriTab(value)) return;
    void navigate({ search: { tab: value }, replace: true });
  };

  return (
    <section
      data-ocid="materi.page"
      className="mx-auto max-w-[1160px] px-4 py-8 md:px-8 md:py-12"
    >
      <header className="border-b border-border pb-5 md:pb-6">
        <p className="flex items-center gap-2.5 font-mono text-xs font-semibold uppercase tracking-wider text-primary">
          <span className="grid h-8 w-8 shrink-0 place-items-center rounded-[6px] border border-border bg-card">
            <BookOpen className="h-4 w-4" aria-hidden="true" />
          </span>
          Kisi-kisi SKD CPNS 2026
        </p>
        <h1 className="mt-3 font-display text-3xl font-bold tracking-tight md:text-4xl">
          Materi SKD
        </h1>
        <p className="mt-3 max-w-2xl text-sm leading-relaxed text-muted-foreground sm:text-base">
          Ringkasan materi per subtes sesuai kisi-kisi terbaru. Pilih topik
          untuk membaca penjelasan lengkap, atau buka lembar cheatsheet untuk
          mengulang poin penting dengan cepat.
        </p>
      </header>

      <Tabs
        value={tab}
        onValueChange={handleTabChange}
        className="mt-6 md:mt-8"
      >
        <TabsList className="grid h-auto w-full grid-cols-2 gap-1 rounded-[10px] border border-border bg-muted/40 p-1 min-[360px]:grid-cols-[repeat(3,minmax(0,1fr))_auto] sm:w-fit">
          {SUBTEST_ORDER.map((subtest) => {
            const info = subtestInfo(subtest);
            const count = topics.filter((t) => t.subtest === subtest).length;
            return (
              <TabsTrigger
                key={subtest}
                value={SECTION_TAB[SUBTEST_SECTION[subtest]]}
                data-ocid={`materi.${info.code.toLowerCase()}.tab`}
                className="min-h-11 gap-1.5 rounded-[6px] px-1.5 text-xs font-semibold data-[state=active]:border-border data-[state=active]:border-b-accent data-[state=active]:bg-card data-[state=active]:text-primary data-[state=active]:shadow-none sm:px-4 sm:text-sm"
              >
                <span
                  className={cn(
                    "h-1.5 w-1.5 shrink-0 rounded-full sm:h-2 sm:w-2",
                    info.bgClass,
                  )}
                  aria-hidden="true"
                />
                {info.code}
                {!isPending && !isError && (
                  <span className="sr-only text-xs tabular-nums text-muted-foreground min-[400px]:not-sr-only">
                    {count}
                  </span>
                )}
              </TabsTrigger>
            );
          })}
          <TabsTrigger
            value="hafalan"
            data-ocid="materi.hafalan.tab"
            className="min-h-11 gap-1.5 rounded-[6px] px-2 text-xs font-semibold data-[state=active]:border-border data-[state=active]:border-b-accent data-[state=active]:bg-card data-[state=active]:text-primary data-[state=active]:shadow-none sm:px-4 sm:text-sm"
          >
            <Zap
              aria-hidden="true"
              className={cn(
                "size-3.5",
                SECTION_CLASSES[CheatsheetSection.kompilasi].text,
              )}
            />
            Hafalan Kilat
          </TabsTrigger>
        </TabsList>

        {showConnectionState ? (
          MATERI_TABS.map((value) => (
            <TabsContent key={value} value={value} className="mt-4 md:mt-5">
              {value === tab && <ConnectionState />}
            </TabsContent>
          ))
        ) : (
          <>
            {SUBTEST_ORDER.map((subtest) => {
              const info = subtestInfo(subtest);
              const items = topics.filter((t) => t.subtest === subtest);
              const section = SUBTEST_SECTION[subtest];
              return (
                <TabsContent
                  key={subtest}
                  value={SECTION_TAB[section]}
                  className="mt-4 md:mt-5"
                >
                  <div className="mb-4 max-w-2xl">
                    <h2 className="font-display text-lg font-bold tracking-tight sm:text-xl">
                      {info.name} ({info.code})
                    </h2>
                    <p className="mt-1 text-sm leading-relaxed text-muted-foreground">
                      {info.description} {info.questionCount} soal · ambang
                      batas{" "}
                      <span className="font-semibold text-foreground">
                        {info.passingGrade}
                      </span>
                    </p>
                  </div>
                  {isPending ? (
                    <div
                      data-ocid="materi.loading_state"
                      className="grid gap-4 sm:grid-cols-2 xl:grid-cols-3"
                    >
                      {SKELETON_IDS.map((id) => (
                        <Skeleton key={id} className="h-48 rounded-[12px]" />
                      ))}
                    </div>
                  ) : isError ? (
                    <RetryState
                      ocid="materi.error_state"
                      title="Materi gagal dimuat"
                      error={error}
                      onRetry={() => void refetch()}
                      retrying={isRefetching}
                    />
                  ) : items.length === 0 ? (
                    <EmptySubtest subtest={subtest} />
                  ) : (
                    <div
                      data-ocid={`materi.${info.code.toLowerCase()}.list`}
                      className="grid gap-4 sm:grid-cols-2 xl:grid-cols-3"
                    >
                      {items.map((topic, i) => (
                        <TopicCard
                          key={topic.id.toString()}
                          topic={topic}
                          index={i + 1}
                        />
                      ))}
                    </div>
                  )}
                  {section === activeSection && (
                    <CheatsheetList section={section} query={lembarQuery} />
                  )}
                </TabsContent>
              );
            })}

            <TabsContent value="hafalan" className="mt-4 md:mt-5">
              <div className="max-w-2xl">
                <h2 className="font-display text-lg font-bold tracking-tight sm:text-xl">
                  Hafalan Kilat
                </h2>
                <p className="mt-1 text-sm leading-relaxed text-muted-foreground">
                  Kompilasi angka, tanggal, dan rumus penting dari seluruh
                  subtes untuk dihafal menjelang hari ujian.
                </p>
              </div>
              {tab === "hafalan" && (
                <CheatsheetList
                  section={CheatsheetSection.kompilasi}
                  query={lembarQuery}
                />
              )}
            </TabsContent>
          </>
        )}
      </Tabs>
    </section>
  );
}
