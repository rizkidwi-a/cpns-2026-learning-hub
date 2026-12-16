import type { OptionKey, Subtest } from "@/backend";
import { IsiPaket } from "@/components/IsiPaket";
import { PaketLatihan } from "@/components/PaketLatihan";
import { Button } from "@/components/ui/button";
import { SUBTEST_ORDER } from "@/lib/cpns";
import { namaPaket, paketList } from "@/lib/paket";
import { useLocation, useNavigate } from "@tanstack/react-router";
import { BookOpen, ChevronDown } from "lucide-react";
import { type Dispatch, type SetStateAction, useEffect, useState } from "react";

function pilihanHash(hash: string) {
  const match = /^bab-(\d+)(?:-(twk|tiu|tkp))?$/.exec(hash);
  const bab = paketList.find((paket) => String(paket.bab) === match?.[1])?.bab;
  return {
    bab: bab ?? 59,
    subtest: bab
      ? (SUBTEST_ORDER.find((sub) => sub === match?.[2]) ?? null)
      : null,
  };
}

function useHashLatihan() {
  const routeHash = useLocation({ select: (location) => location.hash });
  const [prevRouteHash, setPrevRouteHash] = useState(routeHash);
  const [hash, setHash] = useState(routeHash);

  // Tautan TanStack mengubah riwayat tanpa memicu hashchange.
  if (routeHash !== prevRouteHash) {
    setPrevRouteHash(routeHash);
    setHash(routeHash);
  }
  useEffect(() => {
    const sync = () => setHash(window.location.hash.slice(1));
    window.addEventListener("hashchange", sync);
    return () => window.removeEventListener("hashchange", sync);
  }, []);

  return hash;
}

export default function LatihanPage() {
  const [answers, setAnswers] = useState<Record<string, OptionKey>>({});
  const hash = useHashLatihan();
  const { bab, subtest } = pilihanHash(hash);

  return (
    <section
      data-ocid="latihan.page"
      className="mx-auto max-w-[1160px] px-4 pb-12 pt-8 md:px-8 md:pb-16 md:pt-11"
    >
      <header className="mb-6 border-b border-border pb-5 md:mb-7 md:pb-6">
        <p className="mb-3 flex items-center gap-2 font-mono text-xs font-semibold uppercase tracking-wider text-accent">
          <BookOpen className="size-4" aria-hidden="true" />
          Latihan tanpa batas waktu
        </p>
        <h1 className="font-display text-4xl font-bold leading-none tracking-tight md:text-5xl">
          Latihan Soal SKD
        </h1>
        <p className="mt-3 max-w-2xl text-sm leading-relaxed text-muted-foreground sm:text-base">
          Pilih subtes, jawab soal satu per satu, dan langsung lihat kunci
          jawaban beserta pembahasannya.
        </p>
      </header>

      <PilihanLatihan
        key={hash}
        bab={bab}
        awal={subtest}
        answers={answers}
        setAnswers={setAnswers}
      />
    </section>
  );
}

function PilihanLatihan({
  bab,
  awal,
  answers,
  setAnswers,
}: {
  bab: number;
  awal: Subtest | null;
  answers: Record<string, OptionKey>;
  setAnswers: Dispatch<SetStateAction<Record<string, OptionKey>>>;
}) {
  const navigate = useNavigate();
  const [subtest, setSubtest] = useState(awal);
  const [expanded, setExpanded] = useState(false);
  const showGrid = !subtest || expanded;

  return (
    <div className="min-w-0 space-y-6 md:space-y-7">
      <section
        className="min-w-0 rounded-[10px] border border-border bg-card p-3 sm:p-4"
        aria-labelledby="judul-pilih-paket"
      >
        <div className="flex flex-wrap items-center justify-between gap-2">
          <h2 id="judul-pilih-paket" className="font-display text-lg font-bold">
            {subtest ? namaPaket(bab) : "Pilih paket latihan"}
          </h2>
          {subtest && (
            <Button
              type="button"
              variant="outline"
              aria-controls="sumber-latihan"
              aria-expanded={expanded}
              className="h-9 rounded-[7px] px-2.5"
              onClick={() => setExpanded(!expanded)}
            >
              {expanded ? "Tutup pilihan paket" : "Ganti paket"}
              <ChevronDown
                className={`size-4 ${expanded ? "rotate-180" : ""}`}
                aria-hidden="true"
              />
            </Button>
          )}
        </div>
        <fieldset
          id="sumber-latihan"
          aria-label="Sumber latihan"
          hidden={!showGrid}
          className="mt-3 grid min-w-0 grid-cols-4 gap-1.5 sm:grid-cols-5 lg:grid-cols-10 [&[hidden]]:hidden"
        >
          {paketList.map((paket) => (
            <Button
              key={paket.bab}
              type="button"
              variant={bab === paket.bab ? "default" : "outline"}
              aria-pressed={bab === paket.bab}
              onClick={() => {
                if (bab === paket.bab) {
                  setSubtest(null);
                  setExpanded(false);
                }
                void navigate({
                  to: "/latihan",
                  hash: `bab-${paket.bab}`,
                  resetScroll: false,
                });
              }}
              className="h-10 min-w-0 rounded-[7px] px-1 font-mono text-xs tabular-nums shadow-none"
            >
              {namaPaket(paket.bab)}
            </Button>
          ))}
        </fieldset>
      </section>
      <IsiPaket bab={bab}>
        {(paket) => (
          <PaketLatihan
            paket={paket}
            subtest={subtest}
            onSubtestChange={(sub) => {
              setSubtest(sub);
              setExpanded(false);
            }}
            answers={answers}
            setAnswers={setAnswers}
          />
        )}
      </IsiPaket>
    </div>
  );
}
