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
      className={cn(
        "group relative flex h-full min-w-0 items-start gap-4 overflow-hidden rounded-lg border border-border border-l-4 bg-card p-4 transition-smooth hover:-translate-y-0.5 hover:shadow-md focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2",
        tone.border,
      )}
    >
      <div
        className={cn(
          "flex h-16 w-16 shrink-0 flex-col items-center justify-center rounded-md",
          tone.soft,
        )}
      >
        <span className="text-[0.6rem] font-semibold uppercase tracking-wider text-muted-foreground">
          Lembar
        </span>
        <span className={cn("lembar-num mt-1 text-2xl", tone.text)}>
          {lembarDigits(lembar.number)}
        </span>
      </div>
      <div className="min-w-0 flex-1">
        <p
          className={cn(
            "font-mono text-[0.7rem] font-semibold uppercase tracking-wider",
            tone.text,
          )}
        >
          <span className="lembar-num">{label}</span>
          <span className="text-muted-foreground">
            {" "}
            · {SECTION_LABEL[lembar.section]}
          </span>
        </p>
        <h4 className="mt-1 line-clamp-2 break-words font-display text-base font-semibold leading-snug text-foreground">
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
        className="h-4 w-4 shrink-0 text-muted-foreground transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-foreground"
      />
    </Link>
  );
}
