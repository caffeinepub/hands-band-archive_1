import { RouterProvider, createRouter } from "@tanstack/react-router";
import { Outlet, createRootRoute, createRoute } from "@tanstack/react-router";
import { GrainOverlay } from "./components/GrainOverlay";
import { QRWidget } from "./components/QRWidget";
import { ScanLines } from "./components/ScanLines";
import { SiteFooter } from "./components/SiteFooter";
import { SiteHeader } from "./components/SiteHeader";
import { AboutPage } from "./pages/AboutPage";
import { ContactPage } from "./pages/ContactPage";
import { HomePage } from "./pages/HomePage";
import { LandingPage } from "./pages/LandingPage";
import { MembersPage } from "./pages/MembersPage";
import { MusicPage } from "./pages/MusicPage";
import { UpdatesPage } from "./pages/UpdatesPage";

function RootLayoutNoHeader() {
  return (
    <div>
      <GrainOverlay />
      <ScanLines />
      <main>
        <Outlet />
      </main>
    </div>
  );
}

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

const rootRoute = createRootRoute();

const noHeaderLayout = createRoute({
  getParentRoute: () => rootRoute,
  id: "no-header",
  component: RootLayoutNoHeader,
});

const withHeaderLayout = createRoute({
  getParentRoute: () => rootRoute,
  id: "with-header",
  component: RootLayout,
});

const landingRoute = createRoute({
  getParentRoute: () => noHeaderLayout,
  path: "/",
  component: LandingPage,
});

const homeRoute = createRoute({
  getParentRoute: () => withHeaderLayout,
  path: "/home",
  component: HomePage,
});

const aboutRoute = createRoute({
  getParentRoute: () => withHeaderLayout,
  path: "/about",
  component: AboutPage,
});

const membersRoute = createRoute({
  getParentRoute: () => withHeaderLayout,
  path: "/members",
  component: MembersPage,
});

const musicRoute = createRoute({
  getParentRoute: () => withHeaderLayout,
  path: "/music",
  component: MusicPage,
});

const updatesRoute = createRoute({
  getParentRoute: () => withHeaderLayout,
  path: "/updates",
  component: UpdatesPage,
});

const contactRoute = createRoute({
  getParentRoute: () => withHeaderLayout,
  path: "/contact",
  component: ContactPage,
});

const routeTree = rootRoute.addChildren([
  noHeaderLayout.addChildren([landingRoute]),
  withHeaderLayout.addChildren([
    homeRoute,
    aboutRoute,
    membersRoute,
    musicRoute,
    updatesRoute,
    contactRoute,
  ]),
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
