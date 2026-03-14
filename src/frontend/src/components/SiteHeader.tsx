import { Link, useRouterState } from "@tanstack/react-router";

export function SiteHeader() {
  const { location } = useRouterState();
  const path = location.pathname;

  const navLinkClass = (href: string) =>
    `nav-link text-xs uppercase tracking-widest px-3 py-1.5 border transition-colors font-bold${
      path === href || (href !== "/home" && path.startsWith(href))
        ? " border-white bg-white text-black"
        : " border-white/70 text-white hover:border-white hover:bg-white/10"
    }`;

  return (
    <header
      className="sticky top-0 z-50 border-b border-white/20 px-6 py-4 flex items-center justify-between"
      style={{
        background: "oklch(0.06 0.002 60 / 0.97)",
        backdropFilter: "blur(8px)",
      }}
    >
      <Link
        to="/"
        className="glitch text-sm font-bold tracking-widest uppercase no-underline text-white"
        data-text="THE HAND — ARCHIVE"
        data-ocid="header.link"
      >
        THE HAND — ARCHIVE
      </Link>
      <nav className="flex items-center gap-2" aria-label="Main navigation">
        <Link
          to="/home"
          className={navLinkClass("/home")}
          data-ocid="nav.home.link"
        >
          Home
        </Link>
        <Link
          to="/archive"
          className={navLinkClass("/archive")}
          data-ocid="nav.archive.link"
        >
          Archive
        </Link>
        <Link
          to="/archive"
          className={navLinkClass("/shows")}
          data-ocid="nav.shows.link"
        >
          Shows
        </Link>
        <Link
          to="/blog"
          className={navLinkClass("/blog")}
          data-ocid="nav.blog.link"
        >
          Blog
        </Link>
        <Link
          to="/search"
          className={navLinkClass("/search")}
          data-ocid="nav.search.link"
        >
          Search
        </Link>
      </nav>
    </header>
  );
}
