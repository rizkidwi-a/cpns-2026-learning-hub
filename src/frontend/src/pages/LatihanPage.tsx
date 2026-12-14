import { type OptionKey, Subtest } from "@/backend";
import { PaketLatihan } from "@/components/PaketLatihan";
import { QuestionCard } from "@/components/QuestionCard";
import { Button } from "@/components/ui/button";
import { Skeleton } from "@/components/ui/skeleton";
import { errorMessage, usePracticeQuestions } from "@/hooks/useQueries";
import { SUBTESTS, SUBTEST_ORDER, optionLetter } from "@/lib/cpns";
import { namaPaket, paketList } from "@/lib/paket";
import { cn } from "@/lib/utils";
import {
  AlertTriangle,
  ArrowLeft,
  ArrowRight,
  CheckCircle2,
  Inbox,
  RotateCcw,
  XCircle,
} from "lucide-react";
import { useEffect, useState } from "react";

function pilihanHash() {
  const hash = window.location.hash.slice(1);
  return hash === "bank" || paketList.some((p) => hash === `bab-${p.bab}`)
    ? hash
    : "bab-59";
}

export default function LatihanPage() {
  const [sumber, pilih] = useState(pilihanHash);
  useEffect(() => {
    const sync = () => pilih(pilihanHash());
    window.addEventListener("hashchange", sync);
    return () => window.removeEventListener("hashchange", sync);
  }, []);
  function setSumber(key: string) {
    window.location.hash = key;
    pilih(key);
  }
  const bank = sumber === "bank";
  const [subtest, setSubtest] = useState<Subtest>(Subtest.twk);

  return (
    <section
      data-ocid="latihan.page"
      className="container max-w-4xl px-4 py-10 md:px-8 md:py-14"
    >
      <header className="mb-8">
        <p className="mb-2 text-xs font-semibold uppercase tracking-widest text-muted-foreground">
          Latihan tanpa batas waktu
        </p>
        <h1 className="font-display text-3xl font-bold md:text-4xl">
          Latihan Soal SKD
        </h1>
        <p className="mt-2 max-w-2xl text-muted-foreground">
          Pilih subtes, jawab soal satu per satu, dan langsung lihat kunci
          jawaban beserta pembahasannya.
        </p>
      </header>

      <fieldset
        aria-label="Sumber latihan"
        className="mb-6 inline-flex flex-wrap gap-1 rounded-lg border bg-muted p-1"
      >
        {paketList.map((paket) => {
          const key = `bab-${paket.bab}`;
          return (
            <Button
              key={key}
              variant={sumber === key ? "default" : "ghost"}
              aria-pressed={sumber === key}
              onClick={() => setSumber(key)}
            >
              {namaPaket(paket.bab)}
            </Button>
          );
        })}
        <Button
          variant={bank ? "default" : "ghost"}
          aria-pressed={bank}
          onClick={() => setSumber("bank")}
        >
          test
        </Button>
      </fieldset>
      {paketList.map((paket) => (
        <div key={paket.bab} hidden={sumber !== `bab-${paket.bab}`}>
          <PaketLatihan paket={paket} />
        </div>
      ))}
      {bank && (
        <>
          <div
            role="tablist"
            aria-label="Pilih subtes"
            className="mb-8 grid grid-cols-1 gap-3 sm:grid-cols-3"
          >
            {SUBTEST_ORDER.map((key) => {
              const info = SUBTESTS[key];
              const active = key === subtest;
              return (
                <button
                  key={key}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  data-ocid={`latihan.subtest.${info.code.toLowerCase()}.tab`}
                  onClick={() => setSubtest(key)}
                  className={cn(
                    "min-h-11 rounded-lg border border-t-4 bg-card p-4 text-left transition-smooth",
                    "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2",
                    info.ruleClass,
                    active
                      ? "border-x-primary border-b-primary shadow-card"
                      : "border-x-border border-b-border hover:bg-secondary/50",
                  )}
                >
                  <span className="flex items-center justify-between gap-2">
                    <span className="font-display text-xl font-bold">
                      {info.code}
                    </span>
                    {active && (
                      <CheckCircle2
                        className="h-5 w-5 text-primary"
                        aria-hidden="true"
                      />
                    )}
                  </span>
                  <span className="mt-1 block text-sm text-muted-foreground">
                    {info.name}
                  </span>
                </button>
              );
            })}
          </div>

          <PracticeSession key={subtest} subtest={subtest} />
        </>
      )}
    </section>
  );
}

function PracticeSession({ subtest }: { subtest: Subtest }) {
  const { data, isLoading, isError, error, refetch, isFetching } =
    usePracticeQuestions(subtest);
  const [index, setIndex] = useState(0);
  const [answers, setAnswers] = useState<Record<string, OptionKey>>({});
  const info = SUBTESTS[subtest];
  const isTkp = subtest === Subtest.tkp;

  if (isLoading) {
    return (
      <div data-ocid="latihan.loading_state" className="space-y-4">
        <Skeleton className="h-16 w-full rounded-lg" />
        <div className="space-y-3 rounded-lg border border-border bg-card p-6">
          <Skeleton className="h-5 w-32" />
          <Skeleton className="h-6 w-full" />
          <Skeleton className="h-6 w-3/4" />
          {Array.from({ length: 5 }, (_, i) => `opt-skeleton-${i}`).map(
            (id) => (
              <Skeleton key={id} className="h-12 w-full" />
            ),
          )}
        </div>
      </div>
    );
  }

  if (isError) {
    return (
      <div
        data-ocid="latihan.error_state"
        className="flex flex-col items-center rounded-lg border border-destructive/40 bg-destructive/5 p-8 text-center"
      >
        <AlertTriangle className="mb-3 h-10 w-10 text-destructive" />
        <h2 className="font-display text-xl font-semibold">
          Soal gagal dimuat
        </h2>
        <p className="mt-1 max-w-md text-sm text-muted-foreground">
          {errorMessage(error)}
        </p>
        <Button
          type="button"
          data-ocid="latihan.retry_button"
          className="mt-5"
          disabled={isFetching}
          onClick={() => void refetch()}
        >
          <RotateCcw className="mr-2 h-4 w-4" />
          {isFetching ? "Memuat ulang…" : "Coba Lagi"}
        </Button>
      </div>
    );
  }

  const questions = data ?? [];
  if (questions.length === 0) {
    return (
      <div
        data-ocid="latihan.empty_state"
        className="flex flex-col items-center rounded-lg border border-dashed border-border bg-card p-10 text-center"
      >
        <Inbox className="mb-3 h-10 w-10 text-muted-foreground" />
        <h2 className="font-display text-xl font-semibold">
          Belum ada soal {info.code}
        </h2>
        <p className="mt-1 max-w-md text-sm text-muted-foreground">
          Soal latihan untuk {info.name} belum tersedia. Silakan pilih subtes
          lain atau muat ulang nanti.
        </p>
        <Button
          type="button"
          variant="outline"
          data-ocid="latihan.reload_button"
          className="mt-5"
          onClick={() => void refetch()}
        >
          <RotateCcw className="mr-2 h-4 w-4" />
          Muat Ulang
        </Button>
      </div>
    );
  }

  const current = questions[Math.min(index, questions.length - 1)];
  const currentId = current.id.toString();
  const selected = answers[currentId] ?? null;
  const answeredCount = Object.keys(answers).length;

  let correctCount = 0;
  let totalPoints = 0n;
  for (const q of questions) {
    const pick = answers[q.id.toString()];
    if (!pick) continue;
    if (isTkp) {
      totalPoints += q.options.find((o) => o.key === pick)?.weight ?? 0n;
    } else if (pick === q.correctOption) {
      correctCount += 1;
    }
  }

  const currentPoints = isTkp
    ? current.options.find((o) => o.key === selected)?.weight
    : undefined;
  const isCorrect =
    !isTkp && selected !== null && selected === current.correctOption;
  const isLast = index >= questions.length - 1;

  const handleSelect = (key: OptionKey) => {
    if (answers[currentId]) return;
    setAnswers((prev) => ({ ...prev, [currentId]: key }));
  };

  const restart = () => {
    setAnswers({});
    setIndex(0);
  };

  return (
    <div className="space-y-5">
      <div
        data-ocid="latihan.score.panel"
        className="flex flex-wrap items-center justify-between gap-4 rounded-lg border border-border bg-card px-5 py-4"
      >
        <div className="flex flex-wrap gap-6">
          <Stat
            label="Dijawab"
            value={`${answeredCount}/${questions.length}`}
          />
          {isTkp ? (
            <Stat label="Total poin" value={totalPoints.toString()} />
          ) : (
            <>
              <Stat label="Benar" value={String(correctCount)} tone="success" />
              <Stat
                label="Salah"
                value={String(answeredCount - correctCount)}
                tone="destructive"
              />
            </>
          )}
        </div>
        <Button
          type="button"
          variant="ghost"
          size="sm"
          data-ocid="latihan.restart_button"
          disabled={answeredCount === 0}
          onClick={restart}
        >
          <RotateCcw className="mr-2 h-4 w-4" />
          Ulangi
        </Button>
      </div>

      <div
        className="h-1.5 w-full overflow-hidden rounded-full bg-muted"
        aria-hidden="true"
      >
        <div
          className={cn(
            "h-full origin-left transition-transform",
            info.bgClass,
          )}
          style={{
            transform: `scaleX(${(index + 1) / questions.length})`,
          }}
        />
      </div>

      <QuestionCard
        key={currentId}
        number={index + 1}
        total={questions.length}
        subtest={current.subtest}
        text={current.text}
        options={current.options}
        selected={selected}
        onSelect={handleSelect}
        reveal={selected !== null}
        correctOption={current.correctOption}
        explanation={current.explanation}
        points={currentPoints}
        ocid="latihan.question"
      />

      {selected !== null && (
        <div
          data-ocid={
            isTkp || isCorrect ? "latihan.success_state" : "latihan.error_state"
          }
          aria-live="polite"
          className={cn(
            "flex items-start gap-3 rounded-lg border p-4 animate-pop-in",
            isTkp
              ? "border-primary/30 bg-secondary"
              : isCorrect
                ? "border-success/40 bg-success/10"
                : "border-destructive/40 bg-destructive/10",
          )}
        >
          {isTkp || isCorrect ? (
            <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-success" />
          ) : (
            <XCircle className="mt-0.5 h-5 w-5 shrink-0 text-destructive" />
          )}
          <div className="text-sm">
            {isTkp ? (
              <p className="font-semibold">
                Anda memilih {optionLetter(selected)} dan memperoleh{" "}
                {(currentPoints ?? 0n).toString()} dari 5 poin.
              </p>
            ) : (
              <>
                <p className="font-semibold">
                  {isCorrect ? "Benar!" : "Salah."}
                </p>
                <p className="text-muted-foreground">
                  Kunci jawaban:{" "}
                  <span className="font-mono font-bold text-foreground">
                    {current.correctOption
                      ? optionLetter(current.correctOption)
                      : "-"}
                  </span>
                  {" · "}Jawaban Anda:{" "}
                  <span className="font-mono font-bold text-foreground">
                    {optionLetter(selected)}
                  </span>
                </p>
              </>
            )}
          </div>
        </div>
      )}

      <nav
        aria-label="Navigasi soal"
        className="flex items-center justify-between gap-3"
      >
        <Button
          type="button"
          variant="outline"
          data-ocid="latihan.pagination_prev"
          className="min-h-11"
          disabled={index === 0}
          onClick={() => setIndex((i) => Math.max(0, i - 1))}
        >
          <ArrowLeft className="mr-2 h-4 w-4" />
          Sebelumnya
        </Button>
        <span className="font-mono text-sm tabular text-muted-foreground">
          {index + 1} / {questions.length}
        </span>
        <Button
          type="button"
          data-ocid="latihan.pagination_next"
          className="min-h-11"
          disabled={isLast}
          onClick={() => setIndex((i) => Math.min(questions.length - 1, i + 1))}
        >
          Berikutnya
          <ArrowRight className="ml-2 h-4 w-4" />
        </Button>
      </nav>

      {isLast && answeredCount === questions.length && (
        <div
          data-ocid="latihan.finished.panel"
          className="rounded-lg border border-border bg-card p-5 text-center"
        >
          <p className="font-display text-lg font-semibold">
            Latihan {info.code} selesai!
          </p>
          <p className="mt-1 text-sm text-muted-foreground">
            {isTkp
              ? `Total ${totalPoints.toString()} dari ${questions.length * 5} poin.`
              : `Anda menjawab benar ${correctCount} dari ${questions.length} soal.`}
          </p>
          <Button
            type="button"
            data-ocid="latihan.finished.restart_button"
            className="mt-4"
            onClick={restart}
          >
            <RotateCcw className="mr-2 h-4 w-4" />
            Ulangi Latihan
          </Button>
        </div>
      )}
    </div>
  );
}

function Stat({
  label,
  value,
  tone,
}: {
  label: string;
  value: string;
  tone?: "success" | "destructive";
}) {
  return (
    <div>
      <p className="text-xs font-semibold uppercase tracking-wider text-muted-foreground">
        {label}
      </p>
      <p
        className={cn(
          "font-mono text-2xl font-bold tabular",
          tone === "success" && "text-success",
          tone === "destructive" && "text-destructive",
        )}
      >
        {value}
      </p>
    </div>
  );
}
