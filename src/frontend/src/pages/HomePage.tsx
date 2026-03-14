import { useNavigate } from "@tanstack/react-router";
import { theBand } from "../data";

const quickLinks = [
  {
    label: "MUSIC",
    to: "/music" as const,
    desc: "Songs, albums, and demos from The Hand.",
    ocid: "home.music.card",
  },
  {
    label: "MEMBERS",
    to: "/members" as const,
    desc: "Meet the people behind The Hand.",
    ocid: "home.members.card",
  },
  {
    label: "UPDATES",
    to: "/updates" as const,
    desc: "News, announcements, and new releases.",
    ocid: "home.updates.card",
  },
];

export function HomePage() {
  const navigate = useNavigate();

  return (
    <div className="pt-20">
      <section className="pt-32 pb-16 px-6 max-w-5xl mx-auto">
        <h1
          className="glitch text-6xl md:text-8xl font-bold tracking-tighter uppercase mb-6"
          data-text="THE HAND"
        >
          THE HAND
        </h1>
        <p
          className="text-sm md:text-base max-w-lg leading-relaxed mb-8"
          style={{ color: "oklch(var(--muted-foreground))" }}
        >
          {theBand.tagline}
        </p>
        <hr className="border-b border-border" />
      </section>

      <section className="px-6 max-w-5xl mx-auto pb-24">
        <div className="section-title mb-6">EXPLORE</div>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          {quickLinks.map((link) => (
            <div
              key={link.label}
              className="archive-card flex flex-col justify-between min-h-[160px]"
              data-ocid={link.ocid}
            >
              <div>
                <div className="section-title text-xs mb-2">{link.label}</div>
                <p
                  className="text-xs leading-relaxed"
                  style={{ color: "oklch(var(--muted-foreground))" }}
                >
                  {link.desc}
                </p>
              </div>
              <button
                type="button"
                className="nav-link text-xs uppercase tracking-widest mt-4 bg-transparent border-0 p-0 cursor-pointer text-left"
                onClick={() => navigate({ to: link.to })}
                data-ocid={`${link.ocid.split(".")[1]}.primary_button`}
              >
                → VIEW
              </button>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}
