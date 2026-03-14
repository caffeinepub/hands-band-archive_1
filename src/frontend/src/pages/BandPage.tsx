import { useNavigate, useParams } from "@tanstack/react-router";
import { BlogCard } from "../components/BlogCard";
import { ShowCard } from "../components/ShowCard";
import { bands, posts, shows } from "../data";

export function BandPage() {
  const { slug } = useParams({ strict: false }) as { slug: string };
  const navigate = useNavigate();
  const band = bands.find((b) => b.slug === slug);

  if (!band) {
    return (
      <div className="pt-20 px-6 max-w-5xl mx-auto pb-20">
        <div
          className="pt-12 text-sm uppercase tracking-widest"
          style={{ color: "oklch(var(--muted-foreground))" }}
        >
          BAND NOT FOUND
        </div>
      </div>
    );
  }

  const bandShows = shows.filter((s) => s.bandId === band.id);
  const bandPosts = posts.filter((p) => p.bandId === band.id);

  return (
    <div className="pt-20 px-6 max-w-5xl mx-auto pb-20">
      <div className="pt-12">
        <button
          type="button"
          className="nav-link cursor-pointer bg-transparent border-0 p-0 mb-8 block"
          onClick={() => navigate({ to: "/archive" })}
          data-ocid="band.link"
        >
          ← ARCHIVE
        </button>

        <h1
          className="glitch text-4xl md:text-6xl font-bold tracking-tighter uppercase mb-6"
          data-text={band.name}
        >
          {band.name}
        </h1>

        <div className="flex flex-wrap items-center gap-4 mb-6">
          <span
            className="text-xs"
            style={{ color: "oklch(var(--muted-foreground))" }}
          >
            FORMED {band.formed}
          </span>
          <span
            className="text-xs"
            style={{ color: "oklch(var(--muted-foreground))" }}
          >
            {band.location}
          </span>
          <span
            className="text-xs uppercase tracking-widest"
            style={{
              color:
                band.status === "active"
                  ? "oklch(0.65 0.08 240)"
                  : band.status === "dormant"
                    ? "oklch(0.85 0.12 85)"
                    : "oklch(0.52 0.005 60)",
            }}
          >
            {band.status}
          </span>
          {band.genres.map((g) => (
            <span key={g} className="tag">
              {g}
            </span>
          ))}
        </div>

        <p
          className="text-sm leading-relaxed mb-8 max-w-2xl"
          style={{ color: "oklch(var(--muted-foreground))" }}
        >
          {band.description}
        </p>

        {"address" in band && band.address && (
          <div className="mb-6">
            <div className="section-title">CONTACT & LOCATION</div>
            <p
              className="text-xs"
              style={{ color: "oklch(var(--muted-foreground))" }}
            >
              {band.address}
            </p>
            {"email" in band && band.email && (
              <p
                className="text-xs mt-1"
                style={{ color: "oklch(var(--muted-foreground))" }}
              >
                {band.email as string}
              </p>
            )}
          </div>
        )}

        <div className="mb-12">
          <div className="section-title">MEMBERS</div>
          <div className="flex flex-wrap gap-3">
            {band.members.map((m) => (
              <span key={m} className="tag">
                {m}
              </span>
            ))}
          </div>
        </div>

        {bandShows.length > 0 && (
          <div className="mb-12">
            <div className="section-title">SHOWS [{bandShows.length}]</div>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {bandShows.map((show, i) => (
                <ShowCard
                  key={show.id}
                  {...show}
                  ocid={`show.card.${i + 1}`}
                  onClick={() =>
                    navigate({ to: "/shows/$id", params: { id: show.id } })
                  }
                />
              ))}
            </div>
          </div>
        )}

        {bandPosts.length > 0 && (
          <div className="mb-12">
            <div className="section-title">FROM THE ARCHIVE</div>
            <div className="flex flex-col gap-4 max-w-3xl">
              {bandPosts.map((post, i) => (
                <BlogCard
                  key={post.id}
                  {...post}
                  ocid={`blog.card.${i + 1}`}
                  onClick={() =>
                    navigate({ to: "/blog/$slug", params: { slug: post.slug } })
                  }
                />
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
