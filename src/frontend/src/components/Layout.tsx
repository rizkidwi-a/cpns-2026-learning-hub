import { RequireSignIn } from "@/components/InternetIdentity";
import { JamFokus } from "@/components/JamFokus";
import { Button } from "@/components/ui/button";
import {
  Sheet,
  SheetClose,
  SheetContent,
  SheetDescription,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from "@/components/ui/sheet";
import { Toaster } from "@/components/ui/sonner";
import { useInternetIdentity } from "@caffeineai/core-infrastructure";
import { useQueryClient } from "@tanstack/react-query";
import { Link, Outlet } from "@tanstack/react-router";
import {
  BookOpen,
  ChevronRight,
  ClipboardList,
  History,
  House,
  ListChecks,
  Loader2,
  LogIn,
  LogOut,
  Menu,
  ShieldCheck,
  X,
} from "lucide-react";
import {
  type ReactNode,
  createContext,
  useContext,
  useEffect,
  useRef,
  useState,
  useSyncExternalStore,
} from "react";
import { toast } from "sonner";

const NAV_ITEMS = [
  { to: "/", label: "Beranda", id: "beranda", icon: House },
  { to: "/materi", label: "Materi", id: "materi", icon: BookOpen },
  { to: "/latihan", label: "Latihan", id: "latihan", icon: ListChecks },
  { to: "/tryout", label: "Tryout", id: "tryout", icon: ClipboardList },
  { to: "/riwayat", label: "Riwayat", id: "riwayat", icon: History },
] as const;

const desktopQuery = "(min-width: 1100px)";

function subscribeToDesktop(onChange: () => void) {
  const media = window.matchMedia(desktopQuery);
  media.addEventListener("change", onChange);
  return () => media.removeEventListener("change", onChange);
}

function getDesktopSnapshot() {
  return window.matchMedia(desktopQuery).matches;
}

function getServerSnapshot() {
  return false;
}

const LoginRequestContext = createContext<(() => Promise<void>) | null>(null);

function showLoginError() {
  toast.error(() => <span data-ocid="auth.error_state">Gagal masuk</span>, {
    id: "auth-login-error",
    description:
      "Layanan masuk mungkin sedang tidak tersedia. Silakan coba lagi nanti.",
    duration: 5000,
    className: "pointer-events-none",
    classNames: { cancelButton: "pointer-events-auto" },
    cancel: { label: "Tutup", onClick: () => undefined },
  });
}

function useLoginRequest() {
  const { login, isAuthenticated, isLoggingIn, isLoginError, loginError } =
    useInternetIdentity();
  // Track at the layout level: the clicked button may unmount during login.
  const pendingAttempt = useRef<{
    hadLoginError: boolean;
    previousError: Error | undefined;
  } | null>(null);

  useEffect(() => {
    const attempt = pendingAttempt.current;
    if (!attempt) return;
    if (isAuthenticated) {
      pendingAttempt.current = null;
      return;
    }
    if (isLoggingIn) attempt.hadLoginError = false;
    if (
      isLoginError &&
      (!attempt.hadLoginError || loginError !== attempt.previousError)
    ) {
      pendingAttempt.current = null;
      showLoginError();
    }
  }, [isAuthenticated, isLoggingIn, isLoginError, loginError]);

  return async () => {
    const attempt = { hadLoginError: isLoginError, previousError: loginError };
    pendingAttempt.current = attempt;
    try {
      await login();
    } catch {
      if (pendingAttempt.current !== attempt) return;
      pendingAttempt.current = null;
      showLoginError();
    }
  };
}

/** Tombol Masuk/Keluar dengan Internet Identity. */
export function AuthButton({
  className,
  inTopbar = false,
  inShell = false,
  onAction,
}: {
  className?: string;
  inTopbar?: boolean;
  inShell?: boolean;
  onAction?: () => void;
}) {
  const { clear, isAuthenticated, isInitializing, isLoggingIn } =
    useInternetIdentity();
  const requestLogin = useContext(LoginRequestContext);
  const queryClient = useQueryClient();
  const busy = isInitializing || isLoggingIn;

  let label = isAuthenticated ? "Keluar" : "Masuk";
  if (isInitializing) label = "Memuat…";
  else if (isLoggingIn) label = inTopbar ? "Masuk…" : "Menghubungkan…";

  return (
    <Button
      type="button"
      data-ocid={isAuthenticated ? "auth.logout_button" : "auth.login_button"}
      variant={
        inShell
          ? isAuthenticated
            ? "sidebar-outline"
            : "sidebar"
          : isAuthenticated
            ? "outline"
            : "default"
      }
      disabled={busy}
      onClick={() => {
        if (isAuthenticated) {
          void queryClient.cancelQueries();
          queryClient.clear();
          clear();
        } else {
          void requestLogin?.();
        }
        onAction?.();
      }}
      className={className}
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
  const { isInitializing, isLoggingIn } = useInternetIdentity();
  if (isInitializing || isLoggingIn) {
    return (
      <output
        data-ocid="auth.loading_state"
        className="mx-auto flex max-w-[1160px] items-center gap-2 px-4 py-12 text-sm text-muted-foreground md:px-8"
      >
        <Loader2
          className="size-4 animate-spin text-primary"
          aria-hidden="true"
        />
        Memuat sesi Anda…
      </output>
    );
  }

  return (
    <RequireSignIn
      fallback={
        <section
          aria-label="Masuk"
          data-ocid="auth.panel"
          className="px-4 py-16 md:py-24"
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

function Brand({ onClick }: { onClick?: () => void }) {
  return (
    <Link
      to="/"
      data-ocid="nav.brand.link"
      onClick={onClick}
      activeOptions={{ exact: true }}
      className="inline-flex min-h-11 w-fit shrink-0 items-center gap-2 rounded-md text-sidebar-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sidebar-ring"
    >
      <svg
        viewBox="0 0 36 36"
        className="size-8 shrink-0 text-sidebar-mark"
        fill="none"
        stroke="currentColor"
        strokeWidth="2.15"
        strokeLinecap="round"
        strokeLinejoin="round"
        aria-hidden="true"
      >
        <path d="M18 9.5C14.5 6.8 10.5 6.3 5 7.8v19c5.5-1.5 9.5-1 13 1.7 3.5-2.7 7.5-3.2 13-1.7v-19c-5.5-1.5-9.5-1-13 1.7Zm0 0v19" />
        <path d="M9.5 12.6v9.2m4.25-8.45v9.2m8.5-8.75c1.3-.7 2.8-1.1 4.25-1.2m-4.25 5.8c1.3-.7 2.8-1.1 4.25-1.2" />
      </svg>
      <span className="font-display text-[1.625rem] font-bold leading-none tracking-tight max-[359px]:text-2xl">
        SiapCPNS
      </span>
    </Link>
  );
}

function Navigation({ onNavigate }: { onNavigate?: () => void }) {
  return (
    <nav
      aria-label={onNavigate ? "Navigasi seluler" : "Navigasi utama"}
      className="flex flex-col gap-1.5"
    >
      {NAV_ITEMS.map(({ icon: Icon, ...item }) => (
        <Link
          key={item.id}
          to={item.to}
          data-ocid={`nav.${onNavigate ? "mobile." : ""}${item.id}.link`}
          onClick={onNavigate}
          activeOptions={{ exact: item.to === "/", includeSearch: false }}
          className="relative flex min-h-11 items-center gap-3 rounded-md px-3 py-2.5 text-sm font-semibold text-sidebar-muted transition-colors before:absolute before:inset-y-2.5 before:left-0 before:w-[3px] before:rounded-r-sm before:bg-sidebar-mark before:opacity-0 before:content-[''] hover:bg-sidebar-accent/75 hover:text-sidebar-accent-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-sidebar-ring aria-[current=page]:bg-sidebar-accent aria-[current=page]:text-sidebar-accent-foreground aria-[current=page]:before:opacity-100 aria-[current=page]:[&>svg:first-child]:text-sidebar-mark"
        >
          <Icon
            className="size-[18px] shrink-0"
            strokeWidth={1.8}
            aria-hidden="true"
          />
          {item.label}
          {onNavigate && (
            <ChevronRight
              className="ml-auto size-4 opacity-70"
              aria-hidden="true"
            />
          )}
        </Link>
      ))}
    </nav>
  );
}

function DesktopSidebar() {
  return (
    <aside className="fixed inset-y-0 left-0 z-40 flex w-[var(--app-sidebar-width)] flex-col overflow-y-auto overscroll-contain bg-sidebar px-5 pb-5 pt-7 text-sidebar-foreground [scrollbar-width:thin]">
      <div className="shrink-0 border-b border-sidebar-border pb-5">
        <Brand />
        <p className="mt-1 pl-10 font-mono text-[10px] font-medium uppercase tracking-[0.13em] text-sidebar-muted">
          SKD CPNS 2026
        </p>
      </div>
      <div className="shrink-0 pb-6 pt-6">
        <p className="mb-3 px-3 font-mono text-[10px] font-medium uppercase tracking-[0.16em] text-sidebar-muted">
          Ruang belajar
        </p>
        <Navigation />
      </div>
      <div className="mt-auto flex shrink-0 flex-col gap-4">
        <div className="w-full max-w-[184px]">
          <JamFokus />
        </div>
        <div className="border-t border-sidebar-border pt-4">
          <AuthButton inShell className="h-11 w-full" />
        </div>
      </div>
    </aside>
  );
}

function MobileTopbar() {
  const [open, setOpen] = useState(false);
  const close = () => setOpen(false);

  return (
    <header className="sticky top-0 z-40 flex h-[var(--app-topbar-height)] shrink-0 items-center justify-between gap-2 border-b border-sidebar-border bg-sidebar px-3 text-sidebar-foreground min-[360px]:px-4 sm:px-6">
      <Brand />
      <div className="flex shrink-0 items-center gap-2">
        <AuthButton
          inShell
          inTopbar
          className="h-11 px-2.5 max-[359px]:text-xs max-[359px]:[&>svg]:hidden sm:px-4"
        />
        <Sheet open={open} onOpenChange={setOpen}>
          <SheetTrigger asChild>
            <Button
              type="button"
              variant="sidebar-outline"
              size="icon"
              className="size-11"
              aria-label="Buka menu"
              data-ocid="nav.menu.open_modal_button"
            >
              <Menu className="size-5" aria-hidden="true" />
            </Button>
          </SheetTrigger>
          <SheetContent
            side="right"
            className="w-[min(22rem,calc(100%_-_1rem))] gap-5 overflow-y-auto overscroll-contain rounded-l-xl border-sidebar-border bg-sidebar p-5 text-sidebar-foreground shadow-elevated [&>button:last-child]:hidden"
            data-ocid="nav.menu.sheet"
          >
            <SheetHeader className="shrink-0 gap-1 border-b border-sidebar-border p-0 pb-4 text-left">
              <div className="pr-12">
                <Brand onClick={close} />
              </div>
              <SheetTitle className="mt-3 font-mono text-xs font-semibold uppercase tracking-[0.13em] text-sidebar-foreground">
                Ruang belajar
              </SheetTitle>
              <SheetDescription className="text-sidebar-muted">
                Persiapan SKD CPNS 2026
              </SheetDescription>
            </SheetHeader>
            <SheetClose asChild>
              <Button
                type="button"
                size="icon"
                variant="sidebar-outline"
                aria-label="Tutup menu"
                className="absolute right-4 top-5 size-11"
              >
                <X className="size-5" aria-hidden="true" />
              </Button>
            </SheetClose>
            <Navigation onNavigate={close} />
            <div className="mt-auto flex shrink-0 flex-col gap-4">
              <JamFokus />
              <div className="border-t border-sidebar-border pt-4">
                <AuthButton inShell className="h-11 w-full" onAction={close} />
              </div>
            </div>
          </SheetContent>
        </Sheet>
      </div>
    </header>
  );
}

export function Layout() {
  const requestLogin = useLoginRequest();

  return (
    <LoginRequestContext.Provider value={requestLogin}>
      <LayoutContent />
    </LoginRequestContext.Provider>
  );
}

function LayoutContent() {
  const isDesktop = useSyncExternalStore(
    subscribeToDesktop,
    getDesktopSnapshot,
    getServerSnapshot,
  );
  const year = new Date().getFullYear();
  const hostname =
    typeof window !== "undefined" ? window.location.hostname : "";

  return (
    <div className="flex min-h-dvh flex-col bg-background min-[1100px]:pl-[var(--app-sidebar-width)]">
      {isDesktop ? <DesktopSidebar /> : <MobileTopbar />}

      <main className="min-w-0 flex-1">
        <Outlet />
      </main>

      <footer className="border-t border-border">
        <div className="mx-auto flex max-w-[1160px] flex-col gap-1 px-4 py-4 text-xs leading-relaxed text-muted-foreground sm:flex-row sm:items-center sm:justify-between sm:gap-4 md:px-8">
          <p>
            <span className="font-bold text-foreground">© {year} SiapCPNS</span>
            {" · Persiapan SKD CPNS 2026"}
          </p>
          <p>
            Dibuat dengan{" "}
            <a
              href={`https://caffeine.ai?utm_source=caffeine-footer&utm_medium=referral&utm_content=${encodeURIComponent(hostname)}`}
              target="_blank"
              rel="noopener noreferrer"
              data-ocid="footer.caffeine.link"
              className="rounded-sm font-semibold text-primary underline-offset-4 hover:underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
            >
              caffeine.ai
            </a>
          </p>
        </div>
      </footer>
      <Toaster position="top-center" containerAriaLabel="Notifikasi" />
    </div>
  );
}

export default Layout;
