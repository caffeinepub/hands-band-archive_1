import { useNavigate } from "@tanstack/react-router";
import { ArchiveCard } from "../components/ArchiveCard";
import { BlogCard } from "../components/BlogCard";
import { ShowCard } from "../components/ShowCard";
import { bands, posts, shows } from "../data";

export function HomePage() {
  const navigate = useNavigate();

  return (
    <div className="pt-20">
      <section className="pt-32 pb-20 px-6 max-w-5xl mx-auto">
        <h1
          className="glitch text-5xl md:text-7xl font-bold tracking-tighter uppercase mb-4"
          data-text="THE HAND"
        >
          THE HAND
        </h1>
        <div
          className="text-2xl md:text-3xl uppercase tracking-widest"
          style={{ color: "oklch(var(--muted-foreground))" }}
        >
          — ARCHIVE
        </div>
        <p
          className="text-sm mt-4 max-w-sm leading-relaxed"
          style={{ color: "oklch(var(--muted-foreground))" }}
        >
          The digital archive of the underground. Evidence collected. Ongoing
          investigation.
        </p>
        <hr className="border-b border-border mt-8" />
      </section>

      <section className="px-6 max-w-5xl mx-auto mt-16">
        <div className="section-title">BANDS [RECENTLY ADDED]</div>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {bands.slice(0, 3).map((band, i) => (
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
        <div className="mt-6">
          <button
            type="button"
            className="nav-link cursor-pointer bg-transparent border-0 p-0"
            onClick={() => navigate({ to: "/archive" })}
            data-ocid="archive.primary_button"
          >
            VIEW ALL →
          </button>
        </div>
      </section>

      <section className="px-6 max-w-5xl mx-auto mt-16">
        <div className="section-title">RECENT SHOWS</div>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {shows.slice(0, 4).map((show, i) => (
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

      <section className="px-6 max-w-5xl mx-auto mt-16 pb-20">
        <div className="section-title">FROM THE ARCHIVE</div>
        <div className="flex flex-col gap-4 max-w-3xl">
          {posts.map((post, i) => (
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
        <div className="mt-6">
          <button
            type="button"
            className="nav-link cursor-pointer bg-transparent border-0 p-0"
            onClick={() => navigate({ to: "/blog" })}
            data-ocid="blog.primary_button"
          >
            VIEW ALL →
          </button>
        </div>
      </section>
    </div>
  );
}
