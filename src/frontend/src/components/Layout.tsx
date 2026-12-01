import { RequireSignIn } from "@/components/InternetIdentity";
import { Button } from "@/components/ui/button";
import {
  Sheet,
  SheetContent,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from "@/components/ui/sheet";
import { Toaster } from "@/components/ui/sonner";
import { cn } from "@/lib/utils";
import { useInternetIdentity } from "@caffeineai/core-infrastructure";
import { useQueryClient } from "@tanstack/react-query";
import { Link, Outlet } from "@tanstack/react-router";
import { Loader2, LogIn, LogOut, Menu, ShieldCheck } from "lucide-react";
import { type ReactNode, useState } from "react";

const NAV_ITEMS = [
  { to: "/", label: "Beranda", id: "beranda" },
  { to: "/materi", label: "Materi", id: "materi" },
  { to: "/latihan", label: "Latihan", id: "latihan" },
  { to: "/tryout", label: "Tryout", id: "tryout" },
  { to: "/riwayat", label: "Riwayat", id: "riwayat" },
] as const;

/** Tombol Masuk/Keluar dengan Internet Identity. */
export function AuthButton({ className }: { className?: string }) {
  const {
    login,
    clear,
    isAuthenticated,
    isInitializing,
    isLoggingIn,
    isLoginError,
  } = useInternetIdentity();
  const queryClient = useQueryClient();
  const busy = isInitializing || isLoggingIn;

  let label = isAuthenticated ? "Keluar" : "Masuk";
  if (isInitializing) label = "Memuat…";
  else if (isLoggingIn) label = "Menghubungkan…";

  return (
    <div className="flex flex-col items-stretch gap-1">
      <Button
        type="button"
        data-ocid={isAuthenticated ? "auth.logout_button" : "auth.login_button"}
        variant={isAuthenticated ? "outline" : "default"}
        disabled={busy}
        onClick={() => {
          if (isAuthenticated) {
            void queryClient.cancelQueries();
            queryClient.clear();
            clear();
          } else {
            login();
          }
        }}
        className={cn("rounded-md transition-smooth", className)}
      >
        {busy ? (
          <Loader2 className="h-4 w-4 animate-spin" aria-hidden="true" />
        ) : isAuthenticated ? (
          <LogOut className="h-4 w-4" aria-hidden="true" />
        ) : (
          <LogIn className="h-4 w-4" aria-hidden="true" />
        )}
        {label}
      </Button>
      {isLoginError && (
        <p
          role="alert"
          data-ocid="auth.error_state"
          className="text-xs text-destructive"
        >
          Gagal masuk. Silakan coba lagi.
        </p>
      )}
    </div>
  );
}

/** Pembatas halaman pribadi: tampilkan ajakan masuk bila belum login. */
export function SignInRequired({
  children,
  title = "Masuk untuk melanjutkan",
  description = "Riwayat tryout Anda tersimpan secara pribadi dan hanya dapat dilihat setelah masuk dengan Internet Identity.",
}: {
  children: ReactNode;
  title?: string;
  description?: string;
}) {
  return (
    <RequireSignIn
      fallback={
        <section
          aria-label="Masuk"
          data-ocid="auth.panel"
          className="bg-sheet-dots px-4 py-16 md:py-24"
        >
          <div className="mx-auto flex max-w-md animate-fade-up flex-col items-center gap-4 rounded-lg border border-border bg-card p-8 text-center shadow-card">
            <span className="flex h-12 w-12 items-center justify-center rounded-full bg-secondary text-primary">
              <ShieldCheck className="h-6 w-6" aria-hidden="true" />
            </span>
            <h1 className="text-2xl font-bold md:text-3xl">{title}</h1>
            <p className="leading-relaxed text-muted-foreground">
              {description}
            </p>
            <AuthButton className="w-full" />
          </div>
        </section>
      }
    >
      {children}
    </RequireSignIn>
  );
}

function Brand() {
  return (
    <Link
      to="/"
      data-ocid="nav.brand.link"
      className="flex items-center gap-1.5 rounded-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
    >
      <span className="font-display text-2xl font-extrabold tracking-tight text-primary">
        SiapCPNS
      </span>
      <span className="-mt-3 rounded-sm bg-accent px-1 font-mono text-[10px] font-bold text-accent-foreground">
        2026
      </span>
    </Link>
  );
}

const navLinkClass =
  "rounded-md px-3 py-2 text-sm font-medium text-foreground/80 transition-smooth hover:bg-secondary hover:text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring";
const navActiveClass = "bg-secondary text-primary font-semibold";

export function Layout() {
  const [open, setOpen] = useState(false);
  const year = new Date().getFullYear();
  const hostname =
    typeof window !== "undefined" ? window.location.hostname : "";

  return (
    <div className="flex min-h-dvh flex-col bg-background">
      <header className="sticky top-0 z-40 border-b border-border bg-card shadow-subtle">
        <div className="container flex h-16 items-center justify-between gap-4 px-4 md:px-8">
          <Brand />
          <nav
            aria-label="Navigasi utama"
            className="hidden items-center gap-1 md:flex"
          >
            {NAV_ITEMS.map((item) => (
              <Link
                key={item.id}
                to={item.to}
                data-ocid={`nav.${item.id}.link`}
                className={navLinkClass}
                activeProps={{ className: navActiveClass }}
                activeOptions={{ exact: item.to === "/" }}
              >
                {item.label}
              </Link>
            ))}
          </nav>
          <div className="hidden md:block">
            <AuthButton />
          </div>
          <Sheet open={open} onOpenChange={setOpen}>
            <SheetTrigger asChild>
              <Button
                type="button"
                variant="outline"
                size="icon"
                className="h-11 w-11 md:hidden"
                aria-label="Buka menu"
                data-ocid="nav.menu.open_modal_button"
              >
                <Menu className="h-5 w-5" aria-hidden="true" />
              </Button>
            </SheetTrigger>
            <SheetContent
              side="right"
              className="w-72 bg-card"
              data-ocid="nav.menu.sheet"
            >
              <SheetHeader>
                <SheetTitle className="text-left">
                  <Brand />
                </SheetTitle>
              </SheetHeader>
              <nav
                aria-label="Navigasi seluler"
                className="mt-6 flex flex-col gap-1"
              >
                {NAV_ITEMS.map((item) => (
                  <Link
                    key={item.id}
                    to={item.to}
                    data-ocid={`nav.mobile.${item.id}.link`}
                    onClick={() => setOpen(false)}
                    className={cn(navLinkClass, "py-3 text-base")}
                    activeProps={{ className: navActiveClass }}
                    activeOptions={{ exact: item.to === "/" }}
                  >
                    {item.label}
                  </Link>
                ))}
              </nav>
              <div className="mt-6 border-t border-border pt-6">
                <AuthButton className="h-11 w-full" />
              </div>
            </SheetContent>
          </Sheet>
        </div>
      </header>

      <main className="flex-1 bg-background">
        <Outlet />
      </main>

      <footer className="border-t border-border bg-muted/40">
        <div className="container flex flex-col gap-2 px-4 py-6 text-sm text-muted-foreground md:flex-row md:items-center md:justify-between md:px-8">
          <p>© {year} SiapCPNS · Persiapan SKD CPNS 2026 (TWK, TIU, TKP)</p>
          <p>
            © {year}. Built with love using{" "}
            <a
              href={`https://caffeine.ai?utm_source=caffeine-footer&utm_medium=referral&utm_content=${encodeURIComponent(hostname)}`}
              target="_blank"
              rel="noopener noreferrer"
              data-ocid="footer.caffeine.link"
              className="font-medium text-foreground underline-offset-4 transition-smooth hover:text-primary hover:underline"
            >
              caffeine.ai
            </a>
          </p>
        </div>
      </footer>
      <Toaster position="top-center" />
    </div>
  );
}

export default Layout;
