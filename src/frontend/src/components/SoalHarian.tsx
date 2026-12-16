import { Button } from "@/components/ui/button";
import { type Paket, muatPaket } from "@/lib/paket";
import { cn } from "@/lib/utils";
import { useQuery } from "@tanstack/react-query";
import { ArrowRight, Check, Lightbulb, X, Zap } from "lucide-react";
import { type ReactNode, useEffect, useId, useRef, useState } from "react";

const SUBTES = {
  twk: "bg-chart-1/10 text-chart-1",
  tiu: "bg-chart-2/10 text-chart-2",
  tkp: "bg-chart-3/10 text-chart-3",
};
const ROTASI = ["twk", "tiu", "tkp"] as const;
const HURUF = ["A", "B", "C", "D", "E"];
const MS_PER_HARI = 86_400_000;
type Subtes = (typeof ROTASI)[number];

function hariLokal(sekarang = new Date()) {
  // Ambil tanggal kalender lokal, lalu hitung urutan harinya tanpa efek DST.
  return (
    Date.UTC(sekarang.getFullYear(), sekarang.getMonth(), sekarang.getDate()) /
    MS_PER_HARI
  );
}

function urutkanSoal(paket: Paket) {
  // Analogi TIU nomor 54 singkat di seluruh Bab 49–58.
  const pembuka = paket.latihan.find((soal) => soal.id === `b${paket.bab}-054`);
  const kelompok = ROTASI.map((subtes) =>
    paket.latihan.filter((soal) => soal.subtest === subtes && soal !== pembuka),
  );
  const urutan = pembuka ? [pembuka] : [];
  const putaran = Math.max(...kelompok.map((soal) => soal.length));
  for (let i = 0; i < putaran; i++) {
    for (const soal of kelompok) {
      if (soal[i]) urutan.push(soal[i]);
    }
  }
  return urutan;
}

function BingkaiSoal({
  subtes,
  children,
}: { subtes?: Subtes; children: ReactNode }) {
  const judulId = useId();
  return (
    <section
      aria-labelledby={judulId}
      data-ocid="home.daily_question.card"
      className="min-w-0 rounded-[10px] border border-foreground/45 bg-card p-4 font-body text-card-foreground sm:p-5 lg:px-6"
    >
      <header className="mb-4 border-b border-border pb-3.5">
        <p className="flex items-center gap-1.5 font-mono text-[10px] font-semibold uppercase tracking-[0.15em] text-[#a63b20]">
          <Zap className="size-3.5" aria-hidden="true" />
          Latihan singkat
        </p>
        <div className="mt-1.5 flex flex-wrap items-center justify-between gap-x-3 gap-y-1.5">
          <h2
            id={judulId}
            className="font-display text-[32px] font-normal leading-none tracking-[-0.035em] sm:text-[36px]"
          >
            Soal hari ini
          </h2>
          {subtes && (
            <span
              className={cn(
                "inline-flex shrink-0 items-center gap-1.5 rounded-[6px] border border-current px-2 py-1 font-mono text-[11px] font-semibold tracking-[0.08em]",
                SUBTES[subtes],
              )}
            >
              <span
                className="size-1.5 rounded-full bg-current"
                aria-hidden="true"
              />
              {subtes.toUpperCase()}
            </span>
          )}
        </div>
      </header>
      {children}
    </section>
  );
}

function IsiSoalHarian({ paket }: { paket: Paket }) {
  const [urutan] = useState(() => urutkanSoal(paket));
  const [posisi, setPosisi] = useState(0);
  const [jawaban, setJawaban] = useState<number | null>(null);
  const soalId = useId();
  const teksSoal = useRef<HTMLParagraphElement>(null);
  const fokusSoalBerikutnya = useRef(false);

  useEffect(() => {
    if (fokusSoalBerikutnya.current) {
      teksSoal.current?.focus();
      fokusSoalBerikutnya.current = false;
    }
  });

  const soal = urutan[posisi];
  if (!soal) {
    return (
      <BingkaiSoal>
        <p role="alert" className="text-sm text-muted-foreground">
          Soal hari ini belum tersedia.
        </p>
      </BingkaiSoal>
    );
  }

  const subtes = soal.subtest as Subtes;
  const tkp = subtes === "tkp";
  const kunci = soal.bobot.indexOf(Math.max(...soal.bobot));
  const dijawab = jawaban !== null;
  const poin = jawaban !== null ? soal.bobot[jawaban] : null;
  const tanggapan = tkp
    ? jawaban === kunci
      ? "Jawaban terbaik"
      : "Jawaban dinilai"
    : jawaban === kunci
      ? "Jawaban benar"
      : "Jawaban belum tepat";

  return (
    <BingkaiSoal subtes={subtes}>
      <p
        id={soalId}
        ref={teksSoal}
        tabIndex={-1}
        className="whitespace-pre-line break-words rounded-[6px] text-[15px] font-semibold leading-relaxed focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-ring"
      >
        {soal.soal}
      </p>

      <fieldset aria-labelledby={soalId} className="mt-4 min-w-0 space-y-2">
        {soal.opsi.map((opsi, i) => {
          const dipilih = jawaban === i;
          const terbaik = dijawab && i === kunci;
          const keliru = dipilih && !terbaik && !tkp;
          return (
            <button
              type="button"
              key={HURUF[i]}
              data-ocid={`home.daily_question.option.${i + 1}`}
              aria-pressed={dipilih}
              aria-disabled={dijawab}
              tabIndex={dijawab && !dipilih ? -1 : undefined}
              onClick={() => {
                if (!dijawab) setJawaban(i);
              }}
              className={cn(
                "flex min-h-11 w-full items-center gap-2.5 rounded-[7px] border px-2.5 py-1.5 text-left text-sm leading-relaxed transition-colors sm:px-3",
                "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2",
                !dijawab && "hover:border-primary/50 hover:bg-primary/[0.045]",
                dijawab && "cursor-default",
                terbaik && "border-success/40 bg-success/5",
                keliru && "border-destructive/40 bg-destructive/5",
                tkp && dipilih && !terbaik && "border-primary/40 bg-primary/5",
              )}
            >
              <span
                className={cn(
                  "grid size-7 shrink-0 place-items-center rounded-[5px] bg-muted font-mono text-xs font-bold text-muted-foreground",
                  terbaik && "bg-success/15 text-success",
                  keliru && "bg-destructive/10 text-destructive",
                  tkp && dipilih && !terbaik && "bg-primary/10 text-primary",
                )}
              >
                {HURUF[i]}
              </span>
              <span className="min-w-0 flex-1 whitespace-pre-line break-words">
                {opsi}
              </span>
              {terbaik && (
                <Check
                  className="size-4 shrink-0 text-success"
                  aria-hidden="true"
                />
              )}
              {keliru && (
                <X
                  className="size-4 shrink-0 text-destructive"
                  aria-hidden="true"
                />
              )}
              {tkp && dijawab && (
                <span className="shrink-0 text-xs font-semibold text-muted-foreground">
                  {soal.bobot[i]} poin
                </span>
              )}
            </button>
          );
        })}
      </fieldset>

      <output
        className={cn(
          "mt-4 flex flex-wrap items-center justify-between gap-2 text-sm",
          !dijawab && "sr-only",
        )}
      >
        {dijawab && (
          <>
            <span>
              <strong>{tanggapan}</strong>
              <span className="text-muted-foreground">
                {tkp ? " · Opsi terbaik: " : " · Kunci: "}
                {HURUF[kunci]}
              </span>
            </span>
            <span className="rounded-[6px] bg-[#c34b25]/10 px-2.5 py-1 font-mono text-xs font-bold text-[#a63b20]">
              +{poin} poin
            </span>
          </>
        )}
      </output>

      {dijawab && (
        <>
          <div
            data-ocid="home.daily_question.explanation.panel"
            className="mt-3 rounded-[7px] border border-[#c34b25]/25 bg-[#c34b25]/[0.045] p-3.5 text-sm leading-relaxed sm:p-4"
          >
            <h3 className="mb-1.5 flex items-center gap-2 font-display text-xl font-normal">
              <Lightbulb className="size-4 text-[#a63b20]" aria-hidden="true" />
              Pembahasan
            </h3>
            <p className="whitespace-pre-line break-words">{soal.alasan}</p>
            {tkp && soal.alasan_opsi && (
              <ul className="mt-3 space-y-2 border-t border-border pt-3">
                {soal.alasan_opsi.map((alasan, i) => (
                  <li
                    key={HURUF[i]}
                    className="whitespace-pre-line break-words"
                  >
                    <strong>
                      {HURUF[i]} · {soal.bobot[i]} poin:
                    </strong>{" "}
                    {alasan}
                  </li>
                ))}
              </ul>
            )}
          </div>
          <div className="mt-4 flex justify-end">
            <Button
              type="button"
              data-ocid="home.daily_question.next_button"
              className="h-11 rounded-[7px] px-4 font-semibold"
              onClick={() => {
                fokusSoalBerikutnya.current = true;
                setPosisi((posisi + 1) % urutan.length);
                setJawaban(null);
              }}
            >
              Soal lainnya
              <ArrowRight className="size-4" aria-hidden="true" />
            </Button>
          </div>
        </>
      )}
    </BingkaiSoal>
  );
}

export function SoalHarian() {
  const [hari, setHari] = useState(() => hariLokal());
  const bab = 49 + (((hari % 10) + 10) % 10);
  const paket = useQuery({
    queryKey: ["isi-paket", bab],
    queryFn: () => muatPaket(bab),
    staleTime: Number.POSITIVE_INFINITY,
    retry: false,
  });

  useEffect(() => {
    let timer: number | undefined;
    function perbaruiHari() {
      window.clearTimeout(timer);
      const sekarang = new Date();
      setHari(hariLokal(sekarang));
      const besok = new Date(sekarang);
      besok.setHours(24, 0, 0, 0);
      timer = window.setTimeout(
        perbaruiHari,
        besok.getTime() - sekarang.getTime(),
      );
    }
    perbaruiHari();
    document.addEventListener("visibilitychange", perbaruiHari);
    return () => {
      window.clearTimeout(timer);
      document.removeEventListener("visibilitychange", perbaruiHari);
    };
  }, []);

  if (paket.isPending) {
    return (
      <BingkaiSoal>
        <output className="block text-sm text-muted-foreground">
          Memuat soal hari ini…
        </output>
      </BingkaiSoal>
    );
  }

  if (paket.isError) {
    return (
      <BingkaiSoal>
        <p role="alert" className="text-sm text-muted-foreground">
          Soal hari ini belum bisa dimuat. Periksa koneksi Anda.
        </p>
        <Button
          type="button"
          variant="outline"
          className="mt-3 h-11 rounded-[7px]"
          disabled={paket.isFetching}
          onClick={() => void paket.refetch()}
        >
          {paket.isFetching ? "Memuat ulang…" : "Coba lagi"}
        </Button>
      </BingkaiSoal>
    );
  }

  return <IsiSoalHarian key={hari} paket={paket.data} />;
}
