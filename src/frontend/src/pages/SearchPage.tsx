import { useNavigate } from "@tanstack/react-router";
import { useMemo, useState } from "react";
import { ArchiveCard } from "../components/ArchiveCard";
import { BlogCard } from "../components/BlogCard";
import { ShowCard } from "../components/ShowCard";
import { bands, posts, shows } from "../data";

export function SearchPage() {
  const navigate = useNavigate();
  const [query, setQuery] = useState("");

  const q = query.toLowerCase().trim();

  const results = useMemo(() => {
    if (!q) return { bands: [], shows: [], posts: [] };
    return {
      bands: bands.filter(
        (b) =>
          b.name.toLowerCase().includes(q) ||
          b.genres.some((g) => g.includes(q)) ||
          b.location.toLowerCase().includes(q),
      ),
      shows: shows.filter(
        (s) =>
          s.bandName.toLowerCase().includes(q) ||
          s.venue.toLowerCase().includes(q) ||
          s.city.toLowerCase().includes(q),
      ),
      posts: posts.filter(
        (p) =>
          p.title.toLowerCase().includes(q) ||
          p.excerpt.toLowerCase().includes(q) ||
          p.tags.some((t) => t.includes(q)),
      ),
    };
  }, [q]);

  const hasResults =
    results.bands.length > 0 ||
    results.shows.length > 0 ||
    results.posts.length > 0;

  return (
    <div className="pt-20 px-6 max-w-5xl mx-auto pb-20">
      <div className="pt-12 mb-8">
        <div className="section-title">SEARCH ARCHIVE</div>
      </div>

      <input
        type="text"
        value={query}
        onChange={(e) => setQuery(e.target.value)}
        placeholder="SEARCH ARCHIVE_"
        className="w-full bg-transparent border-b text-sm uppercase tracking-widest placeholder:text-muted-foreground outline-none pb-2 mb-12"
        style={{
          color: "oklch(var(--foreground))",
          borderColor: "oklch(var(--border))",
        }}
        data-ocid="search.search_input"
      />

      {q && !hasResults && (
        <div
          className="text-sm uppercase tracking-widest text-center py-20"
          style={{ color: "oklch(var(--muted-foreground))" }}
          data-ocid="search.empty_state"
        >
          NO RESULTS FOUND
        </div>
      )}

      {results.bands.length > 0 && (
        <section className="mb-12">
          <div className="section-title">BANDS [{results.bands.length}]</div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {results.bands.map((band, i) => (
              <ArchiveCard
                key={band.id}
                {...band}
                ocid={`archive.card.${i + 1}`}
                onClick={() =>
                  navigate({ to: "/bands/$slug", params: { slug: band.slug } })
                }
              />
            ))}
          </div>
        </section>
      )}

      {results.shows.length > 0 && (
        <section className="mb-12">
          <div className="section-title">SHOWS [{results.shows.length}]</div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {results.shows.map((show, i) => (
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
        </section>
      )}

      {results.posts.length > 0 && (
        <section className="mb-12">
          <div className="section-title">BLOG [{results.posts.length}]</div>
          <div className="flex flex-col gap-4 max-w-3xl">
            {results.posts.map((post, i) => (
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
        </section>
      )}
    </div>
  );
}
