import type { OptionKey, Subtest } from "@/backend";
import { optionLetter, subtestInfo } from "@/lib/cpns";
import { cn } from "@/lib/utils";
import { Check, Lightbulb, X } from "lucide-react";

export interface QuestionCardOption {
  key: OptionKey;
  text: string;
  weight?: bigint;
}

export interface QuestionCardProps {
  number: number;
  total?: number;
  subtest: Subtest;
  text: string;
  options: QuestionCardOption[];
  selected?: OptionKey | null;
  onSelect?: (key: OptionKey) => void;
  /** Mode pembahasan: tandai benar/salah, tampilkan bobot TKP dan pembahasan. */
  reveal?: boolean;
  correctOption?: OptionKey;
  explanation?: string;
  points?: bigint;
  ocid?: string;
  className?: string;
}

export function QuestionCard({
  number,
  total,
  subtest,
  text,
  options,
  selected = null,
  onSelect,
  reveal = false,
  correctOption,
  explanation,
  points,
  ocid = "question",
  className,
}: QuestionCardProps) {
  const info = subtestInfo(subtest);
  const isTkp = info.code === "TKP";
  const interactive = !!onSelect && !reveal;
  const maxWeight = options.reduce(
    (max, o) => (o.weight !== undefined && o.weight > max ? o.weight : max),
    0n,
  );

  return (
    <article
      data-ocid={`${ocid}.card`}
      className={cn(
        "rounded-lg border border-border bg-card p-5 text-card-foreground shadow-card md:p-6",
        className,
      )}
    >
      <header className="mb-4 flex flex-wrap items-center justify-between gap-2">
        <span className="font-mono text-sm font-semibold tabular text-muted-foreground">
          Soal No. {number}
          {total ? ` dari ${total}` : ""}
        </span>
        <div className="flex items-center gap-2">
          {reveal && points !== undefined && (
            <span className="rounded-full bg-muted px-2.5 py-0.5 font-mono text-xs font-semibold tabular text-foreground">
              +{points.toString()} poin
            </span>
          )}
          <span
            className={cn(
              "rounded-full border px-2.5 py-0.5 text-xs font-semibold tracking-wider",
              info.badgeClass,
            )}
          >
            {info.code}
          </span>
        </div>
      </header>

      <p className="whitespace-pre-line break-words text-lg leading-relaxed text-foreground">
        {text}
      </p>

      <fieldset
        className="mt-5 space-y-2.5"
        aria-label={`Pilihan jawaban soal ${number}`}
      >
        {options.map((option, index) => {
          const isSelected = selected === option.key;
          const isCorrect = reveal && !isTkp && correctOption === option.key;
          const isWrong =
            reveal && !isTkp && isSelected && correctOption !== option.key;
          const isBestTkp =
            reveal &&
            isTkp &&
            option.weight !== undefined &&
            option.weight === maxWeight;
          return (
            <button
              key={option.key}
              type="button"
              data-ocid={`${ocid}.option.${index + 1}`}
              aria-pressed={isSelected}
              disabled={!interactive}
              onClick={() => onSelect?.(option.key)}
              className={cn(
                "flex w-full items-start gap-3 rounded-md border bg-card p-3 text-left transition-smooth",
                "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2",
                interactive && "hover:border-primary/60 hover:bg-secondary/50",
                !interactive && "cursor-default",
                isSelected && !reveal && "border-primary bg-secondary",
                isSelected && reveal && isTkp && "border-primary bg-secondary",
                isCorrect && "border-success bg-success/10",
                isWrong && "border-destructive bg-destructive/10",
                isBestTkp && !isSelected && "border-success/60",
                !isSelected &&
                  !isCorrect &&
                  !isWrong &&
                  !isBestTkp &&
                  "border-border",
              )}
            >
              <span
                className={cn(
                  "flex h-8 w-8 shrink-0 items-center justify-center rounded-sm border font-mono text-sm font-bold",
                  isSelected
                    ? "border-primary bg-primary text-primary-foreground"
                    : "border-input bg-background text-foreground",
                  isCorrect &&
                    "border-success bg-success text-success-foreground",
                  isWrong &&
                    "border-destructive bg-destructive text-destructive-foreground",
                )}
              >
                {optionLetter(option.key)}
              </span>
              <span className="min-w-0 flex-1 break-words pt-1 leading-relaxed">
                {option.text}
              </span>
              {reveal && isTkp && option.weight !== undefined && (
                <span
                  className={cn(
                    "shrink-0 rounded-full px-2 py-0.5 font-mono text-xs font-semibold tabular",
                    isBestTkp
                      ? "bg-success/15 text-success"
                      : "bg-muted text-muted-foreground",
                  )}
                >
                  {option.weight.toString()} poin
                </span>
              )}
              {isCorrect && (
                <Check
                  className="mt-1 h-5 w-5 shrink-0 text-success"
                  aria-label="Jawaban benar"
                />
              )}
              {isWrong && (
                <X
                  className="mt-1 h-5 w-5 shrink-0 text-destructive"
                  aria-label="Jawaban salah"
                />
              )}
            </button>
          );
        })}
      </fieldset>

      {reveal && (
        <div
          data-ocid={`${ocid}.explanation.panel`}
          className="mt-5 animate-pop-in rounded-md border border-border bg-muted/50 p-4"
        >
          <div className="mb-1.5 flex items-center gap-2 text-xs font-semibold uppercase tracking-widest text-muted-foreground">
            <Lightbulb className="h-4 w-4 text-accent" aria-hidden="true" />
            Pembahasan
          </div>
          {!isTkp && !selected && (
            <p className="mb-2 text-sm font-medium text-destructive">
              Soal ini tidak dijawab.
            </p>
          )}
          <p className="whitespace-pre-line break-words text-sm leading-relaxed text-foreground">
            {explanation?.trim()
              ? explanation
              : "Pembahasan belum tersedia untuk soal ini."}
          </p>
        </div>
      )}
    </article>
  );
}
