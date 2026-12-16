import { SUBTESTS, SUBTEST_ORDER } from "@/lib/cpns";
import { namaPaket, paketPenuh } from "@/lib/paket";
import { cn } from "@/lib/utils";
import { Link } from "@tanstack/react-router";
import { ArrowRight, ChevronDown } from "lucide-react";
import { useState } from "react";

const PALET_SUBTES = {
  twk: "bg-[#e1ebdc] text-[#183f36] [--garis:#a6b9a4] hover:border-[#51775e]",
  tiu: "bg-[#f9e1ce] text-[#723b26] [--garis:#d8ab91] hover:border-[#9d5c3f]",
  tkp: "bg-[#dfeaf1] text-[#23495d] [--garis:#a2bac8] hover:border-[#567e92]",
} as const;

export function PilihSubtes() {
  const [bab, setBab] = useState(paketPenuh[0]?.bab);
  if (bab === undefined) return null;

  const labelPaket = namaPaket(bab);

  return (
    <section
      aria-labelledby="home-pilih-subtes-title"
      data-ocid="home.pilih_subtes.section"
      className="@container mt-0 w-full border-t border-[#183f36]/30 pt-[22px] text-[#183f36]"
    >
      <div className="flex flex-wrap items-center justify-between gap-x-3 gap-y-2">
        <h2
          id="home-pilih-subtes-title"
          className="font-display text-[28px] font-semibold leading-tight tracking-tight sm:text-[32px]"
        >
          Latihan per subtes
        </h2>
        <div className="relative shrink-0">
          <select
            aria-label="Pilih paket"
            data-ocid="home.pilih_subtes.select"
            value={bab}
            onChange={(event) => setBab(Number(event.currentTarget.value))}
            className="h-9 cursor-pointer appearance-none rounded-[6px] border border-[#183f36]/40 bg-[#faf7ee] pl-2.5 pr-8 font-mono text-xs font-medium tracking-wide focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#183f36]"
          >
            {paketPenuh.map((paket) => (
              <option key={paket.bab} value={paket.bab}>
                Paket {paket.nomor}
              </option>
            ))}
          </select>
          <ChevronDown
            aria-hidden="true"
            className="pointer-events-none absolute right-2.5 top-1/2 size-3.5 -translate-y-1/2"
          />
        </div>
      </div>

      <div className="mt-4 grid gap-3 @[46rem]:grid-cols-3 @[46rem]:gap-4">
        {SUBTEST_ORDER.map((key, index) => {
          const { code, name, questionCount, passingGrade } = SUBTESTS[key];

          return (
            <Link
              key={key}
              to="/latihan"
              hash={`bab-${bab}-${key}`}
              aria-label={`Latihan ${code}: ${name}, ${labelPaket}. ${questionCount} soal, ambang batas ${passingGrade}.`}
              data-ocid={`home.pilih_subtes.card.${index + 1}`}
              className={cn(
                "group grid min-h-[130px] min-w-0 grid-rows-[1fr_auto] rounded-[10px] border border-[color:var(--garis)] px-3.5 py-2.5 transition-colors focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-current @[46rem]:min-h-[164px] @[46rem]:px-4",
                PALET_SUBTES[key],
              )}
            >
              <div className="grid grid-cols-[minmax(0,1fr)_auto] items-center gap-x-1.5">
                <h3 className="py-1.5">
                  <span className="block font-display text-[35px] font-semibold leading-none tracking-[-0.04em] @[46rem]:text-[40px]">
                    {code}
                  </span>
                  <span className="mt-1.5 block max-w-[14rem] font-body text-[13px] font-bold leading-snug">
                    {name}
                  </span>
                </h3>
                <img
                  src={`${import.meta.env.BASE_URL}assets/images/${key}.svg`}
                  alt=""
                  width={112}
                  height={112}
                  className="h-auto w-[88px] @[46rem]:w-[96px] @[59rem]:w-[108px]"
                />
              </div>
              <div className="mt-1 flex min-h-8 items-center justify-between gap-2 border-t border-[color:var(--garis)] pt-2">
                <p className="flex flex-wrap items-baseline gap-x-1.5 font-mono text-[11px] font-medium leading-tight tracking-[0.015em]">
                  <span className="whitespace-nowrap">
                    {questionCount} soal
                  </span>
                  <span aria-hidden="true">·</span>
                  <span className="whitespace-nowrap">
                    Ambang batas <strong>{passingGrade}</strong>
                  </span>
                </p>
                <ArrowRight
                  aria-hidden="true"
                  className="size-4 shrink-0 motion-safe:transition-transform motion-safe:group-hover:translate-x-0.5"
                />
              </div>
            </Link>
          );
        })}
      </div>
    </section>
  );
}
