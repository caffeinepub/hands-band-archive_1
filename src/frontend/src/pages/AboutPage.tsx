import { theBand } from "../data";

export function AboutPage() {
  return (
    <div
      className="pt-20 px-6 max-w-3xl mx-auto pb-24"
      data-ocid="about.section"
    >
      <section className="pt-16 pb-8">
        <div className="section-title mb-4">ABOUT THE BAND</div>
        <h1
          className="glitch text-5xl md:text-7xl font-bold tracking-tighter uppercase mb-8"
          data-text="THE HAND"
        >
          THE HAND
        </h1>
        <hr className="border-border mb-12" />
      </section>

      <section className="mb-12">
        <div className="section-title mb-3">WHO WE ARE</div>
        <p
          className="text-sm leading-loose"
          style={{ color: "oklch(var(--muted-foreground))" }}
        >
          The Hand is a personal band project representing its members, their
          music, and their creative collaboration. Formed in Brooklyn in 2018.
        </p>
      </section>

      <section className="mb-12">
        <div className="section-title mb-3">THE SOUND</div>
        <p
          className="text-sm leading-loose"
          style={{ color: "oklch(var(--muted-foreground))" }}
        >
          Dissonant guitar work layered over motorik rhythms. Post-punk
          structures pulled apart and reassembled. The Hand carve out a singular
          sound that resists easy categorization.
        </p>
      </section>

      <section className="mb-12">
        <div className="section-title mb-3">THE VISION</div>
        <p
          className="text-sm leading-loose"
          style={{ color: "oklch(var(--muted-foreground))" }}
        >
          This site is the official record of The Hand — a living document of
          members, music, shows, and creative work. It grows as the band grows.
        </p>
      </section>

      <div className="flex flex-wrap gap-2 mt-8">
        {theBand.genres.map((genre) => (
          <span
            key={genre}
            className="text-xs uppercase tracking-widest px-3 py-1 border border-white/20"
            style={{ color: "oklch(var(--muted-foreground))" }}
          >
            {genre}
          </span>
        ))}
      </div>
    </div>
  );
}
