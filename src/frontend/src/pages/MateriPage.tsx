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
  FileText,
  RotateCcw,
  Zap,
} from "lucide-react";

const SKELETON_IDS = Array.from({ length: 6 }, (_, i) => `skeleton-${i}`);

const SUBTEST_SECTION: Record<Subtest, CheatsheetSection> = {
  [Subtest.twk]: CheatsheetSection.twk,
  [Subtest.tiu]: CheatsheetSection.tiu,
  [Subtest.tkp]: CheatsheetSection.tkp,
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
      className="flex flex-col items-center rounded-lg border border-destructive/40 bg-destructive/5 px-6 py-10 text-center"
    >
      <AlertTriangle className="h-8 w-8 text-destructive" />
      <h3 className="mt-3 font-display text-lg font-semibold">{title}</h3>
      <p className="mt-1 max-w-md text-sm text-muted-foreground">
        {errorMessage(error)}
      </p>
      <Button
        type="button"
        variant="outline"
        className="mt-5"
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
  return (
    <Link
      to="/materi/$topicId"
      params={{ topicId: topic.id.toString() }}
      data-ocid={`materi.topic.item.${index}`}
      className={cn(
        "group flex h-full flex-col rounded-lg border border-border border-t-4 bg-card p-5 transition-smooth hover:-translate-y-0.5 hover:shadow-md focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2",
        info.ruleClass,
      )}
    >
      <span
        className={cn(
          "w-fit rounded-md border px-2 py-0.5 font-mono text-xs font-semibold tracking-wider",
          info.badgeClass,
        )}
      >
        {info.code}
      </span>
      <h3 className="mt-3 break-words font-display text-lg font-semibold leading-snug text-foreground">
        {topic.title}
      </h3>
      <p className="mt-2 line-clamp-3 flex-1 text-sm leading-relaxed text-muted-foreground">
        {topic.summary}
      </p>
      <span className="mt-4 inline-flex items-center gap-1.5 border-t border-border pt-3 text-sm font-medium text-foreground">
        Pelajari materi
        <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
      </span>
    </Link>
  );
}

function EmptySubtest({ subtest }: { subtest: Subtest }) {
  const info = subtestInfo(subtest);
  return (
    <div
      data-ocid={`materi.${info.code.toLowerCase()}.empty_state`}
      className="flex flex-col items-center rounded-lg border border-dashed border-border bg-card px-6 py-12 text-center"
    >
      <div className="flex h-12 w-12 items-center justify-center rounded-full bg-muted">
        <BookOpen className="h-6 w-6 text-muted-foreground" />
      </div>
      <h3 className="mt-4 font-display text-lg font-semibold">
        Materi {info.code} belum tersedia
      </h3>
      <p className="mt-1 max-w-md text-sm text-muted-foreground">
        Sambil menunggu materi {info.name} ditambahkan, asah kemampuan Anda
        lewat latihan soal.
      </p>
      <Button asChild className="mt-5" data-ocid="materi.empty.primary_button">
        <Link to="/latihan">Mulai Latihan Soal</Link>
      </Button>
    </div>
  );
}

function CheatsheetList({ section }: { section: CheatsheetSection }) {
  const { data, isPending, isError, error, refetch, isRefetching } =
    useListLembar(section);
  const key = SECTION_TAB[section];
  const tone = SECTION_CLASSES[section];
  const sheets = [...(data ?? [])].sort((a, b) =>
    a.number < b.number ? -1 : a.number > b.number ? 1 : 0,
  );

  return (
    <section
      aria-labelledby={`cheatsheet-${key}`}
      data-ocid={`materi.cheatsheet.${key}.section`}
      className="mt-10 rounded-xl border border-border bg-muted/40 p-4 sm:p-6"
    >
      <div className="mb-5 flex flex-wrap items-end justify-between gap-2">
        <div className="flex items-center gap-3">
          <span
            className={cn(
              "flex h-9 w-9 items-center justify-center rounded-md",
              tone.soft,
              tone.text,
            )}
          >
            <FileText className="h-5 w-5" />
          </span>
          <div>
            <h2
              id={`cheatsheet-${key}`}
              className="font-display text-xl font-semibold"
            >
              Cheatsheet
            </h2>
            <p className="text-sm text-muted-foreground">
              Catatan ringkas format Cornell untuk diulang cepat.
            </p>
          </div>
        </div>
        <span className="lembar-num rounded-md border border-border bg-card px-2.5 py-1 text-xs text-muted-foreground">
          {LEMBAR_RANGE[section]}
        </span>
      </div>

      {isPending ? (
        <div
          data-ocid={`materi.cheatsheet.${key}.loading_state`}
          className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3"
        >
          {SKELETON_IDS.map((id) => (
            <Skeleton key={id} className="h-24 rounded-lg" />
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
          className="flex flex-col items-center rounded-lg border border-dashed border-border bg-card px-6 py-10 text-center"
        >
          <FileText className="h-7 w-7 text-muted-foreground" />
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
          className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3"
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
  const { data, isPending, isError, error, refetch, isRefetching } =
    useListTopics();
  const search = useSearch({ from: "/materi" });
  const navigate = useNavigate({ from: "/materi" });
  const tab: MateriTab = search.tab ?? "twk";
  const topics = data ?? [];

  const handleTabChange = (value: string) => {
    if (!isMateriTab(value)) return;
    void navigate({ search: { tab: value }, replace: true });
  };

  return (
    <section
      data-ocid="materi.page"
      className="container px-4 py-10 md:px-8 md:py-14"
    >
      <header className="max-w-2xl">
        <p className="text-xs font-semibold uppercase tracking-wider text-muted-foreground">
          Kisi-kisi SKD CPNS 2026
        </p>
        <h1 className="mt-2 font-display text-3xl font-bold md:text-4xl">
          Materi SKD
        </h1>
        <p className="mt-3 text-muted-foreground">
          Ringkasan materi per subtes sesuai kisi-kisi terbaru. Pilih topik
          untuk membaca penjelasan lengkap, atau buka lembar cheatsheet untuk
          mengulang poin penting dengan cepat.
        </p>
      </header>

      <Tabs value={tab} onValueChange={handleTabChange} className="mt-8">
        <TabsList className="h-auto w-full justify-start gap-1 overflow-x-auto p-1 sm:w-auto">
          {SUBTEST_ORDER.map((subtest) => {
            const info = subtestInfo(subtest);
            const count = topics.filter((t) => t.subtest === subtest).length;
            return (
              <TabsTrigger
                key={subtest}
                value={SECTION_TAB[SUBTEST_SECTION[subtest]]}
                data-ocid={`materi.${info.code.toLowerCase()}.tab`}
                className="min-h-11 gap-2 px-4"
              >
                <span className={cn("h-2 w-2 rounded-full", info.bgClass)} />
                {info.code}
                {!isPending && !isError && (
                  <span className="font-mono text-xs text-muted-foreground">
                    {count}
                  </span>
                )}
              </TabsTrigger>
            );
          })}
          <TabsTrigger
            value="hafalan"
            data-ocid="materi.hafalan.tab"
            className="min-h-11 gap-2 whitespace-nowrap px-4"
          >
            <Zap
              className={cn(
                "h-3.5 w-3.5",
                SECTION_CLASSES[CheatsheetSection.kompilasi].text,
              )}
            />
            Hafalan Kilat
          </TabsTrigger>
        </TabsList>

        {SUBTEST_ORDER.map((subtest) => {
          const info = subtestInfo(subtest);
          const items = topics.filter((t) => t.subtest === subtest);
          const section = SUBTEST_SECTION[subtest];
          return (
            <TabsContent
              key={subtest}
              value={SECTION_TAB[section]}
              className="mt-6"
            >
              <div className="mb-5">
                <h2 className="font-display text-xl font-semibold">
                  {info.name} ({info.code})
                </h2>
                <p className="mt-1 text-sm text-muted-foreground">
                  {info.description} {info.questionCount} soal · passing grade{" "}
                  <span className="font-semibold text-foreground">
                    {info.passingGrade}
                  </span>
                </p>
              </div>
              {isPending ? (
                <div
                  data-ocid="materi.loading_state"
                  className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3"
                >
                  {SKELETON_IDS.map((id) => (
                    <Skeleton key={id} className="h-48 rounded-lg" />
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
                  className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3"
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
              <CheatsheetList section={section} />
            </TabsContent>
          );
        })}

        <TabsContent value="hafalan" className="mt-6">
          <div className="mb-2 max-w-2xl">
            <h2 className="font-display text-xl font-semibold">
              Hafalan Kilat
            </h2>
            <p className="mt-1 text-sm text-muted-foreground">
              Kompilasi angka, tanggal, dan rumus penting dari seluruh subtes
              untuk dihafal menjelang hari ujian.
            </p>
          </div>
          <CheatsheetList section={CheatsheetSection.kompilasi} />
        </TabsContent>
      </Tabs>
    </section>
  );
}
