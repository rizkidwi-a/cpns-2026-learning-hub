import { Layout, SignInRequired } from "@/components/Layout";
import { validateMateriSearch } from "@/lib/cheatsheet";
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
  component: TryoutPage,
});

const tryoutBabRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: "/tryout/bab-59",
  component: () => <TryoutPage paketBab={59} />,
});

const tryoutBab60Route = createRoute({
  getParentRoute: () => rootRoute,
  path: "/tryout/bab-60",
  component: () => <TryoutPage paketBab={60} />,
});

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
  tryoutBab60Route,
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
