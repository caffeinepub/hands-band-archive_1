import { useNavigate, useParams } from "@tanstack/react-router";
import { bands, shows } from "../data";

export function ShowPage() {
  const { id } = useParams({ strict: false }) as { id: string };
  const navigate = useNavigate();
  const show = shows.find((s) => s.id === id);

  if (!show) {
    return (
      <div className="pt-20 px-6 max-w-5xl mx-auto pb-20">
        <div
          className="pt-12 text-sm uppercase tracking-widest"
          style={{ color: "oklch(var(--muted-foreground))" }}
        >
          SHOW NOT FOUND
        </div>
      </div>
    );
  }

  const band = bands.find((b) => b.id === show.bandId);

  return (
    <div className="pt-20 px-6 max-w-5xl mx-auto pb-20">
      <div className="pt-12">
        <button
          type="button"
          className="nav-link cursor-pointer bg-transparent border-0 p-0 mb-8 block"
          onClick={() => navigate({ to: "/archive" })}
          data-ocid="show.link"
        >
          ← ARCHIVE
        </button>

        <div
          className="text-3xl md:text-5xl font-bold tracking-tighter mb-2"
          style={{ color: "oklch(var(--muted-foreground))" }}
        >
          {show.date}
        </div>

        <h1
          className="glitch text-4xl md:text-6xl font-bold tracking-tighter uppercase mb-6"
          data-text={show.bandName}
        >
          {show.bandName}
        </h1>

        <div className="flex flex-wrap gap-4 mb-6">
          <span
            className="text-sm"
            style={{ color: "oklch(var(--muted-foreground))" }}
          >
            {show.venue}
          </span>
          <span
            className="text-sm"
            style={{ color: "oklch(var(--muted-foreground))" }}
          >
            {show.city}
          </span>
        </div>

        {show.notes && (
          <p
            className="text-sm leading-relaxed mb-8 max-w-2xl"
            style={{ color: "oklch(var(--muted-foreground))" }}
          >
            {show.notes}
          </p>
        )}

        {show.setlist.length > 0 && (
          <div className="mb-8">
            <div className="section-title">SETLIST</div>
            <ol className="text-sm space-y-1">
              {show.setlist.map((track) => (
                <li key={track} className="flex gap-3">
                  <span style={{ color: "oklch(var(--muted-foreground))" }}>
                    {String(show.setlist.indexOf(track) + 1).padStart(2, "0")}
                  </span>
                  <span>{track}</span>
                </li>
              ))}
            </ol>
          </div>
        )}

        {band && (
          <button
            type="button"
            className="nav-link cursor-pointer bg-transparent border-0 p-0"
            onClick={() =>
              navigate({ to: "/bands/$slug", params: { slug: band.slug } })
            }
            data-ocid="band.link"
          >
            VIEW {band.name} PROFILE →
          </button>
        )}
      </div>
    </div>
  );
}
