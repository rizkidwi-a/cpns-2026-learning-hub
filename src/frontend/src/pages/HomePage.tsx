import { Button } from "@/components/ui/button";
import { SKD, SUBTESTS, SUBTEST_ORDER } from "@/lib/cpns";
import { cn } from "@/lib/utils";
import { Link } from "@tanstack/react-router";
import {
  ArrowRight,
  BookOpen,
  CheckCircle2,
  Clock,
  ListChecks,
  Timer,
} from "lucide-react";
import { motion } from "motion/react";

const DOUBT = new Set([3, 12, 20]);
const EMPTY = new Set([6, 7, 10, 11, 13, 22, 24, 27, 28, 29]);
const GRID = Array.from({ length: 30 }, (_, i) => i + 1);

const ENTRY_POINTS = [
  {
    to: "/materi" as const,
    icon: BookOpen,
    title: "Pelajari Materi",
    text: "Ringkasan kisi-kisi TWK, TIU, dan TKP per topik beserta poin penting.",
    cta: "Buka Materi",
    ocid: "home.materi.link",
  },
  {
    to: "/latihan" as const,
    icon: ListChecks,
    title: "Latihan per Subtes",
    text: "Kerjakan soal satu subtes dengan pembahasan langsung setelah menjawab.",
    cta: "Mulai Latihan",
    ocid: "home.latihan.link",
  },
  {
    to: "/tryout" as const,
    icon: Timer,
    title: "Tryout SKD Lengkap",
    text: `${SKD.totalQuestions} soal dalam ${SKD.durationMinutes} menit dengan sistem CAT dan penilaian otomatis.`,
    cta: "Mulai Tryout",
    ocid: "home.tryout.link",
  },
];

function cellClass(n: number) {
  if (DOUBT.has(n)) return "cat-cell-doubt";
  if (EMPTY.has(n)) return "";
  return "cat-cell-answered";
}

export default function HomePage() {
  return (
    <div data-ocid="home.page">
      {/* Hero */}
      <section className="bg-background bg-sheet-dots border-b border-border">
        <div className="container grid items-center gap-12 px-4 py-16 md:px-8 md:py-24 lg:grid-cols-[1.15fr_1fr]">
          <motion.div
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4 }}
          >
            <span className="inline-flex items-center rounded-full bg-accent/30 px-3 py-1 text-xs font-semibold uppercase tracking-widest text-foreground">
              Persiapan SKD CPNS 2026
            </span>
            <h1 className="mt-5 font-display text-4xl font-bold leading-tight tracking-tight text-foreground md:text-6xl">
              Latihan SKD seperti{" "}
              <span className="highlight-mark">ujian sungguhan</span>
            </h1>
            <p className="mt-5 max-w-xl text-base leading-relaxed text-muted-foreground md:text-lg">
              Pahami struktur Seleksi Kompetensi Dasar, pelajari kisi-kisi tiap
              subtes, lalu uji diri dengan tryout CAT {SKD.totalQuestions} soal
              lengkap dengan perhitungan passing grade.
            </p>
            <div className="mt-8 flex flex-col gap-3 sm:flex-row">
              <Button
                asChild
                size="lg"
                className="rounded-md transition-smooth"
              >
                <Link to="/tryout" data-ocid="home.hero.primary_button">
                  Mulai Tryout Sekarang
                  <ArrowRight className="ml-1 h-4 w-4" />
                </Link>
              </Button>
              <Button
                asChild
                size="lg"
                variant="outline"
                className="rounded-md bg-card transition-smooth"
              >
                <Link to="/materi" data-ocid="home.hero.secondary_button">
                  Pelajari Materi
                </Link>
              </Button>
            </div>
            <ul className="mt-6 space-y-2 text-sm text-muted-foreground">
              <li className="flex items-center gap-2">
                <CheckCircle2 className="h-4 w-4 text-primary" />
                Struktur {SKD.totalQuestions} soal · {SKD.durationMinutes} menit
                sesuai format CAT BKN
              </li>
              <li className="flex items-center gap-2">
                <CheckCircle2 className="h-4 w-4 text-primary" />
                Penilaian otomatis dan status lulus ambang batas
              </li>
            </ul>
          </motion.div>

          <motion.div
            aria-hidden="true"
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.1 }}
            className="mx-auto w-full max-w-sm rounded-lg border border-border bg-card shadow-elevated"
          >
            <div className="flex items-center justify-between border-b border-border px-5 py-4">
              <span className="text-xs font-semibold uppercase tracking-widest text-foreground">
                Simulasi Ujian CAT
              </span>
              <div className="text-right">
                <p className="text-[10px] uppercase tracking-widest text-muted-foreground">
                  Sisa waktu
                </p>
                <p className="font-mono text-lg font-semibold tabular text-foreground">
                  01:24:37
                </p>
              </div>
            </div>
            <div className="p-5">
              <p className="mb-4 text-sm text-foreground">
                Soal No. 14 dari {SKD.totalQuestions}
              </p>
              <div className="grid grid-cols-6 gap-2">
                {GRID.map((n) => (
                  <span
                    key={n}
                    className={cn(
                      "cat-cell h-9 w-full",
                      cellClass(n),
                      n === 14 && "cat-cell-current",
                    )}
                  >
                    {n}
                  </span>
                ))}
              </div>
              <div className="mt-4 flex flex-wrap gap-x-4 gap-y-1 border-t border-border pt-3 text-xs text-muted-foreground">
                <span className="flex items-center gap-1.5">
                  <span className="h-2.5 w-2.5 rounded-full bg-primary" />
                  Terjawab
                </span>
                <span className="flex items-center gap-1.5">
                  <span className="h-2.5 w-2.5 rounded-full bg-warning" />
                  Ragu-ragu
                </span>
                <span className="flex items-center gap-1.5">
                  <span className="h-2.5 w-2.5 rounded-full border border-input" />
                  Belum dijawab
                </span>
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Struktur SKD */}
      <section
        data-ocid="home.structure.section"
        className="bg-background py-16 md:py-24"
      >
        <div className="container px-4 md:px-8">
          <p className="text-xs font-semibold uppercase tracking-widest text-primary">
            Struktur SKD CPNS 2026
          </p>
          <h2 className="mt-2 font-display text-2xl font-bold text-foreground md:text-4xl">
            Tiga subtes, satu sesi ujian
          </h2>
          <div className="mt-6 grid grid-cols-3 gap-3 sm:max-w-xl">
            {[
              { label: "Total soal", value: `${SKD.totalQuestions}` },
              { label: "Durasi", value: `${SKD.durationMinutes} menit` },
              { label: "Nilai maksimal", value: `${SKD.maxTotal}` },
            ].map((s) => (
              <div
                key={s.label}
                className="rounded-lg border border-border bg-card p-3 md:p-4"
              >
                <p className="font-mono text-xl font-bold tabular text-foreground md:text-2xl">
                  {s.value}
                </p>
                <p className="mt-1 text-xs text-muted-foreground">{s.label}</p>
              </div>
            ))}
          </div>

          <div className="mt-10 grid gap-4 md:grid-cols-3 md:gap-6">
            {SUBTEST_ORDER.map((key, idx) => {
              const s = SUBTESTS[key];
              return (
                <article
                  key={key}
                  data-ocid={`home.subtest.card.${idx + 1}`}
                  className={cn(
                    "flex flex-col rounded-lg border border-border border-t-[3px] bg-card p-5 shadow-card md:p-6",
                    s.ruleClass,
                  )}
                >
                  <span
                    className={cn(
                      "w-fit rounded-full border px-2.5 py-0.5 text-xs font-semibold",
                      s.badgeClass,
                    )}
                  >
                    {s.code}
                  </span>
                  <h3 className="mt-3 font-display text-xl font-bold text-foreground">
                    {s.name}
                  </h3>
                  <p className="mt-2 flex-1 text-sm leading-relaxed text-muted-foreground">
                    {s.description}
                  </p>
                  <dl className="mt-5 grid grid-cols-3 gap-2 border-t border-border pt-4 text-center">
                    <div>
                      <dt className="text-[11px] text-muted-foreground">
                        Soal
                      </dt>
                      <dd className="font-mono text-lg font-bold tabular text-foreground">
                        {s.questionCount}
                      </dd>
                    </div>
                    <div>
                      <dt className="text-[11px] text-muted-foreground">
                        Passing grade
                      </dt>
                      <dd
                        className={cn(
                          "font-mono text-lg font-bold tabular",
                          s.textClass,
                        )}
                      >
                        {s.passingGrade}
                      </dd>
                    </div>
                    <div>
                      <dt className="text-[11px] text-muted-foreground">
                        Maks.
                      </dt>
                      <dd className="font-mono text-lg font-bold tabular text-foreground">
                        {s.maxScore}
                      </dd>
                    </div>
                  </dl>
                  <p className="mt-4 rounded-md bg-muted px-3 py-2 text-xs leading-relaxed text-foreground">
                    {s.scoring}
                  </p>
                </article>
              );
            })}
          </div>
        </div>
      </section>

      {/* Aturan kelulusan */}
      <section
        data-ocid="home.rules.section"
        className="border-y border-border bg-muted/40 py-16 md:py-24"
      >
        <div className="container grid gap-10 px-4 md:px-8 lg:grid-cols-2">
          <div>
            <p className="text-xs font-semibold uppercase tracking-widest text-primary">
              Aturan penilaian
            </p>
            <h2 className="mt-2 font-display text-2xl font-bold text-foreground md:text-4xl">
              Lulus berarti melewati ketiga ambang batas
            </h2>
            <p className="mt-4 text-base leading-relaxed text-muted-foreground">
              Peserta dinyatakan memenuhi nilai ambang batas (passing grade)
              hanya jika nilai TWK, TIU, dan TKP masing-masing mencapai batas
              minimal. Total nilai tinggi tidak menolong jika satu subtes saja
              berada di bawah ambang batas.
            </p>
          </div>
          <ol className="space-y-3">
            {SUBTEST_ORDER.map((key, idx) => {
              const s = SUBTESTS[key];
              const pct = (s.passingGrade / s.maxScore) * 100;
              return (
                <li
                  key={key}
                  data-ocid={`home.rules.item.${idx + 1}`}
                  className="rounded-lg border border-border bg-card p-4"
                >
                  <div className="flex items-baseline justify-between gap-3">
                    <span className="font-semibold text-foreground">
                      {s.code}{" "}
                      <span className="font-normal text-muted-foreground">
                        minimal
                      </span>
                    </span>
                    <span className="font-mono text-sm tabular text-muted-foreground">
                      <span className={cn("font-bold", s.textClass)}>
                        {s.passingGrade}
                      </span>{" "}
                      / {s.maxScore}
                    </span>
                  </div>
                  <div className="mt-3 h-2 overflow-hidden rounded-full bg-muted">
                    <div
                      className={cn("h-full rounded-full", s.bgClass)}
                      style={{ width: `${pct}%` }}
                    />
                  </div>
                </li>
              );
            })}
            <li className="flex items-center gap-2 px-1 pt-1 text-sm text-muted-foreground">
              <Clock className="h-4 w-4 text-primary" />
              Seluruh {SKD.totalQuestions} soal dikerjakan dalam satu sesi{" "}
              {SKD.durationMinutes} menit.
            </li>
          </ol>
        </div>
      </section>

      {/* Mulai belajar */}
      <section className="bg-background py-16 md:py-24">
        <div className="container px-4 md:px-8">
          <h2 className="font-display text-2xl font-bold text-foreground md:text-4xl">
            Pilih cara belajar Anda
          </h2>
          <div className="mt-8 grid gap-4 md:grid-cols-3 md:gap-6">
            {ENTRY_POINTS.map((e) => (
              <Link
                key={e.to}
                to={e.to}
                data-ocid={e.ocid}
                className="group flex flex-col rounded-lg border border-border bg-card p-5 transition-smooth hover:-translate-y-0.5 hover:border-primary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring md:p-6"
              >
                <span className="flex h-11 w-11 items-center justify-center rounded-md bg-secondary text-primary">
                  <e.icon className="h-5 w-5" />
                </span>
                <h3 className="mt-4 font-display text-lg font-bold text-foreground">
                  {e.title}
                </h3>
                <p className="mt-2 flex-1 text-sm leading-relaxed text-muted-foreground">
                  {e.text}
                </p>
                <span className="mt-5 inline-flex items-center gap-1 text-sm font-semibold text-primary">
                  {e.cta}
                  <ArrowRight className="h-4 w-4 transition-smooth group-hover:translate-x-1" />
                </span>
              </Link>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
