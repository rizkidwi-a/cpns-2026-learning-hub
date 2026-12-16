import { Pause, Play, RotateCcw, Timer } from "lucide-react";
import { useEffect, useState, useSyncExternalStore } from "react";

const DURASI = 25 * 60 * 1000;
const KUNCI = "siapcpns:jam-fokus";
type Sesi = { deadline: number | null; sisa: number };
const AWAL: Sesi = { deadline: null, sisa: DURASI };

// Sidebar dan menu seluler berbagi sesi, termasuk bila penyimpanan diblokir.
let sesi: Sesi | undefined;
const pelanggan = new Set<() => void>();

function bacaSesi(): Sesi {
  if (sesi) return sesi;
  try {
    const { deadline, sisa } = JSON.parse(
      window.sessionStorage.getItem(KUNCI) ?? "{}",
    ) as Partial<Sesi>;
    if (
      (deadline === null ||
        (typeof deadline === "number" && Number.isFinite(deadline))) &&
      typeof sisa === "number" &&
      Number.isFinite(sisa) &&
      sisa >= 0 &&
      sisa <= DURASI
    ) {
      sesi = { deadline, sisa };
      return sesi;
    }
  } catch {
    // Lanjutkan dengan sesi dalam memori.
  }
  sesi = AWAL;
  return sesi;
}

function simpanSesi(berikutnya: Sesi) {
  sesi = berikutnya;
  try {
    window.sessionStorage.setItem(KUNCI, JSON.stringify(berikutnya));
  } catch {
    // Hitung mundur tetap berjalan tanpa penyimpanan.
  }
  for (const beriTahu of pelanggan) beriTahu();
}

function langgan(beriTahu: () => void) {
  pelanggan.add(beriTahu);
  return () => {
    pelanggan.delete(beriTahu);
  };
}

function hitungSisa({ deadline, sisa }: Sesi, waktu: number) {
  return deadline === null
    ? sisa
    : Math.max(0, Math.min(sisa, deadline - waktu));
}

const fokusTombol =
  "focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#f6cd93]";

export function JamFokus() {
  const aktif = useSyncExternalStore(langgan, bacaSesi, () => AWAL);
  const [waktu, setWaktu] = useState(Date.now);
  const { deadline } = aktif;

  useEffect(() => {
    if (deadline === null) return;
    const perbarui = () => {
      const sekarang = Date.now();
      if (sekarang < deadline) setWaktu(sekarang);
      else if (bacaSesi().deadline === deadline) {
        simpanSesi({ deadline: null, sisa: 0 });
      }
    };
    perbarui();
    const interval = window.setInterval(perbarui, 250);
    return () => window.clearInterval(interval);
  }, [deadline]);

  function alihkanTimer() {
    const sekarang = Date.now();
    const terakhir = bacaSesi();
    const tersisa = hitungSisa(terakhir, sekarang);
    if (terakhir.deadline !== null && tersisa > 0) {
      simpanSesi({ deadline: null, sisa: tersisa });
    } else {
      const durasi = tersisa || DURASI;
      setWaktu(sekarang);
      simpanSesi({ deadline: sekarang + durasi, sisa: durasi });
    }
  }

  const sisa = hitungSisa(aktif, waktu);
  const berjalan = deadline !== null && sisa > 0;
  const detik = Math.ceil(sisa / 1000);
  const menitTeks = String(Math.floor(detik / 60)).padStart(2, "0");
  const detikTeks = String(detik % 60).padStart(2, "0");

  return (
    <section
      aria-label="Waktu fokus"
      className="w-full rounded-[10px] border border-white/20 bg-[#faf7ee]/[0.06] p-3.5 text-[#faf7ee]"
      data-ocid="jam_fokus.panel"
    >
      <div className="flex items-center gap-1.5 text-[#f6cd93]">
        <Timer aria-hidden="true" className="size-3.5 shrink-0" />
        <span className="font-mono text-[10px] font-semibold tracking-[0.14em]">
          WAKTU FOKUS
        </span>
        <output className="ml-auto text-[10px] font-semibold">
          {sisa === 0 ? "Selesai" : ""}
        </output>
      </div>
      <p
        role="timer"
        className="my-2.5 text-center font-mono text-[42px] font-semibold leading-none tracking-[-0.05em] tabular-nums"
        data-ocid="jam_fokus.timer"
      >
        {menitTeks}:{detikTeks}
      </p>
      <div
        aria-hidden="true"
        className="h-1 overflow-hidden rounded-full bg-white/[0.15]"
      >
        <div
          className="h-full rounded-full bg-[#ef9166] motion-safe:transition-[width]"
          style={{ width: `${(sisa / DURASI) * 100}%` }}
        />
      </div>
      <div className="mt-3 flex gap-2">
        <button
          type="button"
          onClick={alihkanTimer}
          className={`flex h-9 flex-1 items-center justify-center gap-1.5 rounded-md bg-[#f6cd93] px-2 text-xs font-bold text-[#123d34] hover:bg-[#ffe1b6] ${fokusTombol}`}
          data-ocid="jam_fokus.toggle_button"
        >
          {berjalan ? (
            <Pause aria-hidden="true" className="size-3.5" />
          ) : (
            <Play aria-hidden="true" className="size-3.5" />
          )}
          {berjalan ? "Jeda" : "Mulai"}
        </button>
        <button
          type="button"
          aria-label="Atur ulang waktu fokus"
          onClick={() => simpanSesi(AWAL)}
          className={`grid size-9 shrink-0 place-items-center rounded-md border border-white/20 hover:bg-white/10 ${fokusTombol}`}
          data-ocid="jam_fokus.reset_button"
        >
          <RotateCcw aria-hidden="true" className="size-4" />
        </button>
      </div>
    </section>
  );
}
