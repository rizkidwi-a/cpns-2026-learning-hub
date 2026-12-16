import { type OptionKey, Subtest } from "@/backend";
import { optionLetter, subtestInfo } from "@/lib/cpns";
import { cn } from "@/lib/utils";
import { Brain, Check, Lightbulb, Shield, Users, X } from "lucide-react";

const subtestTiles = {
  [Subtest.twk]: { Icon: Shield, color: "bg-chart-1/10 text-chart-1" },
  [Subtest.tiu]: { Icon: Brain, color: "bg-chart-2/10 text-chart-2" },
  [Subtest.tkp]: { Icon: Users, color: "bg-chart-3/10 text-chart-3" },
};

export function SubtestTile({ subtest }: { subtest: Subtest }) {
  const { Icon, color } = subtestTiles[subtest];
  return (
    <span
      className={cn(
        "inline-flex size-11 shrink-0 items-center justify-center rounded-[8px]",
        color,
      )}
      aria-hidden="true"
    >
      <Icon className="size-5" />
    </span>
  );
}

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
        "min-w-0 rounded-[12px] border border-border bg-card p-4 text-card-foreground sm:p-6 md:p-7",
        className,
      )}
    >
      <header className="mb-5 flex flex-wrap items-center justify-between gap-2 border-b border-border pb-4">
        <span className="font-mono text-xs font-semibold tracking-wider tabular-nums text-muted-foreground">
          Soal No. {number}
          {total ? ` dari ${total}` : ""}
        </span>
        <div className="flex items-center gap-2">
          {reveal && points !== undefined && (
            <span className="rounded-[6px] bg-muted px-2.5 py-1 font-mono text-xs font-semibold tabular-nums text-foreground">
              +{points.toString()} poin
            </span>
          )}
          <span
            className={cn(
              "rounded-[6px] border px-2.5 py-1 font-mono text-xs font-bold tracking-wider",
              info.badgeClass,
            )}
          >
            {info.code}
          </span>
        </div>
      </header>

      <p className="whitespace-pre-line break-words text-base leading-relaxed text-foreground sm:text-[17px]">
        {text}
      </p>

      <fieldset
        className="mt-6 min-w-0 space-y-2.5"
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
                "flex min-h-12 w-full items-start gap-2.5 rounded-[7px] border p-3 text-left transition-colors sm:gap-3 sm:px-4",
                "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2",
                interactive && "hover:border-primary/50 hover:bg-primary/5",
                !interactive && "cursor-default",
                isSelected &&
                  (!reveal || isTkp) &&
                  "border-primary bg-primary/10",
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
                  "flex size-8 shrink-0 items-center justify-center rounded-[6px] border font-mono text-sm font-bold",
                  isCorrect
                    ? "border-success bg-success text-success-foreground"
                    : isWrong
                      ? "border-destructive bg-destructive text-destructive-foreground"
                      : isSelected
                        ? "border-primary bg-primary text-primary-foreground"
                        : "border-border bg-muted text-muted-foreground",
                )}
              >
                {optionLetter(option.key)}
              </span>
              <span className="min-w-0 flex-1 break-words pt-0.5 text-sm leading-relaxed sm:text-base">
                {option.text}
              </span>
              {reveal && isTkp && option.weight !== undefined && (
                <span
                  className={cn(
                    "mt-1 shrink-0 rounded-[6px] px-2 py-0.5 font-mono text-xs font-semibold tabular-nums",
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
          className="mt-6 animate-pop-in rounded-[10px] border border-border border-l-2 border-l-accent bg-accent/5 p-4 sm:p-5"
        >
          <div className="mb-2 flex items-center gap-2 font-display text-lg font-bold text-primary">
            <Lightbulb className="size-4" aria-hidden="true" />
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
