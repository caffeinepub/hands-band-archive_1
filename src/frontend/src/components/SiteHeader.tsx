import {
  Tooltip,
  TooltipContent,
  TooltipProvider,
  TooltipTrigger,
} from "@/components/ui/tooltip";
import { Link, useRouterState } from "@tanstack/react-router";

export function SiteHeader() {
  const { location } = useRouterState();
  const path = location.pathname;

  const navLinkClass = (href: string) =>
    `nav-link text-xs uppercase tracking-widest px-3 py-1.5 border transition-colors font-bold${
      path === href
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
      <div className="flex items-center gap-3">
        <button
          type="button"
          onClick={() => window.history.back()}
          className="text-xs uppercase tracking-widest px-3 py-1.5 border border-white/70 text-white hover:border-white hover:bg-white/10 transition-colors font-bold flex items-center gap-1"
          aria-label="Go back"
          data-ocid="header.back.button"
        >
          ← Back
        </button>
        <Link
          to="/"
          className="glitch text-sm font-bold tracking-widest uppercase no-underline text-white"
          data-text="THE HAND"
          data-ocid="header.link"
        >
          THE HAND
        </Link>
      </div>
      <nav
        className="flex items-center gap-2 flex-wrap"
        aria-label="Main navigation"
      >
        <Link
          to="/home"
          className={navLinkClass("/home")}
          data-ocid="nav.home.link"
        >
          Home
        </Link>
        <Link
          to="/about"
          className={navLinkClass("/about")}
          data-ocid="nav.about.link"
        >
          About
        </Link>
        <Link
          to="/members"
          className={navLinkClass("/members")}
          data-ocid="nav.members.link"
        >
          Members
        </Link>
        <Link
          to="/music"
          className={navLinkClass("/music")}
          data-ocid="nav.music.link"
        >
          Music
        </Link>
        <Link
          to="/updates"
          className={navLinkClass("/updates")}
          data-ocid="nav.updates.link"
        >
          Updates
        </Link>
        <Link
          to="/contact"
          className={navLinkClass("/contact")}
          data-ocid="nav.contact.link"
        >
          Contact
        </Link>

        {/* Enter Archive CTA */}
        <span className="text-white/30 text-xs ml-1 select-none">|</span>
        <a
          href="https://conventional-copper-ote-draft.caffeine.xyz/portal"
          target="_blank"
          rel="noopener noreferrer"
          className="text-xs uppercase tracking-widest px-4 py-1.5 font-bold border-2 border-orange-400 text-orange-400 hover:bg-orange-400 hover:text-black transition-all duration-200 ml-1"
          data-ocid="nav.enter_archive.button"
        >
          ⬡ Enter Archive
        </a>

        {/* Theme variant links */}
        <span className="text-white/30 text-xs ml-1 select-none">|</span>
        <TooltipProvider delayDuration={150}>
          <Tooltip>
            <TooltipTrigger asChild>
              <a
                href="https://hands-band-archive-light-thme-2zj.caffeine.xyz"
                target="_blank"
                rel="noopener noreferrer"
                className="text-base px-2 py-1 text-white/70 hover:text-yellow-300 transition-colors border border-white/30 hover:border-yellow-300/60 rounded"
                aria-label="Light Theme"
                data-ocid="nav.light_theme.link"
              >
                ☀
              </a>
            </TooltipTrigger>
            <TooltipContent
              side="bottom"
              className="text-xs font-mono uppercase tracking-widest"
            >
              Light Theme
            </TooltipContent>
          </Tooltip>

          <Tooltip>
            <TooltipTrigger asChild>
              <a
                href="https://hands-band-archive-ra1.caffeine.xyz/"
                target="_blank"
                rel="noopener noreferrer"
                className="text-base px-2 py-1 text-white/70 hover:text-blue-300 transition-colors border border-white/30 hover:border-blue-300/60 rounded"
                aria-label="Dark Theme"
                data-ocid="nav.dark_theme.link"
              >
                ☾
              </a>
            </TooltipTrigger>
            <TooltipContent
              side="bottom"
              className="text-xs font-mono uppercase tracking-widest"
            >
              Dark Theme
            </TooltipContent>
          </Tooltip>
        </TooltipProvider>
      </nav>
    </header>
  );
}
