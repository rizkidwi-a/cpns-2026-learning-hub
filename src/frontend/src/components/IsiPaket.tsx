import { Button } from "@/components/ui/button";
import { type Paket, muatPaket, namaPaket } from "@/lib/paket";
import { useQuery } from "@tanstack/react-query";
import type { ReactNode } from "react";

export function IsiPaket({
  bab,
  children,
}: { bab: number; children: (paket: Paket) => ReactNode }) {
  const query = useQuery({
    queryKey: ["isi-paket", bab],
    queryFn: () => muatPaket(bab),
    staleTime: Number.POSITIVE_INFINITY,
    retry: false,
  });
  if (query.isPending)
    return <output className="block p-4">Memuat {namaPaket(bab)}…</output>;
  if (query.isError)
    return (
      <div role="alert" className="space-y-2 p-4">
        <p>{namaPaket(bab)} belum bisa dimuat. Periksa koneksi Anda.</p>
        <Button onClick={() => void query.refetch()}>Coba lagi</Button>
      </div>
    );
  return children(query.data);
}
