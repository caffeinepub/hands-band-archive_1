import { useNavigate, useRouterState } from "@tanstack/react-router";
import { X } from "lucide-react";
import { useRef, useState } from "react";

const YOUTUBE_URL = "https://youtu.be/YE6fTTwyDTc?si=AAhPR_nsovovDHUP";
const QR_IMG_SRC = `https://api.qrserver.com/v1/create-qr-code/?size=60x60&data=${encodeURIComponent(YOUTUBE_URL)}&bgcolor=000000&color=ffffff&format=svg`;

type NavTo = "/home" | "/members" | "/music" | "/updates" | "/contact";

const LINKS: { label: string; to: NavTo; external: boolean }[] = [
  { label: "HOME", to: "/home", external: false },
  { label: "MEMBERS", to: "/members", external: false },
  { label: "MUSIC", to: "/music", external: false },
  { label: "UPDATES", to: "/updates", external: false },
  { label: "CONTACT", to: "/contact", external: false },
];

export function QRWidget() {
  const { location } = useRouterState();
  const navigate = useNavigate();
  const [open, setOpen] = useState(false);
  const panelRef = useRef<HTMLDivElement>(null);

  if (location.pathname === "/") return null;

  function handleNav(to: NavTo) {
    setOpen(false);
    navigate({ to });
  }

  return (
    <div className="fixed bottom-4 right-4 z-50 flex flex-col items-end">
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

      <button
        type="button"
        className="flex flex-col items-center gap-1 border border-white/20 hover:border-white/50 p-2 transition-all cursor-pointer bg-black"
        onClick={() => setOpen((v) => !v)}
        data-ocid="qr.toggle"
        aria-label="Toggle QR links"
      >
        <img
          src={QR_IMG_SRC}
          alt="QR code"
          width={60}
          height={60}
          style={{ display: "block" }}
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
