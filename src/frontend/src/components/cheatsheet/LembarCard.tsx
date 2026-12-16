import {
  type LembarSummary,
  SECTION_CLASSES,
  SECTION_LABEL,
  formatLembar,
  lembarDigits,
} from "@/lib/cheatsheet";
import { cn } from "@/lib/utils";
import { Link } from "@tanstack/react-router";
import { ArrowUpRight } from "lucide-react";

interface LembarCardProps {
  lembar: LembarSummary;
  index: number;
}

export function LembarCard({ lembar, index }: LembarCardProps) {
  const tone = SECTION_CLASSES[lembar.section];
  const label = formatLembar(lembar.number);
  return (
    <Link
      to="/materi/lembar/$nomor"
      params={{ nomor: lembarDigits(lembar.number) }}
      data-ocid={`materi.lembar.item.${index}`}
      aria-label={`${label}: ${lembar.title}`}
      className="group flex h-full min-w-0 items-start gap-2.5 rounded-[10px] border border-border bg-card p-3 transition-colors hover:border-primary/40 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 sm:gap-3 sm:p-4"
    >
      <div
        className={cn(
          "flex h-12 w-12 shrink-0 flex-col items-center justify-center gap-0.5 rounded-[6px] sm:h-14 sm:w-14",
          tone.soft,
          tone.text,
        )}
      >
        <span className="font-mono text-[0.625rem] font-semibold">Lembar</span>
        <span className="lembar-num text-xl">
          {lembarDigits(lembar.number)}
        </span>
      </div>
      <div className="min-w-0 flex-1">
        <p
          className={cn(
            "font-mono text-xs font-semibold leading-snug",
            tone.text,
          )}
        >
          <span className="tabular-nums">{label}</span>
          <span className="text-muted-foreground">
            {" "}
            · {SECTION_LABEL[lembar.section]}
          </span>
        </p>
        <h4 className="mt-1 line-clamp-2 break-words font-display text-base font-bold leading-snug text-foreground">
          {lembar.title}
        </h4>
        {lembar.bab ? (
          <p className="mt-1 line-clamp-1 break-words text-xs text-muted-foreground">
            {lembar.bab}
          </p>
        ) : null}
      </div>
      <ArrowUpRight
        aria-hidden="true"
        className="h-4 w-4 shrink-0 text-primary motion-safe:transition-transform motion-safe:group-hover:-translate-y-0.5 motion-safe:group-hover:translate-x-0.5"
      />
    </Link>
  );
}
