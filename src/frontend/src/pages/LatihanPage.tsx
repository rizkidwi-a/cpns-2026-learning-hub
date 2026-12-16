import type { OptionKey } from "@/backend";
import { IsiPaket } from "@/components/IsiPaket";
import { PaketLatihan } from "@/components/PaketLatihan";
import { Button } from "@/components/ui/button";
import { namaPaket, paketList } from "@/lib/paket";
import { useEffect, useState } from "react";

function pilihanHash() {
  const hash = window.location.hash.slice(1);
  return paketList.some((p) => hash === `bab-${p.bab}`) ? hash : "bab-59";
}

export default function LatihanPage() {
  const [answers, setAnswers] = useState<Record<string, OptionKey>>({});
  const [sumber, pilih] = useState(pilihanHash);
  useEffect(() => {
    const sync = () => pilih(pilihanHash());
    window.addEventListener("hashchange", sync);
    return () => window.removeEventListener("hashchange", sync);
  }, []);
  function setSumber(key: string) {
    window.location.hash = key;
    pilih(key);
  }
  return (
    <section
      data-ocid="latihan.page"
      className="container max-w-4xl px-4 py-10 md:px-8 md:py-14"
    >
      <header className="mb-8">
        <p className="mb-2 text-xs font-semibold uppercase tracking-widest text-muted-foreground">
          Latihan tanpa batas waktu
        </p>
        <h1 className="font-display text-3xl font-bold md:text-4xl">
          Latihan Soal SKD
        </h1>
        <p className="mt-2 max-w-2xl text-muted-foreground">
          Pilih subtes, jawab soal satu per satu, dan langsung lihat kunci
          jawaban beserta pembahasannya.
        </p>
      </header>

      <fieldset
        aria-label="Sumber latihan"
        className="mb-6 inline-flex flex-wrap gap-1 rounded-lg border bg-muted p-1"
      >
        {paketList.map((paket) => {
          const key = `bab-${paket.bab}`;
          return (
            <Button
              key={key}
              variant={sumber === key ? "default" : "ghost"}
              aria-pressed={sumber === key}
              onClick={() => setSumber(key)}
            >
              {namaPaket(paket.bab)}
            </Button>
          );
        })}
      </fieldset>
      <IsiPaket key={sumber} bab={Number(sumber.slice(4))}>
        {(paket) => (
          <PaketLatihan
            paket={paket}
            answers={answers}
            setAnswers={setAnswers}
          />
        )}
      </IsiPaket>
    </section>
  );
}
