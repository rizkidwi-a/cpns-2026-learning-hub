import { Button } from "@/components/ui/button";
import { type Paket, muatPaket, namaPaket } from "@/lib/paket";
import { useQuery } from "@tanstack/react-query";
import { AlertCircle, Loader2 } from "lucide-react";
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
  if (query.isPending || query.isError)
    return (
      <div className="mx-auto w-full max-w-[1160px] [main>&]:px-4 [main>&]:py-8 md:[main>&]:px-8">
        {query.isPending ? (
          <output className="flex items-center gap-3 rounded-[10px] border border-border bg-card p-4 text-sm text-muted-foreground">
            <Loader2
              className="size-4 shrink-0 animate-spin text-primary"
              aria-hidden="true"
            />
            Memuat {namaPaket(bab)}…
          </output>
        ) : (
          <div
            role="alert"
            className="rounded-[10px] border border-border bg-card p-4 text-sm"
          >
            <p className="flex items-center gap-3">
              <AlertCircle
                className="size-4 shrink-0 text-destructive"
                aria-hidden="true"
              />
              {namaPaket(bab)} belum bisa dimuat. Periksa koneksi Anda.
            </p>
            <Button
              type="button"
              variant="outline"
              className="mt-3 rounded-[7px]"
              onClick={() => void query.refetch()}
            >
              Coba lagi
            </Button>
          </div>
        )}
      </div>
    );
  return children(query.data);
}
