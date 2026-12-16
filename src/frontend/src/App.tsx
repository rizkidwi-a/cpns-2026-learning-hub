import { IsiPaket } from "@/components/IsiPaket";
import { Layout } from "@/components/Layout";
import { validateMateriSearch } from "@/lib/cheatsheet";
import { paketPenuh } from "@/lib/paket";
import HasilPage, { HasilRiwayat } from "@/pages/HasilPage";
import HomePage from "@/pages/HomePage";
import LatihanPage from "@/pages/LatihanPage";
import LembarPage from "@/pages/LembarPage";
import MateriPage from "@/pages/MateriPage";
import RiwayatPage from "@/pages/RiwayatPage";
import TopicPage from "@/pages/TopicPage";
import TryoutPage from "@/pages/TryoutPage";
import {
  Link,
  RouterProvider,
  createHashHistory,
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
      <Link to="/latihan">Kembali ke latihan</Link>
    </section>
  );
}

const hasilRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: "/hasil",
  component: HasilPage,
});

const detailRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: "/riwayat/$waktu",
  component: DetailRiwayat,
});

function DetailRiwayat() {
  const { waktu } = detailRoute.useParams();
  return <HasilRiwayat key={waktu} waktu={waktu} />;
}

const riwayatRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: "/riwayat",
  component: RiwayatPage,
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
  riwayatRoute,
  detailRoute,
]);

// GitHub Pages melayani berkas statis: simpan rute setelah # agar bisa dimuat ulang.
const router = createRouter({
  routeTree,
  history: createHashHistory(),
  scrollRestoration: true,
});

declare module "@tanstack/react-router" {
  interface Register {
    router: typeof router;
  }
}

export default function App() {
  return <RouterProvider router={router} />;
}
