import { RouterProvider, createRouter } from "@tanstack/react-router";
import { Outlet, createRootRoute, createRoute } from "@tanstack/react-router";
import { GrainOverlay } from "./components/GrainOverlay";
import { QRWidget } from "./components/QRWidget";
import { ScanLines } from "./components/ScanLines";
import { SiteFooter } from "./components/SiteFooter";
import { SiteHeader } from "./components/SiteHeader";
import { ArchivePage } from "./pages/ArchivePage";
import { BandPage } from "./pages/BandPage";
import { BlogPage } from "./pages/BlogPage";
import { BlogPostPage } from "./pages/BlogPostPage";
import { HomePage } from "./pages/HomePage";
import { LandingPage } from "./pages/LandingPage";
import { SearchPage } from "./pages/SearchPage";
import { ShowPage } from "./pages/ShowPage";

function RootLayout() {
  return (
    <div className="min-h-screen relative">
      <GrainOverlay />
      <ScanLines />
      <SiteHeader />
      <main>
        <Outlet />
      </main>
      <SiteFooter />
      <QRWidget />
    </div>
  );
}

const rootRoute = createRootRoute({ component: RootLayout });

const landingRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: "/",
  component: LandingPage,
});
const homeRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: "/home",
  component: HomePage,
});
const archiveRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: "/archive",
  component: ArchivePage,
});
const bandRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: "/bands/$slug",
  component: BandPage,
});
const showRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: "/shows/$id",
  component: ShowPage,
});
const blogRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: "/blog",
  component: BlogPage,
});
const blogPostRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: "/blog/$slug",
  component: BlogPostPage,
});
const searchRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: "/search",
  component: SearchPage,
});

const routeTree = rootRoute.addChildren([
  landingRoute,
  homeRoute,
  archiveRoute,
  bandRoute,
  showRoute,
  blogRoute,
  blogPostRoute,
  searchRoute,
]);

const router = createRouter({ routeTree });

declare module "@tanstack/react-router" {
  interface Register {
    router: typeof router;
  }
}

export default function App() {
  return <RouterProvider router={router} />;
}
