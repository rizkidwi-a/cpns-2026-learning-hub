import { type OptionKey, Subtest } from "@/backend";
import { QuestionCard } from "@/components/QuestionCard";
import { Button } from "@/components/ui/button";
import { OPTION_KEYS, SUBTESTS, SUBTEST_ORDER } from "@/lib/cpns";
import { type Paket, namaPaket, paketPenuh } from "@/lib/paket";
import { Link } from "@tanstack/react-router";
import { type Dispatch, type SetStateAction, useState } from "react";

export function PaketLatihan({
  paket,
  answers,
  setAnswers,
}: {
  paket: Paket;
  answers: Record<string, OptionKey>;
  setAnswers: Dispatch<SetStateAction<Record<string, OptionKey>>>;
}) {
  const [sub, setSub] = useState<Subtest | null>(null);
  const [index, setIndex] = useState(0);
  const [numbers, setNumbers] = useState(false);
  if (!sub)
    return (
      <section aria-label={namaPaket(paket.bab)}>
        <h2 className="font-display text-2xl font-bold">Mau latihan apa?</h2>
        <p className="mt-1 text-sm text-muted-foreground">
          Pilih satu subtes dari {namaPaket(paket.bab)}. Jawaban tetap tersimpan
          selama halaman ini terbuka.
        </p>
        <div className="my-5 grid gap-3 sm:grid-cols-3">
          {SUBTEST_ORDER.map((key) => {
            const items = paket.latihan.filter((q) => q.subtest === key);
            const start = items.findIndex((q) => answers[q.id] === undefined);
            const done = items.filter(
              (q) => answers[q.id] !== undefined,
            ).length;
            const info = SUBTESTS[key];
            return (
              <button
                type="button"
                key={key}
                disabled={!items.length}
                className={`rounded-lg border border-t-4 bg-card p-5 text-left hover:bg-secondary/50 focus-visible:ring-2 focus-visible:ring-ring ${info.ruleClass}`}
                onClick={() => {
                  setIndex(Math.max(0, start));
                  setNumbers(false);
                  setSub(key);
                }}
              >
                <span className="block text-xl font-bold">{info.code}</span>
                <span className="mt-1 block text-sm text-muted-foreground">
                  {info.name}
                </span>
                <span className="my-4 block text-sm">
                  {done
                    ? `${done} dari ${items.length} dijawab`
                    : `${items.length} soal`}
                </span>
                <span className="text-sm font-semibold text-primary">
                  {done === items.length
                    ? "Tinjau jawaban"
                    : done
                      ? "Lanjutkan latihan"
                      : "Mulai latihan"}{" "}
                  →
                </span>
              </button>
            );
          })}
        </div>
        {paketPenuh.some((p) => p.bab === paket.bab) && (
          <div className="mt-6 rounded-lg border bg-muted/40 p-5">
            <h3 className="font-semibold">Siap simulasi penuh?</h3>
            <p className="mb-3 text-sm text-muted-foreground">
              Semua subtes dalam satu sesi. Pembahasan dibuka setelah selesai.
            </p>
            <Button asChild>
              <Link to="/tryout/$slug" params={{ slug: `bab-${paket.bab}` }}>
                Mulai Tryout {namaPaket(paket.bab)}
              </Link>
            </Button>
          </div>
        )}
        {paket.bab !== 59 && (
          <p className="mt-2 text-sm text-muted-foreground">
            {paket.pengantar}
          </p>
        )}
      </section>
    );
  const items = paket.latihan.filter((q) => q.subtest === sub);
  const item = items[index];
  if (!item) return null;
  const selected = answers[item.id];
  const done = items.filter((q) => answers[q.id] !== undefined).length;
  return (
    <section>
      <Button variant="ghost" onClick={() => setSub(null)}>
        ← Pilih subtes
      </Button>
      <div className="mt-4 flex flex-wrap items-center justify-between gap-3">
        <div>
          <h2 className="font-display text-xl font-bold">
            {namaPaket(paket.bab)} · {SUBTESTS[sub].code}
          </h2>
          <p className="text-sm text-muted-foreground">
            {done} dari {items.length} dijawab dalam sesi ini
          </p>
        </div>
        <Button
          variant="outline"
          aria-expanded={numbers}
          onClick={() => setNumbers(!numbers)}
        >
          Daftar nomor
        </Button>
      </div>
      {numbers && (
        <fieldset
          className="mt-3 flex flex-wrap gap-1.5"
          aria-label="Nomor soal"
        >
          {items.map((q, i) => (
            <Button
              key={q.id}
              variant={i === index ? "default" : "outline"}
              aria-current={i === index ? "step" : undefined}
              aria-label={`Soal ${i + 1}, ${answers[q.id] === undefined ? "belum dijawab" : "sudah dijawab"}`}
              onClick={() => {
                setIndex(i);
                setNumbers(false);
              }}
            >
              {i + 1}
              {answers[q.id] !== undefined ? " ✓" : ""}
            </Button>
          ))}
        </fieldset>
      )}
      <section className="my-6" key={item.id}>
        <h2 className="font-bold">{item.materi}</h2>
        <p className="mb-3">{item.ringkas}</p>
        <QuestionCard
          number={index + 1}
          total={items.length}
          subtest={Subtest[item.subtest]}
          text={item.soal}
          options={item.opsi.map((text, j) => ({
            key: OPTION_KEYS[j],
            text,
            weight: BigInt(item.bobot[j]),
          }))}
          selected={selected}
          reveal={selected !== undefined}
          correctOption={OPTION_KEYS[item.bobot.indexOf(5)]}
          points={
            selected === undefined
              ? undefined
              : BigInt(item.bobot[OPTION_KEYS.indexOf(selected)])
          }
          explanation={
            item.subtest === Subtest.tkp && item.alasan_opsi
              ? [
                  item.alasan,
                  ...item.alasan_opsi.map(
                    (alasan, j) =>
                      `${OPTION_KEYS[j].toUpperCase()} · ${item.bobot[j]} poin: ${alasan}`,
                  ),
                ].join("\n\n")
              : item.alasan
          }
          onSelect={(key) =>
            setAnswers((prev) => ({ ...prev, [item.id]: key }))
          }
          ocid={`paket.${item.id}`}
        />
      </section>
      <div className="mb-3 flex gap-2">
        <Button
          variant="outline"
          disabled={index === 0}
          onClick={() => setIndex(index - 1)}
        >
          Sebelumnya
        </Button>
        <Button
          variant="outline"
          onClick={() =>
            index === items.length - 1 ? setSub(null) : setIndex(index + 1)
          }
        >
          {index === items.length - 1
            ? "Kembali ke pilihan subtes"
            : "Berikutnya"}
        </Button>
      </div>
      <Button
        variant="outline"
        onClick={() => {
          if (!window.confirm("Hapus jawaban subtes ini dan mulai ulang?"))
            return;
          setAnswers((prev) =>
            Object.fromEntries(
              Object.entries(prev).filter(
                ([id]) => !items.some((q) => q.id === id),
              ),
            ),
          );
          setIndex(0);
        }}
      >
        Ulangi {SUBTESTS[sub].code}
      </Button>
    </section>
  );
}
