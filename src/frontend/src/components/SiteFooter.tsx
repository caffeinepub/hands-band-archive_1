import { useRouterState } from "@tanstack/react-router";

const YOUTUBE_URL = "https://www.youtube.com/@handsband";

export function SiteFooter() {
  const { location } = useRouterState();
  // Hide footer on landing page
  if (location.pathname === "/") return null;

  const year = new Date().getFullYear();
  const utm = encodeURIComponent(
    typeof window !== "undefined" ? window.location.hostname : "",
  );
  return (
    <footer className="border-t px-6 py-6 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3">
      <span className="text-xs uppercase tracking-widest text-muted-foreground">
        HANDS — ARCHIVE
      </span>
      <span className="text-xs uppercase tracking-widest text-muted-foreground">
        ONGOING INVESTIGATION
      </span>
      <div className="flex items-center gap-4">
        <a
          href={YOUTUBE_URL}
          target="_blank"
          rel="noopener noreferrer"
          className="nav-link text-xs uppercase tracking-widest"
          style={{ color: "oklch(0.75 0.18 28)" }}
          data-ocid="footer.link"
        >
          YOUTUBE →
        </a>
        <span className="text-xs text-muted-foreground">
          © {year}. Built with love using{" "}
          <a
            href={`https://caffeine.ai?utm_source=caffeine-footer&utm_medium=referral&utm_content=${utm}`}
            target="_blank"
            rel="noopener noreferrer"
            className="nav-link"
          >
            caffeine.ai
          </a>
        </span>
      </div>
    </footer>
  );
}
