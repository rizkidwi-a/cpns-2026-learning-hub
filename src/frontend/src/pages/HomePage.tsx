import { PilihSubtes } from "@/components/PilihSubtes";
import { SoalHarian } from "@/components/SoalHarian";
import { SKD, SUBTESTS, SUBTEST_ORDER } from "@/lib/cpns";
import { paketPenuh } from "@/lib/paket";
import { type RingkasanBab, riwayatBab } from "@/lib/tryoutBab";
import { cn } from "@/lib/utils";
import { useInternetIdentity } from "@caffeineai/core-infrastructure";
import { Link } from "@tanstack/react-router";
import {
  ArrowRight,
  BookOpen,
  CalendarDays,
  ChartNoAxesColumn,
  ChevronDown,
  Timer,
} from "lucide-react";

const DATE_FORMAT = new Intl.DateTimeFormat("id-ID", { dateStyle: "full" });
const NUMBER_FORMAT = new Intl.NumberFormat("id-ID");
const FOCUS_CLASS =
  "focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-ring";
const HERO_LINK_CLASS =
  "inline-flex h-11 items-center justify-center gap-2 whitespace-nowrap rounded-[7px] px-3.5 text-sm font-bold transition-colors sm:px-4";
const CARD_CLASS = "rounded-[10px] border border-border bg-card";

function ToolbarStudi() {
  const now = new Date();
  const localDate = [
    now.getFullYear(),
    String(now.getMonth() + 1).padStart(2, "0"),
    String(now.getDate()).padStart(2, "0"),
  ].join("-");

  return (
    <div className="flex min-h-14 flex-wrap items-center justify-between gap-x-3 gap-y-1 border-b border-[#183f36]/25 py-2 md:min-h-[68px]">
      <p className="flex items-center gap-2.5 font-mono text-[11px] font-semibold uppercase tracking-[0.18em] sm:text-xs">
        <BookOpen className="size-[17px] shrink-0" aria-hidden="true" />
        Meja Studi
      </p>
      <time
        dateTime={localDate}
        className="flex items-center gap-1.5 font-mono text-[10px] font-medium text-muted-foreground sm:gap-2 sm:text-xs"
      >
        <CalendarDays className="size-3.5 shrink-0" aria-hidden="true" />
        {DATE_FORMAT.format(now)}
      </time>
    </div>
  );
}

function Hero() {
  const jumlahPaket = paketPenuh.length;
  const jumlahSoal = NUMBER_FORMAT.format(jumlahPaket * SKD.totalQuestions);

  return (
    <section
      aria-labelledby="home-greeting"
      className="grid items-center gap-5 pb-5 pt-7 md:min-h-[340px] md:grid-cols-[minmax(0,0.94fr)_minmax(0,1.06fr)] md:gap-2 md:py-5 xl:gap-3"
    >
      <div className="min-w-0">
        <h1
          id="home-greeting"
          className="font-display text-[clamp(2.625rem,10.7vw,3.75rem)] font-normal leading-[0.98] tracking-[-0.055em] md:text-[clamp(3.375rem,5.65vw,4.75rem)]"
        >
          Persiapan SKD <br />
          CPNS <em className="text-[#c34b25]">2026</em>
        </h1>
        <p className="mt-3.5 text-sm leading-relaxed text-muted-foreground sm:text-base md:mt-4">
          {jumlahPaket} paket latihan, {jumlahSoal} soal, dan simulasi CAT.
        </p>
        <div className="mt-5 flex flex-wrap gap-2.5 md:mt-6">
          <Link
            to="/latihan"
            data-ocid="home.latihan.link"
            className={cn(
              HERO_LINK_CLASS,
              FOCUS_CLASS,
              "border border-primary bg-primary text-primary-foreground hover:bg-primary/90",
            )}
          >
            Mulai latihan
            <ArrowRight className="size-4" aria-hidden="true" />
          </Link>
          <Link
            to="/tryout"
            data-ocid="home.tryout.link"
            className={cn(
              HERO_LINK_CLASS,
              FOCUS_CLASS,
              "border border-primary/45 text-primary hover:border-primary hover:bg-primary/5",
            )}
          >
            <Timer className="size-4" aria-hidden="true" />
            <span data-ocid="home.hero.primary_button">Tryout CAT</span>
          </Link>
        </div>
      </div>
      <figure className="w-full min-w-0 max-w-[380px] justify-self-center md:max-w-[560px] md:justify-self-end">
        <img
          src="/assets/images/gedung-sate.svg"
          width={560}
          height={300}
          alt="Ilustrasi bergaya gravir Gedung Sate dengan matahari jingga"
          fetchPriority="high"
          className="h-auto w-full"
        />
        <figcaption className="mt-1 flex items-center justify-end gap-2 font-mono text-[10px] font-medium uppercase tracking-[0.13em] text-muted-foreground">
          <span className="h-px w-5 bg-[#c34b25]/65" aria-hidden="true" />
          Gedung Sate · Bandung
        </figcaption>
      </figure>
    </section>
  );
}

function ProgresTryout() {
  const { identity } = useInternetIdentity();
  const owner = identity?.getPrincipal().toText() ?? "2vxsx-fae";
  const history = riwayatBab(owner);
  const best = history.reduce<RingkasanBab | undefined>(
    (current, row) => (!current || row.total > current.total ? row : current),
    undefined,
  );

  return (
    <section
      aria-labelledby="home-progress-title"
      className={cn(CARD_CLASS, "px-4 pt-4 sm:px-5")}
    >
      <h2
        id="home-progress-title"
        className="flex items-center gap-2.5 font-display text-[26px] font-normal leading-tight"
      >
        <ChartNoAxesColumn
          className="size-[17px] shrink-0 text-[#a63b20]"
          aria-hidden="true"
        />
        Progres tryout
      </h2>
      <dl className="my-3 grid grid-cols-2 gap-3 border-y border-border py-2.5">
        <div>
          <dt className="font-mono text-[10px] font-semibold uppercase tracking-[0.08em] text-muted-foreground">
            Skor terbaik
          </dt>
          <dd className="mt-1 flex items-baseline gap-1 font-mono text-xs tabular-nums text-muted-foreground">
            <span className="font-display text-3xl leading-none text-foreground">
              {best?.total ?? 0}
            </span>
            /{SKD.maxTotal}
          </dd>
        </div>
        <div className="border-l border-border pl-3">
          <dt className="font-mono text-[10px] font-semibold uppercase tracking-[0.08em] text-muted-foreground">
            Tryout selesai
          </dt>
          <dd className="mt-1 font-display text-3xl leading-none tabular-nums">
            {history.length}
          </dd>
        </div>
      </dl>
      <ul className="space-y-2">
        {SUBTEST_ORDER.map((key) => {
          const subtest = SUBTESTS[key];
          const score = best?.[key] ?? 0;
          const percent = Math.min(
            100,
            Math.max(0, (score / subtest.maxScore) * 100),
          );

          return (
            <li
              key={key}
              className="grid grid-cols-[2rem_minmax(0,1fr)_4rem] items-center gap-2 font-mono text-xs"
            >
              <span className={cn("font-bold", subtest.textClass)}>
                {subtest.code}
              </span>
              <div
                aria-hidden="true"
                className="h-1 overflow-hidden rounded-full bg-foreground/10"
              >
                <div
                  className={cn("h-full rounded-full", subtest.bgClass)}
                  style={{ width: `${percent}%` }}
                />
              </div>
              <span className="text-right tabular-nums text-muted-foreground">
                <span className="font-semibold text-foreground">{score}</span>/
                {subtest.maxScore}
              </span>
            </li>
          );
        })}
      </ul>
      <div className="mt-3 border-t border-border">
        <Link
          to="/tryout/$slug"
          params={{ slug: "bab-59" }}
          hash="riwayat-tryout"
          className={cn(
            "inline-flex min-h-11 items-center gap-1.5 rounded-[7px] text-sm font-bold text-primary underline-offset-4 hover:underline",
            FOCUS_CLASS,
          )}
        >
          Lihat riwayat
          <ArrowRight className="size-4" aria-hidden="true" />
        </Link>
      </div>
    </section>
  );
}

function MateriShortcut() {
  return (
    <Link
      to="/materi"
      data-ocid="home.materi.link"
      aria-label="Buka materi"
      className={cn(
        CARD_CLASS,
        FOCUS_CLASS,
        "group flex items-start gap-3 bg-primary/[0.035] px-4 py-4 transition-colors hover:border-primary/45 hover:bg-primary/[0.07] sm:px-5",
      )}
    >
      <BookOpen
        className="mt-1 size-[17px] shrink-0 text-[#a63b20]"
        aria-hidden="true"
      />
      <span className="min-w-0 flex-1">
        <span
          data-ocid="home.hero.secondary_button"
          className="block font-display text-[26px] leading-none"
        >
          Materi
        </span>
        <span className="mt-1.5 block text-xs leading-relaxed text-muted-foreground">
          Kisi-kisi dan lembar ringkas SKD
        </span>
        <span className="mt-2.5 inline-flex items-center gap-1.5 text-sm font-bold text-primary underline-offset-4 group-hover:underline">
          Buka materi
          <ArrowRight className="size-4" aria-hidden="true" />
        </span>
      </span>
    </Link>
  );
}

function StrukturSKD() {
  return (
    <details
      data-ocid="home.structure.section"
      className="group mt-8 border-y border-border"
    >
      <summary
        className={cn(
          "flex min-h-12 cursor-pointer list-none items-center gap-3 py-2.5 [&::-webkit-details-marker]:hidden",
          FOCUS_CLASS,
        )}
      >
        <span className="min-w-0 flex-1 sm:flex sm:items-baseline sm:gap-4">
          <span className="block font-display text-xl">Struktur SKD</span>
          <span className="block text-xs text-muted-foreground">
            {SKD.totalQuestions} soal · {SKD.durationMinutes} menit · Maks.{" "}
            {SKD.maxTotal} poin
          </span>
        </span>
        <ChevronDown
          className="size-4 shrink-0 transition-transform group-open:rotate-180"
          aria-hidden="true"
        />
      </summary>
      <div className="border-t border-border pb-2 pt-3 text-sm">
        <p data-ocid="home.rules.section" className="text-muted-foreground">
          Untuk lulus, nilai setiap subtes harus mencapai ambang batasnya.
        </p>
        <ul className="mt-2 divide-y divide-border">
          {SUBTEST_ORDER.map((key, index) => {
            const subtest = SUBTESTS[key];
            return (
              <li
                key={key}
                data-ocid={`home.subtest.card.${index + 1}`}
                className="grid gap-1.5 py-3 sm:grid-cols-[minmax(0,1fr)_auto] sm:items-center sm:gap-4"
              >
                <div>
                  <p className="font-semibold">
                    <span className={cn("font-mono", subtest.textClass)}>
                      {subtest.code}
                    </span>
                    {" · "}
                    {subtest.name} ({subtest.questionCount} soal)
                  </p>
                  <p className="mt-0.5 text-xs text-muted-foreground">
                    {key === "tkp"
                      ? "Jawaban berbobot 1–5 poin, kosong 0 poin"
                      : subtest.scoring}
                  </p>
                </div>
                <dl
                  data-ocid={`home.rules.item.${index + 1}`}
                  className="flex gap-1.5 text-xs text-muted-foreground"
                >
                  <dt>Ambang batas</dt>
                  <dd className="font-mono tabular-nums">
                    <span className="font-bold text-foreground">
                      {subtest.passingGrade}
                    </span>
                    /{subtest.maxScore}
                  </dd>
                </dl>
              </li>
            );
          })}
        </ul>
      </div>
    </details>
  );
}

export default function HomePage() {
  return (
    <div
      data-ocid="home.page"
      className="mx-auto max-w-[1210px] px-4 pb-10 sm:px-7 lg:px-10 lg:pb-14 xl:px-12"
    >
      <ToolbarStudi />
      <Hero />
      <PilihSubtes />
      <div className="mt-[30px] grid items-start gap-[22px] md:grid-cols-[minmax(0,1.7fr)_minmax(0,1fr)]">
        <SoalHarian />
        <div className="min-w-0 space-y-3">
          <ProgresTryout />
          <MateriShortcut />
        </div>
      </div>
      <StrukturSKD />
    </div>
  );
}
