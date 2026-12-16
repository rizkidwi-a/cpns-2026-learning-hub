import { type OptionKey, Subtest } from "@/backend";
import { QuestionCard, SubtestTile } from "@/components/QuestionCard";
import { Button } from "@/components/ui/button";
import { OPTION_KEYS, SUBTESTS, SUBTEST_ORDER } from "@/lib/cpns";
import { type Paket, namaPaket, paketPenuh } from "@/lib/paket";
import { Link } from "@tanstack/react-router";
import {
  ArrowLeft,
  ArrowRight,
  ChevronLeft,
  ChevronRight,
  Clock,
  LayoutGrid,
} from "lucide-react";
import { type Dispatch, type SetStateAction, useRef, useState } from "react";

export function PaketLatihan({
  paket,
  subtest,
  onSubtestChange,
  answers,
  setAnswers,
}: {
  paket: Paket;
  subtest: Subtest | null;
  onSubtestChange: (subtest: Subtest | null) => void;
  answers: Record<string, OptionKey>;
  setAnswers: Dispatch<SetStateAction<Record<string, OptionKey>>>;
}) {
  const items = paket.latihan.filter((q) => q.subtest === subtest);
  const sub = items.length ? subtest : null;
  const [index, setIndex] = useState(0);
  const [numbers, setNumbers] = useState(false);
  const panelRef = useRef<HTMLElement>(null);

  function scrollToPanelIfNeeded(focusHeading = false) {
    window.requestAnimationFrame(() => {
      const panel = panelRef.current;
      if (!panel) return;
      if (focusHeading)
        panel.querySelector("h2")?.focus({ preventScroll: true });
      const { top } = panel.getBoundingClientRect();
      const inset =
        Number.parseFloat(
          getComputedStyle(document.documentElement).scrollPaddingTop,
        ) || 0;
      if (top < inset + 16 || top > window.innerHeight - 160) {
        panel.scrollIntoView({ block: "start" });
      }
    });
  }

  function pickSubtest(subtest: Subtest | null) {
    onSubtestChange(subtest);
    scrollToPanelIfNeeded(true);
  }

  function goTo(index: number) {
    setIndex(index);
    scrollToPanelIfNeeded();
  }

  if (!sub)
    return (
      <section
        ref={panelRef}
        aria-label={namaPaket(paket.bab)}
        className="min-w-0 scroll-mt-4"
      >
        <h2
          tabIndex={-1}
          className="font-display text-2xl font-bold tracking-tight sm:text-3xl"
        >
          Mau latihan apa?
        </h2>
        <p className="mt-1.5 text-sm leading-relaxed text-muted-foreground">
          Pilih satu subtes dari {namaPaket(paket.bab)}. Jawaban tetap tersimpan
          selama halaman ini terbuka.
        </p>
        <div className="my-5 grid gap-3 sm:grid-cols-3 md:gap-4">
          {SUBTEST_ORDER.map((key) => {
            const items = paket.latihan.filter((q) => q.subtest === key);
            const start = items.findIndex((q) => answers[q.id] === undefined);
            const done = items.filter(
              (q) => answers[q.id] !== undefined,
            ).length;
            const info = SUBTESTS[key];
            return (
              <button
                type="button"
                key={key}
                disabled={!items.length}
                className={`group flex min-w-0 flex-col items-start rounded-[10px] border border-t-2 border-border bg-card p-4 text-left transition-colors hover:bg-secondary/50 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:opacity-60 lg:p-5 ${info.ruleClass}`}
                onClick={() => {
                  setIndex(Math.max(0, start));
                  setNumbers(false);
                  pickSubtest(key);
                }}
              >
                <span className="flex items-center gap-3 sm:flex-col sm:items-start">
                  <SubtestTile subtest={key} />
                  <span className="block">
                    <span
                      className={`block font-display text-2xl font-bold ${info.textClass}`}
                    >
                      {info.code}
                    </span>
                    <span className="mt-0.5 block text-sm leading-snug text-muted-foreground">
                      {info.name}
                    </span>
                  </span>
                </span>
                <span className="mb-3 mt-4 block font-mono text-xs font-medium tracking-wide tabular-nums sm:mt-auto sm:pt-4">
                  {done
                    ? `${done} dari ${items.length} dijawab`
                    : `${items.length} soal`}
                </span>
                <span className="flex w-full items-center justify-between gap-2 border-t border-border pt-3 text-sm font-semibold text-primary">
                  {done === items.length
                    ? "Tinjau jawaban"
                    : done
                      ? "Lanjutkan latihan"
                      : "Mulai latihan"}
                  <ArrowRight
                    className="size-4 shrink-0 transition-transform group-hover:translate-x-0.5"
                    aria-hidden="true"
                  />
                </span>
              </button>
            );
          })}
        </div>
        {paketPenuh.some((p) => p.bab === paket.bab) && (
          <div className="mt-6 flex flex-wrap items-center gap-3 rounded-[10px] border border-border bg-card p-4 sm:p-5">
            <span className="flex size-10 shrink-0 items-center justify-center rounded-[7px] bg-accent/10 text-accent">
              <Clock className="size-5" aria-hidden="true" />
            </span>
            <div className="min-w-0 flex-1 basis-[12rem]">
              <h3 className="font-display text-lg font-bold">
                Siap simulasi penuh?
              </h3>
              <p className="mt-1 text-sm leading-relaxed text-muted-foreground">
                Semua subtes dalam satu sesi. Pembahasan dibuka setelah selesai.
              </p>
            </div>
            <Button asChild variant="outline" className="h-11 rounded-[7px]">
              <Link to="/tryout/$slug" params={{ slug: `bab-${paket.bab}` }}>
                Mulai Tryout {namaPaket(paket.bab)}
              </Link>
            </Button>
          </div>
        )}
        {paket.bab !== 59 && (
          <p className="mt-4 text-sm leading-relaxed text-muted-foreground">
            {paket.pengantar}
          </p>
        )}
      </section>
    );
  const item = items[index];
  if (!item) return null;
  const selected = answers[item.id];
  const done = items.filter((q) => answers[q.id] !== undefined).length;
  return (
    <section ref={panelRef} className="min-w-0 scroll-mt-4">
      <Button
        type="button"
        variant="ghost"
        className="-ml-2 h-10 rounded-[7px] px-2 text-primary"
        onClick={() => pickSubtest(null)}
      >
        <ArrowLeft className="size-4" aria-hidden="true" />
        Pilih subtes
      </Button>
      <div className="mt-2 flex flex-wrap items-center justify-between gap-3">
        <div className="flex items-center gap-3">
          <SubtestTile subtest={sub} />
          <div>
            <h2
              tabIndex={-1}
              className="font-display text-2xl font-bold tracking-tight"
            >
              {namaPaket(paket.bab)} · {SUBTESTS[sub].code}
            </h2>
            <p className="mt-0.5 text-sm text-muted-foreground">
              {done} dari {items.length} dijawab dalam sesi ini
            </p>
          </div>
        </div>
        <Button
          type="button"
          variant="outline"
          aria-expanded={numbers}
          aria-controls={numbers ? "daftar-nomor-latihan" : undefined}
          onClick={() => setNumbers(!numbers)}
          className="h-11 rounded-[7px]"
        >
          <LayoutGrid className="size-4" aria-hidden="true" />
          Daftar nomor
        </Button>
      </div>
      {numbers && (
        <fieldset
          id="daftar-nomor-latihan"
          className="mt-3 flex min-w-0 flex-wrap gap-2 rounded-[10px] border border-border bg-card p-3 sm:p-4"
          aria-label="Nomor soal"
        >
          {items.map((q, i) => (
            <Button
              key={q.id}
              type="button"
              className="h-10 min-w-10 rounded-[7px] px-2 font-mono tabular-nums"
              variant={i === index ? "default" : "outline"}
              aria-current={i === index ? "step" : undefined}
              aria-label={`Soal ${i + 1}, ${answers[q.id] === undefined ? "belum dijawab" : "sudah dijawab"}`}
              onClick={() => {
                goTo(i);
                setNumbers(false);
              }}
            >
              {i + 1}
              {answers[q.id] !== undefined ? " ✓" : ""}
            </Button>
          ))}
        </fieldset>
      )}
      <section className="my-5" key={item.id}>
        <div className="mb-3 rounded-[10px] border border-border border-l-2 border-l-accent bg-card px-4 py-3 sm:px-5">
          <h3 className="font-display text-lg font-bold leading-snug">
            {item.materi}
          </h3>
          <p className="mt-1 text-sm leading-relaxed text-muted-foreground">
            {item.ringkas}
          </p>
        </div>
        <QuestionCard
          number={index + 1}
          total={items.length}
          subtest={Subtest[item.subtest]}
          text={item.soal}
          options={item.opsi.map((text, j) => ({
            key: OPTION_KEYS[j],
            text,
            weight: BigInt(item.bobot[j]),
          }))}
          selected={selected}
          reveal={selected !== undefined}
          correctOption={OPTION_KEYS[item.bobot.indexOf(5)]}
          points={
            selected === undefined
              ? undefined
              : BigInt(item.bobot[OPTION_KEYS.indexOf(selected)])
          }
          explanation={
            item.subtest === Subtest.tkp && item.alasan_opsi
              ? [
                  item.alasan,
                  ...item.alasan_opsi.map(
                    (alasan, j) =>
                      `${OPTION_KEYS[j].toUpperCase()} · ${item.bobot[j]} poin: ${alasan}`,
                  ),
                ].join("\n\n")
              : item.alasan
          }
          onSelect={(key) =>
            setAnswers((prev) => ({ ...prev, [item.id]: key }))
          }
          ocid={`paket.${item.id}`}
        />
      </section>
      <div className="mb-3 flex flex-wrap justify-between gap-2">
        <Button
          type="button"
          variant="outline"
          className="h-11 rounded-[7px]"
          disabled={index === 0}
          onClick={() => goTo(index - 1)}
        >
          <ChevronLeft className="size-4" aria-hidden="true" />
          Sebelumnya
        </Button>
        <Button
          type="button"
          className="ml-auto h-11 rounded-[7px]"
          onClick={() =>
            index === items.length - 1 ? pickSubtest(null) : goTo(index + 1)
          }
        >
          {index === items.length - 1
            ? "Kembali ke pilihan subtes"
            : "Berikutnya"}
          <ChevronRight className="size-4" aria-hidden="true" />
        </Button>
      </div>
      <Button
        type="button"
        variant="ghost"
        className="h-10 rounded-[7px] text-muted-foreground"
        onClick={() => {
          if (!window.confirm("Hapus jawaban subtes ini dan mulai ulang?"))
            return;
          setAnswers((prev) =>
            Object.fromEntries(
              Object.entries(prev).filter(
                ([id]) => !items.some((q) => q.id === id),
              ),
            ),
          );
          goTo(0);
        }}
      >
        Ulangi {SUBTESTS[sub].code}
      </Button>
    </section>
  );
}
