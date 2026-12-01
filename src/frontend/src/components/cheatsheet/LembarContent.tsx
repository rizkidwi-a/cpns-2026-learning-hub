import {
  type Lembar,
  type NoteBlock,
  type NoteTable,
  lembarDigits,
} from "@/lib/cheatsheet";
import { Sparkles } from "lucide-react";

const multiline = "whitespace-pre-line break-words";

function TableBlock({ table, id }: { table: NoteTable; id: string }) {
  return (
    <div className="lembar-table-wrap" data-ocid={`${id}.table`}>
      <table className="lembar-table">
        <thead>
          <tr>
            {table.headers.map((h) => (
              <th key={h} scope="col" className="whitespace-pre-line">
                {h}
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {table.rows.map((row) => (
            <tr key={row.join("\u241f")}>
              {row.map((cell, ci) => (
                <td
                  key={`${table.headers[ci] ?? "c"}:${cell}`}
                  className={multiline}
                >
                  {cell}
                </td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

function Block({ block, id }: { block: NoteBlock; id: string }) {
  if (block.__kind__ === "paragraph") {
    return (
      <p className={`leading-relaxed text-foreground/90 ${multiline}`}>
        {block.paragraph}
      </p>
    );
  }
  if (block.__kind__ === "bullets") {
    return (
      <ul className="list-disc space-y-1.5 pl-5 leading-relaxed text-foreground/90 marker:text-primary">
        {block.bullets.map((b) => (
          <li key={b} className={multiline}>
            {b}
          </li>
        ))}
      </ul>
    );
  }
  return <TableBlock table={block.table} id={id} />;
}

function blockKey(block: NoteBlock): string {
  if (block.__kind__ === "paragraph") return `p:${block.paragraph}`;
  if (block.__kind__ === "bullets") return `b:${block.bullets.join("|")}`;
  return `t:${block.table.headers.join("|")}:${block.table.rows.length}`;
}

export function LembarContent({ lembar }: { lembar: Lembar }) {
  return (
    <div className="space-y-8">
      <article className="cornell-sheet" data-ocid="lembar.section">
        <aside className="cornell-cue" aria-label="Kata kunci dan pertanyaan">
          <p className="mb-4 text-xs font-semibold uppercase tracking-wider text-primary">
            Kata Kunci / Pertanyaan
          </p>
          <dl className="divide-y divide-border">
            {lembar.cues.map((cue, i) => (
              <div
                key={`${cue.question}:${cue.answer}`}
                className="py-3 first:pt-0 last:pb-0"
                data-ocid={`lembar.cue.item.${i + 1}`}
              >
                <dt className={`cornell-cue-q ${multiline}`}>{cue.question}</dt>
                <dd className={`cornell-cue-a ${multiline}`}>{cue.answer}</dd>
              </div>
            ))}
          </dl>
        </aside>

        <div className="cornell-notes">
          <p className="mb-5 text-xs font-semibold uppercase tracking-wider text-muted-foreground">
            Catatan
          </p>
          <div className="space-y-8">
            {lembar.notes.map((section, si) => (
              <section
                key={section.heading}
                className="min-w-0"
                data-ocid={`lembar.note.item.${si + 1}`}
              >
                <h2 className="mb-3 flex items-start gap-3 font-display text-lg font-semibold leading-snug text-foreground md:text-xl">
                  <span className="note-index mt-0.5">{si + 1}</span>
                  <span className="min-w-0 break-words">{section.heading}</span>
                </h2>
                <div className="space-y-3 md:pl-10">
                  {section.blocks.map((block) => (
                    <Block
                      key={blockKey(block)}
                      block={block}
                      id={`lembar.note.${si + 1}`}
                    />
                  ))}
                </div>
              </section>
            ))}
          </div>
        </div>
      </article>

      <section
        className="inti-callout"
        aria-labelledby="inti-lembar-title"
        data-ocid="lembar.summary.panel"
      >
        <h2
          id="inti-lembar-title"
          className="mb-3 flex items-center gap-2 font-display text-xl font-bold text-foreground md:text-2xl"
        >
          <Sparkles className="h-5 w-5 shrink-0 text-accent" aria-hidden />
          Inti Lembar {lembarDigits(lembar.number)}
        </h2>
        <p className={`leading-[1.7rem] text-foreground ${multiline}`}>
          {lembar.summary}
        </p>
      </section>
    </div>
  );
}
