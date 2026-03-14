import { useNavigate } from "@tanstack/react-router";
import { useState } from "react";
import { BlogCard } from "../components/BlogCard";
import { posts } from "../data";

const ALL_TAGS = Array.from(new Set(posts.flatMap((p) => p.tags))).sort();

export function BlogPage() {
  const navigate = useNavigate();
  const [tagFilter, setTagFilter] = useState<string>("all");

  const filtered =
    tagFilter === "all"
      ? posts
      : posts.filter((p) => p.tags.includes(tagFilter));

  return (
    <div className="pt-20 px-6 max-w-5xl mx-auto pb-20">
      <div className="pt-12 mb-8">
        <div className="section-title">ARCHIVE — BLOG [{posts.length}]</div>
      </div>

      <div className="flex flex-wrap gap-2 mb-8">
        <button
          type="button"
          className="tag cursor-pointer bg-transparent border-0"
          onClick={() => setTagFilter("all")}
          data-ocid="archive.filter.tab"
          style={
            tagFilter === "all"
              ? {
                  borderColor: "oklch(var(--foreground))",
                  color: "oklch(var(--foreground))",
                }
              : {}
          }
        >
          ALL
        </button>
        {ALL_TAGS.map((t) => (
          <button
            key={t}
            type="button"
            className="tag cursor-pointer bg-transparent border-0"
            onClick={() => setTagFilter(t)}
            data-ocid="archive.filter.tab"
            style={
              tagFilter === t
                ? {
                    borderColor: "oklch(var(--foreground))",
                    color: "oklch(var(--foreground))",
                  }
                : {}
            }
          >
            {t}
          </button>
        ))}
      </div>

      <div className="flex flex-col gap-4 max-w-3xl mx-auto">
        {filtered.map((post, i) => (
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
  );
}
