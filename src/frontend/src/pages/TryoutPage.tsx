import type { Answer, OptionKey, TryoutQuestion } from "@/backend";
import { QuestionCard } from "@/components/QuestionCard";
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
import { useNavigate } from "@tanstack/react-router";
import {
  AlertTriangle,
  ChevronLeft,
  ChevronRight,
  Clock,
  Flag,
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
    return (
      <section
        data-ocid="tryout.page"
        className="bg-sheet-dots min-h-[70vh] px-4 py-12 md:px-8 md:py-16"
      >
        <div className="mx-auto max-w-3xl rounded-lg border border-border bg-card p-6 shadow-card md:p-10">
          <p className="text-xs font-semibold uppercase tracking-widest text-primary">
            Simulasi Ujian CAT
          </p>
          <h1 className="mt-2 text-3xl font-bold md:text-4xl">
            {paketBab
              ? `Tryout ${namaPaket(paketBab)}`
              : "Tryout SKD CPNS 2026"}
          </h1>
          <label
            className="mt-5 block text-sm font-semibold"
            htmlFor="paket-tryout"
          >
            Pilih paket tryout
          </label>
          <select
            id="paket-tryout"
            className="mt-2 w-full rounded-md border bg-background px-3 py-2 text-foreground sm:max-w-xs"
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
          <p className="mt-3 text-muted-foreground">
            Kerjakan paket lengkap seperti ujian sungguhan di gedung BKN.
            Siapkan waktu {SKD.durationMinutes} menit tanpa gangguan.
          </p>
          <div className="mt-6 grid grid-cols-3 gap-3">
            {SUBTEST_ORDER.map((s) => {
              const info = subtestInfo(s);
              return (
                <div
                  key={s}
                  className={cn(
                    "rounded-md border border-border border-t-4 bg-background p-3",
                    info.ruleClass,
                  )}
                >
                  <p className="font-display text-xl font-bold">{info.code}</p>
                  <p className="text-sm text-muted-foreground">
                    {info.questionCount} soal · PG {info.passingGrade}
                  </p>
                </div>
              );
            })}
          </div>
          <ul className="mt-6 space-y-2 text-sm">
            {RULES.map((rule) => (
              <li key={rule} className="flex gap-2">
                <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-accent" />
                {rule}
              </li>
            ))}
          </ul>
          {paketBab && (
            <div className="mt-6 rounded-md bg-muted p-3 text-sm">
              <p>
                Pembahasan dibuka setelah selesai. Ringkasan 50 hasil terakhir
                disimpan di browser ini, tidak disinkronkan ke akun.
              </p>
              <details className="mt-2">
                <summary>Riwayat paket di perangkat ini</summary>
                {riwayatBab(owner).length === 0 ? (
                  <p>Belum ada hasil.</p>
                ) : (
                  <ul>
                    {riwayatBab(owner).map((r, i) => (
                      <li key={`${r.waktu}-${i}`}>
                        {new Date(r.waktu).toLocaleString("id-ID")} ·{" "}
                        {namaPaket(r.bab)} · TWK {r.twk} / TIU {r.tiu} / TKP{" "}
                        {r.tkp} · Total {r.total}
                      </li>
                    ))}
                  </ul>
                )}
              </details>
            </div>
          )}
          {!paketBab && !isAuthenticated && (
            <p className="mt-6 rounded-md bg-muted p-3 text-sm text-muted-foreground">
              Anda belum masuk. Skor tetap ditampilkan, tetapi tidak tersimpan
              di riwayat. Masuk lewat tombol di header untuk menyimpan hasil.
            </p>
          )}
          <div className="mt-8">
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
                Paket tryout belum tersedia. Silakan kembali beberapa saat lagi.
              </p>
            ) : (
              <Button
                type="button"
                size="lg"
                data-ocid="tryout.start.primary_button"
                onClick={start}
                className="rounded-md"
              >
                <PlayCircle className="mr-2 h-5 w-5" aria-hidden="true" />
                Mulai Tryout
              </Button>
            )}
          </div>
        </div>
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
  };

  const grid = (
    <div className="space-y-4">
      {SUBTEST_ORDER.map((s) => (
        <div key={s}>
          <p
            className={cn(
              "mb-2 text-xs font-semibold tracking-wider",
              subtestInfo(s).textClass,
            )}
          >
            {subtestInfo(s).code}
          </p>
          <div className="flex flex-wrap gap-2">
            {questions.map((q, i) => {
              if (q.subtest !== s) return null;
              const id = q.id.toString();
              return (
                <button
                  key={id}
                  type="button"
                  data-ocid={`tryout.grid.item.${i + 1}`}
                  aria-label={`Soal ${i + 1}`}
                  aria-current={i === current ? "step" : undefined}
                  disabled={locked}
                  onClick={() => goTo(i)}
                  className={cn(
                    "cat-cell",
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
        <span className="flex items-center gap-1.5">
          <span className="h-3 w-3 rounded-sm bg-primary" /> Terjawab
        </span>
        <span className="flex items-center gap-1.5">
          <span className="h-3 w-3 rounded-sm bg-warning" /> Ragu-ragu
        </span>
        <span className="flex items-center gap-1.5">
          <span className="h-3 w-3 rounded-sm border border-input" /> Belum
        </span>
      </div>
    </div>
  );

  return (
    <section data-ocid="tryout.page" className="px-4 py-6 md:px-8">
      <div className="sticky top-16 z-30 -mx-4 -mt-6 mb-6 border-b border-border bg-card px-4 py-3 shadow-subtle md:-mx-8 md:px-8">
        <div className="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-3">
          <div className="min-w-0">
            <p className="text-xs font-semibold uppercase tracking-widest text-muted-foreground">
              Simulasi CAT SKD
            </p>
            <p className="font-mono text-sm tabular">
              Terjawab {answeredCount}/{questions.length} · Ragu {doubts.size}
            </p>
          </div>
          <div className="flex items-center gap-2">
            <div
              data-ocid="tryout.timer"
              aria-live="off"
              className={cn(
                "flex items-center gap-2 rounded-md border px-3 py-1.5 font-mono text-lg font-bold tabular",
                lowTime
                  ? "animate-timer-pulse border-destructive text-destructive"
                  : "border-border text-foreground",
              )}
            >
              <Clock className="h-4 w-4" aria-hidden="true" />
              <span aria-label="Sisa waktu">{formatDuration(remaining)}</span>
            </div>
            <Button
              type="button"
              variant="outline"
              size="icon"
              className="lg:hidden"
              aria-label="Buka daftar nomor soal"
              data-ocid="tryout.grid.open_modal_button"
              onClick={() => setGridOpen(true)}
            >
              <LayoutGrid className="h-4 w-4" />
            </Button>
            <Button
              type="button"
              data-ocid="tryout.finish.open_modal_button"
              disabled={locked}
              onClick={() => setConfirmOpen(true)}
              className="rounded-md"
            >
              <Send className="mr-2 h-4 w-4" aria-hidden="true" />
              Selesai
            </Button>
          </div>
        </div>
      </div>

      <div className="mx-auto grid max-w-6xl gap-6 lg:grid-cols-[1fr_320px]">
        <div className="min-w-0 space-y-4">
          {locked && (
            <div
              data-ocid={
                finishError ? "tryout.error_state" : "tryout.loading_state"
              }
              className={cn(
                "flex flex-wrap items-center gap-3 rounded-md border p-4 text-sm",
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
          <div className="flex flex-wrap items-center justify-between gap-3">
            <Button
              type="button"
              variant="outline"
              data-ocid="tryout.pagination_prev"
              disabled={current === 0 || locked}
              onClick={() => setCurrent((c) => c - 1)}
            >
              <ChevronLeft className="mr-1 h-4 w-4" aria-hidden="true" />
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
                isDoubt &&
                  "border-warning bg-warning text-warning-foreground hover:bg-warning/90",
              )}
            >
              <Flag className="mr-2 h-4 w-4" aria-hidden="true" />
              Ragu-ragu
            </Button>
            <Button
              type="button"
              data-ocid="tryout.pagination_next"
              disabled={current === questions.length - 1 || locked}
              onClick={() => setCurrent((c) => c + 1)}
            >
              Berikutnya
              <ChevronRight className="ml-1 h-4 w-4" aria-hidden="true" />
            </Button>
          </div>
        </div>

        <aside className="hidden self-start rounded-lg border border-border bg-card p-4 shadow-card lg:sticky lg:top-40 lg:block lg:max-h-[calc(100vh-11rem)] lg:overflow-y-auto">
          <p className="mb-3 font-display font-semibold">Nomor Soal</p>
          {grid}
        </aside>
      </div>

      <Sheet open={gridOpen} onOpenChange={setGridOpen}>
        <SheetContent
          side="bottom"
          data-ocid="tryout.grid.sheet"
          className="max-h-[80vh] overflow-y-auto"
        >
          <SheetHeader>
            <SheetTitle>Nomor Soal</SheetTitle>
          </SheetHeader>
          <div className="mt-4">{grid}</div>
        </SheetContent>
      </Sheet>

      <AlertDialog open={confirmOpen} onOpenChange={setConfirmOpen}>
        <AlertDialogContent data-ocid="tryout.finish.dialog">
          <AlertDialogHeader>
            <AlertDialogTitle>Akhiri tryout sekarang?</AlertDialogTitle>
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
            <AlertDialogCancel data-ocid="tryout.finish.cancel_button">
              Lanjutkan Mengerjakan
            </AlertDialogCancel>
            <AlertDialogAction
              data-ocid="tryout.finish.confirm_button"
              onClick={finish}
            >
              Ya, Selesai
            </AlertDialogAction>
          </AlertDialogFooter>
        </AlertDialogContent>
      </AlertDialog>
    </section>
  );
}
