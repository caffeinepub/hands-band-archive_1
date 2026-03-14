import { musicReleases } from "../data";

const YOUTUBE_EMBED = "https://www.youtube.com/embed/YE6fTTwyDTc";
const YOUTUBE_URL = "https://youtu.be/YE6fTTwyDTc?si=AAhPR_nsovovDHUP";

export function MusicPage() {
  return (
    <div className="pt-20 px-6 max-w-4xl mx-auto pb-24">
      <section className="pt-16 pb-8">
        <div className="section-title mb-4">MUSIC</div>
        <p
          className="text-sm mb-6"
          style={{ color: "oklch(var(--muted-foreground))" }}
        >
          Songs, albums, and demos from The Hand. More to come.
        </p>
        <hr className="border-border mb-12" />
      </section>

      {/* YouTube Video Embed */}
      <section className="mb-16">
        <div
          className="text-xs uppercase tracking-widest text-white/40 mb-4"
          style={{ letterSpacing: "0.25em" }}
        >
          LATEST VIDEO
        </div>
        <div
          className="relative w-full border border-white/20"
          style={{ paddingBottom: "56.25%", height: 0, overflow: "hidden" }}
          data-ocid="music.video.panel"
        >
          <iframe
            src={YOUTUBE_EMBED}
            title="The Hand — YouTube"
            allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
            allowFullScreen
            style={{
              position: "absolute",
              top: 0,
              left: 0,
              width: "100%",
              height: "100%",
              border: 0,
              background: "#000",
            }}
          />
        </div>
        <div className="mt-3 flex justify-end">
          <a
            href={YOUTUBE_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="text-xs uppercase tracking-widest no-underline transition-colors"
            style={{
              color: "oklch(0.75 0.18 28)",
              fontFamily: "'JetBrains Mono', monospace",
            }}
            data-ocid="music.youtube.link"
          >
            WATCH ON YOUTUBE →
          </a>
        </div>
      </section>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
        {musicReleases.map((release, i) => (
          <div
            key={release.id}
            className="archive-card flex flex-col justify-between min-h-[160px]"
            data-ocid={`music.release.card.${i + 1}`}
          >
            <div>
              <div className="flex items-center gap-2 mb-3">
                <span
                  className="text-xs uppercase tracking-widest px-2 py-0.5 border border-white/20"
                  style={{ color: "oklch(var(--muted-foreground))" }}
                >
                  {release.type}
                </span>
                <span
                  className="text-xs"
                  style={{ color: "oklch(var(--muted-foreground))" }}
                >
                  {release.year}
                </span>
              </div>
              <h3
                className="text-lg font-bold uppercase tracking-tight mb-2"
                style={{ fontFamily: "'JetBrains Mono', monospace" }}
              >
                {release.title}
              </h3>
              {release.tracks !== null && (
                <p
                  className="text-xs"
                  style={{ color: "oklch(var(--muted-foreground))" }}
                >
                  {release.tracks} track{release.tracks !== 1 ? "s" : ""}
                </p>
              )}
            </div>
            <div className="mt-4">
              <span
                className="text-xs uppercase tracking-widest px-2 py-1"
                style={{
                  color:
                    release.status === "upcoming"
                      ? "oklch(0.75 0.18 28)"
                      : "oklch(0.9 0 0)",
                  border:
                    release.status === "upcoming"
                      ? "1px solid oklch(0.75 0.18 28 / 0.5)"
                      : "1px solid oklch(0.9 0 0 / 0.4)",
                }}
              >
                {release.status === "upcoming" ? "UPCOMING" : "RELEASED"}
              </span>
            </div>
          </div>
        ))}

        {/* Placeholder card */}
        <div
          className="flex flex-col items-center justify-center min-h-[160px] border border-dashed border-white/15"
          style={{ padding: "1.5rem" }}
        >
          <p
            className="text-xs tracking-widest uppercase text-center"
            style={{ color: "oklch(var(--muted-foreground) / 0.4)" }}
          >
            More coming soon
          </p>
        </div>
      </div>
    </div>
  );
}
