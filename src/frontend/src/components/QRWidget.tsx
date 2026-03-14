import { useNavigate, useRouterState } from "@tanstack/react-router";
import { X } from "lucide-react";
import { QRCodeSVG } from "qrcode.react";
import { useEffect, useRef, useState } from "react";

const YOUTUBE_URL = "https://www.youtube.com/@handsband";

const LINKS = [
  { label: "HOME", to: "/home" as const, external: false },
  { label: "ARCHIVE", to: "/archive" as const, external: false },
  { label: "BLOG", to: "/blog" as const, external: false },
  { label: "SEARCH", to: "/search" as const, external: false },
];

export function QRWidget() {
  const { location } = useRouterState();
  const navigate = useNavigate();
  const [open, setOpen] = useState(false);
  const panelRef = useRef<HTMLDivElement>(null);

  // Hide on landing page
  if (location.pathname === "/") return null;

  function handleNav(to: "/home" | "/archive" | "/blog" | "/search") {
    setOpen(false);
    navigate({ to });
  }

  return (
    <div className="fixed bottom-4 right-4 z-50 flex flex-col items-end">
      {/* Panel */}
      {open && (
        <div
          ref={panelRef}
          className="mb-3 border border-white/20 p-4 min-w-[180px]"
          style={{
            background: "#0a0a0a",
            fontFamily: "'JetBrains Mono', monospace",
          }}
          data-ocid="qr.panel"
        >
          <div className="flex items-center justify-between mb-3">
            <span
              className="text-xs tracking-widest uppercase text-white/40"
              style={{ letterSpacing: "0.25em" }}
            >
              LINKS
            </span>
            <button
              type="button"
              className="text-white/40 hover:text-white bg-transparent border-0 cursor-pointer transition-colors"
              onClick={() => setOpen(false)}
              data-ocid="qr.close_button"
              aria-label="Close"
            >
              <X size={12} />
            </button>
          </div>
          <nav className="flex flex-col gap-2">
            {LINKS.map((link) => (
              <button
                key={link.label}
                type="button"
                className="text-left text-xs tracking-widest uppercase text-white/70 hover:text-white border-0 bg-transparent cursor-pointer transition-colors"
                onClick={() => handleNav(link.to)}
                data-ocid="qr.link"
                style={{ fontFamily: "'JetBrains Mono', monospace" }}
              >
                {link.label}
              </button>
            ))}
            <a
              href={YOUTUBE_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="text-xs tracking-widest uppercase no-underline transition-colors"
              style={{
                color: "oklch(0.75 0.18 28)",
                fontFamily: "'JetBrains Mono', monospace",
              }}
              data-ocid="qr.link"
            >
              YOUTUBE →
            </a>
          </nav>
        </div>
      )}

      {/* QR button */}
      <button
        type="button"
        className="flex flex-col items-center gap-1 border border-white/20 hover:border-white/50 p-2 transition-all cursor-pointer bg-black"
        onClick={() => setOpen((v) => !v)}
        data-ocid="qr.toggle"
        aria-label="Toggle QR links"
      >
        <QRCodeSVG
          value={YOUTUBE_URL}
          size={60}
          bgColor="#000000"
          fgColor="#ffffff"
          level="L"
        />
        <span
          className="text-white/40 hover:text-white/70"
          style={{
            fontSize: "8px",
            letterSpacing: "0.2em",
            fontFamily: "'JetBrains Mono', monospace",
          }}
        >
          YOUTUBE
        </span>
      </button>
    </div>
  );
}
