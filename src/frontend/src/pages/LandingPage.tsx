import { useNavigate } from "@tanstack/react-router";
import { X } from "lucide-react";
import { useState } from "react";

const NAV_LINKS = [
  { label: "HOME", to: "/home" as const },
  { label: "ABOUT", to: "/about" as const },
  { label: "MEMBERS", to: "/members" as const },
  { label: "MUSIC", to: "/music" as const },
  { label: "UPDATES", to: "/updates" as const },
  { label: "CONTACT", to: "/contact" as const },
];

type NavTo =
  | "/home"
  | "/about"
  | "/members"
  | "/music"
  | "/updates"
  | "/contact";

const YOUTUBE_URL = "https://youtu.be/YE6fTTwyDTc?si=AAhPR_nsovovDHUP";

export function LandingPage() {
  const navigate = useNavigate();
  const [open, setOpen] = useState(false);
  const origin = typeof window !== "undefined" ? window.location.origin : "";
  const qrValue = encodeURIComponent(`${origin}/home`);
  const qrSrc = `https://api.qrserver.com/v1/create-qr-code/?size=220x220&data=${qrValue}&bgcolor=000000&color=ffffff&format=svg`;

  function handleNav(to: NavTo) {
    setOpen(false);
    navigate({ to });
  }

  return (
    <div
      className="min-h-screen bg-black flex items-center justify-center relative overflow-hidden"
      style={{ fontFamily: "'JetBrains Mono', monospace" }}
    >
      <div
        className="pointer-events-none absolute inset-0"
        style={{
          backgroundImage:
            "repeating-linear-gradient(0deg, transparent, transparent 2px, rgba(255,255,255,0.015) 2px, rgba(255,255,255,0.015) 4px)",
          zIndex: 1,
        }}
      />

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
          <img
            src={qrSrc}
            alt="QR code — scan to visit The Hand"
            width={220}
            height={220}
            style={{ display: "block" }}
          />
        </div>
        <span
          className="text-xs tracking-widest uppercase text-white/40 group-hover:text-white/70 transition-colors"
          style={{ letterSpacing: "0.35em" }}
        >
          THE HAND / SCAN OR CLICK
        </span>
      </button>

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
