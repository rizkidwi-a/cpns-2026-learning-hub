import type { Answer, OptionKey, TryoutQuestion } from "@/backend";
import { QuestionCard, SubtestTile } from "@/components/QuestionCard";
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
} from "@/components/ui/alert-dialog";
import { Button } from "@/components/ui/button";
import {
  Sheet,
  SheetContent,
  SheetHeader,
  SheetTitle,
} from "@/components/ui/sheet";
import { Skeleton } from "@/components/ui/skeleton";
import {
  errorMessage,
  useScoreTryout,
  useSubmitTryout,
  useTryoutPackage,
} from "@/hooks/useQueries";
import {
  SKD,
  SUBTEST_ORDER,
  formatDuration,
  subtestInfo,
  useLatestResultStore,
} from "@/lib/cpns";
import { cn } from "@/lib/utils";
import { useInternetIdentity } from "@caffeineai/core-infrastructure";
import { useLocation, useNavigate } from "@tanstack/react-router";
import {
  AlertTriangle,
  Check,
  ChevronDown,
  ChevronLeft,
  ChevronRight,
  ClipboardList,
  Clock,
  Flag,
  History,
  LayoutGrid,
  Loader2,
  PlayCircle,
  Send,
} from "lucide-react";
import { useEffect, useMemo, useRef, useState } from "react";

import { type Paket, namaPaket, paketPenuh } from "@/lib/paket";
import { nilaiBab, riwayatBab, simpanBab, soalUjian } from "@/lib/tryoutBab";

const DURATION_SECONDS = SKD.durationMinutes * 60;

const RULES = [
  `${SKD.totalQuestions} soal: TWK 30, TIU 35, TKP 45 dalam satu sesi.`,
  `Waktu ${SKD.durationMinutes} menit. Ujian berakhir otomatis saat waktu habis.`,
  "Pindah soal bebas lewat tombol navigasi atau grid nomor soal.",
  "Tandai Ragu-ragu untuk soal yang ingin Anda periksa kembali.",
  "Soal yang tidak dijawab tetap dikirim dan bernilai 0.",
];

export default function TryoutPage({ paket }: { paket: Paket }) {
  const paketBab = paket.bab;
  const soalPaket = useMemo(() => soalUjian(paket), [paket]);
  const navigate = useNavigate();
  const hash = useLocation({ select: (location) => location.hash });
  const historyRef = useRef<HTMLElement>(null);
  const historyDetailsRef = useRef<HTMLDetailsElement>(null);
  const questionRef = useRef<HTMLDivElement>(null);
  const examBarRef = useRef<HTMLDivElement>(null);
  const { isAuthenticated, identity } = useInternetIdentity();
  const owner = identity?.getPrincipal().toText() ?? "2vxsx-fae";
  const tryout = useTryoutPackage(!paketBab);
  const score = useScoreTryout();
  const submit = useSubmitTryout();
  const setResult = useLatestResultStore((s) => s.setResult);

  const [phase, setPhase] = useState<"intro" | "exam" | "finishing">("intro");
  const [current, setCurrent] = useState(0);
  const [answers, setAnswers] = useState<Record<string, OptionKey>>({});
  const [doubts, setDoubts] = useState<Set<string>>(new Set());
  const [endsAt, setEndsAt] = useState(0);
  const [remaining, setRemaining] = useState(DURATION_SECONDS);
  const [confirmOpen, setConfirmOpen] = useState(false);
  const [gridOpen, setGridOpen] = useState(false);

  const questions: TryoutQuestion[] = paketBab
    ? soalPaket
    : (tryout.data ?? []);
  const pending = score.isPending || submit.isPending;
  const finishError = score.error ?? submit.error;
  const answeredCount = questions.filter(
    (q) => answers[q.id.toString()],
  ).length;

  const finish = () => {
    setPhase("finishing");
    setConfirmOpen(false);
    const payload: Answer[] = questions.map((q) => ({
      questionId: q.id,
      chosen: answers[q.id.toString()],
    }));
    if (paketBab) {
      const result = nilaiBab(paket, answers);
      setResult({
        ...result,
        paketLabel: namaPaket(paketBab),
        paketBab,
        ringkasanLokal: simpanBab(paket, owner, result),
      });
      navigate({ to: "/hasil" });
      return;
    }
    if (isAuthenticated) {
      submit.mutate(payload, {
        onSuccess: (id) =>
          navigate({
            to: "/hasil/$resultId",
            params: { resultId: id.toString() },
          }),
      });
    } else {
      score.mutate(payload, {
        onSuccess: (result) => {
          setResult(result);
          navigate({ to: "/hasil" });
        },
      });
    }
  };
  const finishRef = useRef(finish);
  finishRef.current = finish;

  useEffect(() => {
    if (phase !== "exam") return;
    const tick = () => {
      const left = Math.max(0, Math.ceil((endsAt - Date.now()) / 1000));
      setRemaining(left);
      if (left === 0) finishRef.current();
    };
    tick();
    const id = window.setInterval(tick, 1000);
    return () => window.clearInterval(id);
  }, [phase, endsAt]);

  useEffect(() => {
    if (phase !== "exam") return;
    const warn = (e: BeforeUnloadEvent) => e.preventDefault();
    window.addEventListener("beforeunload", warn);
    return () => window.removeEventListener("beforeunload", warn);
  }, [phase]);

  useEffect(() => {
    if (phase !== "intro" || !paketBab || hash !== "riwayat-tryout") return;
    // Paket dimuat secara asinkron, jadi target hash baru ada saat intro tampil.
    const frame = window.requestAnimationFrame(() => {
      if (historyDetailsRef.current) historyDetailsRef.current.open = true;
      historyRef.current?.scrollIntoView({ block: "start" });
    });
    return () => window.cancelAnimationFrame(frame);
  }, [hash, paketBab, phase]);

  const start = () => {
    setAnswers({});
    setDoubts(new Set());
    setCurrent(0);
    setRemaining(DURATION_SECONDS);
    setEndsAt(Date.now() + DURATION_SECONDS * 1000);
    setPhase("exam");
    window.scrollTo({ top: 0 });
  };

  if (phase === "intro") {
    const history = paketBab ? riwayatBab(owner) : [];
    return (
      <section
        data-ocid="tryout.page"
        className="mx-auto min-h-[70vh] max-w-[1160px] px-4 pb-12 pt-8 md:px-8 md:pb-16 md:pt-11"
      >
        <header className="mb-6 flex flex-wrap items-end justify-between gap-5 border-b border-border pb-5 md:mb-7 md:pb-6">
          <div>
            <p className="mb-3 flex items-center gap-2 font-mono text-xs font-semibold uppercase tracking-wider text-accent">
              <ClipboardList className="size-4" aria-hidden="true" />
              Simulasi Ujian CAT
            </p>
            <h1 className="font-display text-4xl font-bold leading-none tracking-tight md:text-5xl">
              {paketBab
                ? `Tryout ${namaPaket(paketBab)}`
                : "Tryout SKD CPNS 2026"}
            </h1>
            <p className="mt-2 max-w-xl text-sm leading-relaxed text-muted-foreground sm:text-base">
              Kerjakan paket lengkap seperti ujian sungguhan di gedung BKN.
              Siapkan waktu {SKD.durationMinutes} menit tanpa gangguan.
            </p>
          </div>
          <div className="w-full sm:w-56">
            <label
              className="block font-mono text-xs font-semibold uppercase tracking-wider"
              htmlFor="paket-tryout"
            >
              Pilih paket tryout
            </label>
            <div className="relative mt-1.5">
              <select
                id="paket-tryout"
                className="h-11 w-full appearance-none rounded-[7px] border border-border bg-card py-2 pl-3 pr-10 text-base font-medium text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring sm:text-sm"
                value={`bab-${paketBab}`}
                onChange={(event) => {
                  const slug = event.currentTarget.value;
                  void navigate({ to: "/tryout/$slug", params: { slug } });
                }}
              >
                {paketPenuh.map(({ bab }) => (
                  <option key={bab} value={`bab-${bab}`}>
                    {namaPaket(bab)}
                  </option>
                ))}
              </select>
              <ChevronDown
                className="pointer-events-none absolute right-3 top-3.5 size-4 text-muted-foreground"
                aria-hidden="true"
              />
            </div>
          </div>
        </header>

        <div className="grid gap-3 sm:grid-cols-3 md:gap-4">
          {SUBTEST_ORDER.map((s) => {
            const info = subtestInfo(s);
            return (
              <div
                key={s}
                className={cn(
                  "flex items-start gap-3 rounded-[10px] border border-t-2 border-border bg-card p-4 sm:flex-col lg:flex-row lg:p-5",
                  info.ruleClass,
                )}
              >
                <SubtestTile subtest={s} />
                <div>
                  <p
                    className={cn(
                      "font-display text-2xl font-bold leading-tight",
                      info.textClass,
                    )}
                  >
                    {info.code}
                  </p>
                  <p className="mt-0.5 text-sm leading-snug text-muted-foreground">
                    {info.name}
                  </p>
                  <p className="mt-2 font-mono text-xs font-semibold tracking-wide tabular-nums">
                    {info.questionCount} soal · PG {info.passingGrade}
                  </p>
                </div>
              </div>
            );
          })}
        </div>

        <div className="mt-5 grid items-start gap-4 md:grid-cols-[minmax(0,1fr)_minmax(15rem,32%)]">
          <section className="rounded-[10px] border border-border bg-card p-5 md:p-6">
            <h2 className="font-display text-xl font-bold tracking-tight">
              Petunjuk pengerjaan
            </h2>
            <ul className="mt-3 space-y-2.5 text-sm leading-relaxed text-muted-foreground">
              {RULES.map((rule) => (
                <li key={rule} className="flex items-start gap-2.5">
                  <Check
                    className="mt-0.5 size-4 shrink-0 text-primary"
                    aria-hidden="true"
                  />
                  {rule}
                </li>
              ))}
            </ul>
          </section>
          <section className="rounded-[10px] border border-accent/30 bg-card p-5 md:p-6">
            <h2 className="font-display text-xl font-bold tracking-tight">
              Siap mulai?
            </h2>
            <p className="mt-2 flex items-center gap-2 text-sm text-muted-foreground">
              <Clock
                className="size-4 shrink-0 text-primary"
                aria-hidden="true"
              />
              {SKD.durationMinutes} menit · {SKD.totalQuestions} soal
            </p>
            {!paketBab && !isAuthenticated && (
              <p className="mt-3 text-sm leading-relaxed text-muted-foreground">
                Anda belum masuk. Skor tetap ditampilkan, tetapi tidak tersimpan
                di riwayat. Masuk untuk menyimpan hasil.
              </p>
            )}
            <div className="mt-4">
              {!paketBab && tryout.isLoading ? (
                <div data-ocid="tryout.loading_state" className="space-y-2">
                  <Skeleton className="h-11 w-48" />
                  <p className="text-sm text-muted-foreground">
                    Menyiapkan paket soal…
                  </p>
                </div>
              ) : !paketBab && tryout.isError ? (
                <div
                  data-ocid="tryout.error_state"
                  className="flex flex-wrap items-center gap-3 text-sm text-destructive"
                >
                  <AlertTriangle className="h-4 w-4" aria-hidden="true" />
                  {errorMessage(tryout.error)}
                  <Button
                    type="button"
                    variant="outline"
                    data-ocid="tryout.retry_button"
                    onClick={() => void tryout.refetch()}
                  >
                    Coba Lagi
                  </Button>
                </div>
              ) : questions.length === 0 ? (
                <p data-ocid="tryout.empty_state" className="text-sm">
                  Paket tryout belum tersedia. Silakan kembali beberapa saat
                  lagi.
                </p>
              ) : (
                <Button
                  type="button"
                  size="lg"
                  data-ocid="tryout.start.primary_button"
                  onClick={start}
                  className="h-11 w-full rounded-[7px]"
                >
                  <PlayCircle className="size-5" aria-hidden="true" />
                  Mulai Tryout
                </Button>
              )}
            </div>
          </section>
        </div>

        {!!paketBab && (
          <section
            id="riwayat-tryout"
            ref={historyRef}
            aria-labelledby="judul-riwayat-tryout"
            className="mt-5 scroll-mt-4 rounded-[10px] border border-border bg-card p-5 md:p-6"
          >
            <h2
              id="judul-riwayat-tryout"
              className="flex items-center gap-2.5 font-display text-xl font-bold tracking-tight"
            >
              <History className="size-5 text-primary" aria-hidden="true" />
              Riwayat tryout
            </h2>
            <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
              Pembahasan dibuka setelah selesai. Ringkasan 50 hasil terakhir
              disimpan di browser ini, tidak disinkronkan ke akun.
            </p>
            <details
              ref={historyDetailsRef}
              className="mt-3 border-t border-border pt-2 text-sm"
            >
              <summary className="cursor-pointer py-2 font-semibold text-primary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring">
                Riwayat paket di perangkat ini
              </summary>
              {history.length === 0 ? (
                <p className="py-2 text-muted-foreground">Belum ada hasil.</p>
              ) : (
                <ul className="divide-y divide-border tabular-nums">
                  {history.map((r, i) => (
                    <li
                      key={`${r.waktu}-${i}`}
                      className="py-2 leading-relaxed"
                    >
                      {new Date(r.waktu).toLocaleString("id-ID")} ·{" "}
                      {namaPaket(r.bab)} · TWK {r.twk} / TIU {r.tiu} / TKP{" "}
                      {r.tkp} · Total {r.total}
                    </li>
                  ))}
                </ul>
              )}
            </details>
          </section>
        )}
      </section>
    );
  }

  const question = questions[current];
  const qid = question.id.toString();
  const isDoubt = doubts.has(qid);
  const lowTime = remaining <= 300;
  const locked = phase === "finishing";

  const toggleDoubt = () =>
    setDoubts((prev) => {
      const next = new Set(prev);
      if (next.has(qid)) next.delete(qid);
      else next.add(qid);
      return next;
    });

  const goTo = (index: number) => {
    setCurrent(index);
    setGridOpen(false);
    window.requestAnimationFrame(() => {
      const card = questionRef.current;
      const bar = examBarRef.current;
      if (!card || !bar) return;
      const top = card.getBoundingClientRect().top;
      if (top < bar.getBoundingClientRect().bottom + 8) {
        card.scrollIntoView({ block: "start" });
      }
    });
  };

  const renderGrid = (prefix: string) => (
    <div className="space-y-4">
      {SUBTEST_ORDER.map((s) => (
        <div key={s}>
          <p
            className={cn(
              "mb-2 font-mono text-xs font-bold tracking-wider",
              subtestInfo(s).textClass,
            )}
          >
            {subtestInfo(s).code}
          </p>
          <div className="grid grid-cols-6 gap-1.5 sm:grid-cols-8 min-[1100px]:grid-cols-6">
            {questions.map((q, i) => {
              if (q.subtest !== s) return null;
              const id = q.id.toString();
              return (
                <button
                  key={id}
                  type="button"
                  data-ocid={`tryout.grid.item.${i + 1}`}
                  aria-label={`Soal ${i + 1}`}
                  aria-describedby={`${prefix}-${doubts.has(id) ? "ragu" : answers[id] ? "terjawab" : "belum"}`}
                  aria-current={i === current ? "step" : undefined}
                  disabled={locked}
                  onClick={() => goTo(i)}
                  className={cn(
                    "cat-cell h-10 w-full rounded-[7px] font-mono tabular-nums focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-1 disabled:opacity-60",
                    answers[id] && "cat-cell-answered",
                    doubts.has(id) && "cat-cell-doubt",
                    i === current && "cat-cell-current",
                  )}
                >
                  {i + 1}
                </button>
              );
            })}
          </div>
        </div>
      ))}
      <div className="flex flex-wrap gap-3 border-t border-border pt-3 text-xs text-muted-foreground">
        <span id={`${prefix}-terjawab`} className="flex items-center gap-1.5">
          <span className="h-3 w-3 rounded-sm bg-primary" /> Terjawab
        </span>
        <span id={`${prefix}-ragu`} className="flex items-center gap-1.5">
          <span className="h-3 w-3 rounded-sm bg-warning" /> Ragu-ragu
        </span>
        <span id={`${prefix}-belum`} className="flex items-center gap-1.5">
          <span className="h-3 w-3 rounded-sm border border-input" /> Belum
          dijawab
        </span>
      </div>
    </div>
  );

  return (
    <section data-ocid="tryout.page" className="pb-10">
      <div
        ref={examBarRef}
        className="sticky top-[var(--app-topbar-height)] z-30 mb-5 border-b border-border bg-card"
      >
        <div className="mx-auto flex max-w-[1160px] flex-wrap items-center justify-between gap-2 px-4 py-2.5 md:min-h-[68px] md:px-8">
          <div className="min-w-0">
            <h1 className="font-display text-lg font-bold leading-tight sm:text-xl">
              {paketBab ? `Tryout ${namaPaket(paketBab)}` : "Simulasi CAT SKD"}
            </h1>
            <p className="mt-0.5 font-mono text-xs tabular-nums text-muted-foreground">
              Terjawab {answeredCount}/{questions.length} · Ragu {doubts.size}
            </p>
          </div>
          <div className="flex w-full items-center gap-2 min-[480px]:w-auto">
            <div
              data-ocid="tryout.timer"
              aria-live="off"
              className={cn(
                "flex h-11 items-center gap-2 rounded-[7px] border px-3 font-mono text-base font-bold tabular-nums",
                lowTime
                  ? "animate-timer-pulse border-destructive/40 bg-destructive/10 text-destructive"
                  : "border-primary/15 bg-primary/5 text-primary",
              )}
            >
              <Clock className="h-4 w-4" aria-hidden="true" />
              <span aria-label="Sisa waktu">{formatDuration(remaining)}</span>
            </div>
            <Button
              type="button"
              variant="outline"
              size="icon"
              className="size-11 rounded-[7px] min-[1100px]:hidden"
              aria-label="Buka daftar nomor soal"
              data-ocid="tryout.grid.open_modal_button"
              onClick={() => setGridOpen(true)}
            >
              <LayoutGrid className="size-4" aria-hidden="true" />
            </Button>
            <Button
              type="button"
              data-ocid="tryout.finish.open_modal_button"
              disabled={locked}
              onClick={() => setConfirmOpen(true)}
              className="ml-auto h-11 rounded-[7px] min-[480px]:ml-0"
            >
              <Send className="size-4" aria-hidden="true" />
              Selesai
            </Button>
          </div>
        </div>
      </div>

      <div className="mx-auto grid max-w-[1160px] gap-5 px-4 md:px-8 min-[1100px]:grid-cols-[minmax(0,1fr)_264px] min-[1100px]:gap-6">
        <div className="min-w-0 space-y-4">
          {locked && (
            <div
              data-ocid={
                finishError ? "tryout.error_state" : "tryout.loading_state"
              }
              className={cn(
                "flex flex-wrap items-center gap-3 rounded-[10px] border p-4 text-sm",
                finishError
                  ? "border-destructive bg-destructive/10 text-destructive"
                  : "border-border bg-muted",
              )}
            >
              {finishError ? (
                <>
                  <AlertTriangle className="h-4 w-4" aria-hidden="true" />
                  <span className="flex-1">
                    Gagal mengirim jawaban. {errorMessage(finishError)}
                  </span>
                  <Button
                    type="button"
                    data-ocid="tryout.finish.retry_button"
                    disabled={pending}
                    onClick={finish}
                  >
                    Kirim Ulang
                  </Button>
                </>
              ) : (
                <>
                  <Loader2
                    className="h-4 w-4 animate-spin"
                    aria-hidden="true"
                  />
                  {remaining === 0 ? "Waktu habis. " : ""}Menghitung skor Anda…
                </>
              )}
            </div>
          )}
          <div
            ref={questionRef}
            className="scroll-mt-[7.5rem] min-[480px]:scroll-mt-20"
          >
            <QuestionCard
              key={qid}
              ocid="tryout.question"
              number={current + 1}
              total={questions.length}
              subtest={question.subtest}
              text={question.text}
              options={question.options}
              selected={answers[qid]}
              onSelect={
                locked
                  ? undefined
                  : (key) => setAnswers((prev) => ({ ...prev, [qid]: key }))
              }
            />
          </div>
          <div className="flex flex-wrap items-center justify-between gap-2">
            <Button
              type="button"
              variant="outline"
              data-ocid="tryout.pagination_prev"
              disabled={current === 0 || locked}
              onClick={() => goTo(current - 1)}
              className="h-11 rounded-[7px] px-3"
            >
              <ChevronLeft className="size-4" aria-hidden="true" />
              Sebelumnya
            </Button>
            <Button
              type="button"
              variant="outline"
              aria-pressed={isDoubt}
              data-ocid="tryout.doubt.toggle"
              disabled={locked}
              onClick={toggleDoubt}
              className={cn(
                "h-11 rounded-[7px] px-3",
                isDoubt &&
                  "border-warning bg-warning text-warning-foreground hover:bg-warning/90",
              )}
            >
              <Flag className="size-4" aria-hidden="true" />
              Ragu-ragu
            </Button>
            <Button
              type="button"
              data-ocid="tryout.pagination_next"
              disabled={current === questions.length - 1 || locked}
              onClick={() => goTo(current + 1)}
              className="h-11 rounded-[7px] px-3"
            >
              Berikutnya
              <ChevronRight className="size-4" aria-hidden="true" />
            </Button>
          </div>
        </div>

        <aside
          aria-label="Navigasi nomor soal"
          className="hidden self-start rounded-[10px] border border-border bg-card p-4 min-[1100px]:sticky min-[1100px]:top-[calc(var(--app-topbar-height)+5.5rem)] min-[1100px]:block min-[1100px]:max-h-[calc(100dvh-var(--app-topbar-height)-6.5rem)] min-[1100px]:overflow-y-auto"
        >
          <h2 className="mb-4 flex items-center gap-2 font-display text-xl font-bold">
            <LayoutGrid className="size-4 text-primary" aria-hidden="true" />
            Nomor Soal
          </h2>
          {renderGrid("nomor-desktop")}
        </aside>
      </div>

      <Sheet open={gridOpen} onOpenChange={setGridOpen}>
        <SheetContent
          side="bottom"
          data-ocid="tryout.grid.sheet"
          className="max-h-[80dvh] overflow-y-auto rounded-t-[12px] bg-card pb-[max(1.5rem,env(safe-area-inset-bottom))]"
        >
          <SheetHeader>
            <SheetTitle className="font-display text-xl">Nomor Soal</SheetTitle>
          </SheetHeader>
          <div className="mt-4">{renderGrid("nomor-seluler")}</div>
        </SheetContent>
      </Sheet>

      <AlertDialog open={confirmOpen} onOpenChange={setConfirmOpen}>
        <AlertDialogContent
          data-ocid="tryout.finish.dialog"
          className="w-[calc(100%-2rem)] rounded-[12px] sm:rounded-[12px]"
        >
          <AlertDialogHeader>
            <AlertDialogTitle className="font-display text-xl">
              Akhiri tryout sekarang?
            </AlertDialogTitle>
            <AlertDialogDescription>
              Anda telah menjawab {answeredCount} dari {questions.length} soal
              {doubts.size > 0
                ? ` dan menandai ${doubts.size} soal ragu-ragu`
                : ""}
              . Sisa waktu {formatDuration(remaining)}. Jawaban tidak dapat
              diubah setelah dikirim.
            </AlertDialogDescription>
          </AlertDialogHeader>
          <AlertDialogFooter>
            <AlertDialogCancel
              data-ocid="tryout.finish.cancel_button"
              className="h-11 rounded-[7px]"
            >
              Lanjutkan Mengerjakan
            </AlertDialogCancel>
            <AlertDialogAction
              data-ocid="tryout.finish.confirm_button"
              onClick={finish}
              className="h-11 rounded-[7px]"
            >
              Ya, Selesai
            </AlertDialogAction>
          </AlertDialogFooter>
        </AlertDialogContent>
      </AlertDialog>
    </section>
  );
}
