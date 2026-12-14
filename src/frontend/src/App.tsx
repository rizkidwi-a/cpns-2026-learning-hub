import { IsiPaket } from "@/components/IsiPaket";
import { Layout, SignInRequired } from "@/components/Layout";
import { validateMateriSearch } from "@/lib/cheatsheet";
import { paketPenuh } from "@/lib/paket";
import HasilPage from "@/pages/HasilPage";
import HomePage from "@/pages/HomePage";
import LatihanPage from "@/pages/LatihanPage";
import LembarPage from "@/pages/LembarPage";
import MateriPage from "@/pages/MateriPage";
import RiwayatPage from "@/pages/RiwayatPage";
import TopicPage from "@/pages/TopicPage";
import TryoutPage from "@/pages/TryoutPage";
import {
  RouterProvider,
  createRootRoute,
  createRoute,
  createRouter,
  redirect,
} from "@tanstack/react-router";

const rootRoute = createRootRoute({ component: Layout });

const homeRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: "/",
  component: HomePage,
});

const materiRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: "/materi",
  validateSearch: validateMateriSearch,
  component: MateriPage,
});

const lembarRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: "/materi/lembar/$nomor",
  component: LembarPage,
});

const topicRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: "/materi/$topicId",
  component: TopicPage,
});

const latihanRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: "/latihan",
  component: LatihanPage,
});

const tryoutRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: "/tryout",
  beforeLoad: () => {
    throw redirect({
      to: "/tryout/$slug",
      params: { slug: "bab-59" },
      replace: true,
    });
  },
});

const tryoutBabRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: "/tryout/$slug",
  component: TryoutPaket,
});

function TryoutPaket() {
  const { slug } = tryoutBabRoute.useParams();
  const paket = paketPenuh.find((p) => slug === `bab-${p.bab}`);
  return paket ? (
    <IsiPaket key={slug} bab={paket.bab}>
      {(isi) => <TryoutPage paket={isi} />}
    </IsiPaket>
  ) : (
    <section className="container p-8">
      <h1>Tryout paket belum tersedia</h1>
      <a href="/latihan">Kembali ke latihan</a>
    </section>
  );
}

const hasilRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: "/hasil",
  component: HasilPage,
});

const hasilSavedRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: "/hasil/$resultId",
  component: () => (
    <SignInRequired description="Hasil tryout yang tersimpan hanya dapat dilihat oleh pemiliknya. Masuk untuk membuka hasil ini.">
      <HasilPage />
    </SignInRequired>
  ),
});

const riwayatRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: "/riwayat",
  component: () => (
    <SignInRequired>
      <RiwayatPage />
    </SignInRequired>
  ),
});

const routeTree = rootRoute.addChildren([
  homeRoute,
  materiRoute,
  lembarRoute,
  topicRoute,
  latihanRoute,
  tryoutRoute,
  tryoutBabRoute,
  hasilRoute,
  hasilSavedRoute,
  riwayatRoute,
]);

const router = createRouter({ routeTree, scrollRestoration: true });

declare module "@tanstack/react-router" {
  interface Register {
    router: typeof router;
  }
}

export default function App() {
  return <RouterProvider router={router} />;
}
