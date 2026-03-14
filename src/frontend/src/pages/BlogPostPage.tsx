import { useNavigate, useParams } from "@tanstack/react-router";
import { bands, posts } from "../data";

export function BlogPostPage() {
  const { slug } = useParams({ strict: false }) as { slug: string };
  const navigate = useNavigate();
  const post = posts.find((p) => p.slug === slug);

  if (!post) {
    return (
      <div className="pt-20 px-6 max-w-5xl mx-auto pb-20">
        <div
          className="pt-12 text-sm uppercase tracking-widest"
          style={{ color: "oklch(var(--muted-foreground))" }}
        >
          POST NOT FOUND
        </div>
      </div>
    );
  }

  const relatedBand = post.bandId
    ? bands.find((b) => b.id === post.bandId)
    : null;

  return (
    <div className="pt-20 px-6 max-w-5xl mx-auto pb-20">
      <div className="pt-12">
        <button
          type="button"
          className="nav-link cursor-pointer bg-transparent border-0 p-0 mb-8 block"
          onClick={() => navigate({ to: "/blog" })}
          data-ocid="blog.link"
        >
          ← BLOG
        </button>

        <h1 className="text-2xl md:text-4xl font-bold tracking-tight uppercase mb-4">
          {post.title}
        </h1>

        <div className="flex flex-wrap items-center gap-4 mb-8">
          <span
            className="text-xs"
            style={{ color: "oklch(var(--muted-foreground))" }}
          >
            {post.date}
          </span>
          {post.tags.map((t) => (
            <span key={t} className="tag">
              {t}
            </span>
          ))}
        </div>

        <div
          className="text-sm leading-relaxed max-w-2xl whitespace-pre-line mb-10"
          style={{ color: "oklch(var(--muted-foreground))" }}
        >
          {post.content}
        </div>

        {relatedBand && (
          <button
            type="button"
            className="nav-link cursor-pointer bg-transparent border-0 p-0"
            onClick={() =>
              navigate({
                to: "/bands/$slug",
                params: { slug: relatedBand.slug },
              })
            }
            data-ocid="band.link"
          >
            VIEW {relatedBand.name} PROFILE →
          </button>
        )}
      </div>
    </div>
  );
}
