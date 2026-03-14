import { useNavigate } from "@tanstack/react-router";
import { X } from "lucide-react";
import { QRCodeSVG } from "qrcode.react";
import { useState } from "react";

const NAV_LINKS = [
  { label: "HOME", to: "/home" as const },
  { label: "ARCHIVE", to: "/archive" as const },
  { label: "BLOG", to: "/blog" as const },
  { label: "SEARCH", to: "/search" as const },
];

const YOUTUBE_URL = "https://www.youtube.com/@handsband";

export function LandingPage() {
  const navigate = useNavigate();
  const [open, setOpen] = useState(false);
  const origin = typeof window !== "undefined" ? window.location.origin : "";
  const qrValue = `${origin}/home`;

  function handleNav(to: "/home" | "/archive" | "/blog" | "/search") {
    setOpen(false);
    navigate({ to });
  }

  return (
    <div
      className="min-h-screen bg-black flex items-center justify-center relative overflow-hidden"
      style={{ fontFamily: "'JetBrains Mono', monospace" }}
    >
      {/* subtle scan-line texture */}
      <div
        className="pointer-events-none absolute inset-0"
        style={{
          backgroundImage:
            "repeating-linear-gradient(0deg, transparent, transparent 2px, rgba(255,255,255,0.015) 2px, rgba(255,255,255,0.015) 4px)",
          zIndex: 1,
        }}
      />

      {/* QR container */}
      <button
        type="button"
        className="relative z-10 flex flex-col items-center gap-4 group cursor-pointer bg-transparent border-0 p-0"
        onClick={() => setOpen(true)}
        data-ocid="landing.primary_button"
        aria-label="Open navigation"
      >
        <div
          className="p-6 border border-white/20 group-hover:border-white/60 transition-all duration-300"
          style={{
            background: "#000",
            boxShadow: "0 0 40px rgba(255,255,255,0.05)",
          }}
        >
          <QRCodeSVG
            value={qrValue}
            size={220}
            bgColor="#000000"
            fgColor="#ffffff"
            level="M"
          />
        </div>
        <span
          className="text-xs tracking-widest uppercase text-white/40 group-hover:text-white/70 transition-colors"
          style={{ letterSpacing: "0.35em" }}
        >
          HANDS — ARCHIVE / SCAN OR CLICK
        </span>
      </button>

      {/* Navigation modal */}
      {open && (
        // biome-ignore lint/a11y/useKeyWithClickEvents: modal backdrop dismiss
        <div
          className="fixed inset-0 z-50 flex items-center justify-center"
          style={{ background: "rgba(0,0,0,0.92)" }}
          onClick={(e) => e.target === e.currentTarget && setOpen(false)}
        >
          <div
            className="border border-white/20 p-8 min-w-[280px] relative"
            style={{ background: "#0a0a0a" }}
            data-ocid="landing.modal"
          >
            <button
              type="button"
              className="absolute top-4 right-4 text-white/40 hover:text-white transition-colors bg-transparent border-0"
              onClick={() => setOpen(false)}
              data-ocid="landing.close_button"
              aria-label="Close"
            >
              <X size={16} />
            </button>

            <div
              className="text-xs tracking-widest uppercase text-white/40 mb-6"
              style={{ letterSpacing: "0.3em" }}
            >
              NAVIGATE
            </div>

            <nav className="flex flex-col gap-3">
              {NAV_LINKS.map((link) => (
                <button
                  key={link.label}
                  type="button"
                  className="text-left text-base tracking-widest uppercase text-white/80 hover:text-white border-0 bg-transparent cursor-pointer transition-colors py-1"
                  onClick={() => handleNav(link.to)}
                  data-ocid="landing.link"
                  style={{ fontFamily: "'JetBrains Mono', monospace" }}
                >
                  {link.label} →
                </button>
              ))}
              <a
                href={YOUTUBE_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="text-base tracking-widest uppercase no-underline py-1 inline-block transition-all"
                style={{
                  color: "oklch(0.75 0.18 28)",
                  fontFamily: "'JetBrains Mono', monospace",
                }}
                data-ocid="landing.link"
              >
                YOUTUBE →
              </a>
            </nav>
          </div>
        </div>
      )}
    </div>
  );
}
