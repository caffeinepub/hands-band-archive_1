import { useNavigate } from "@tanstack/react-router";
import { useState } from "react";
import { ArchiveCard } from "../components/ArchiveCard";
import { bands } from "../data";

const ALL_GENRES = Array.from(new Set(bands.flatMap((b) => b.genres))).sort();
const STATUSES = ["all", "active", "dormant", "disbanded"];

export function ArchivePage() {
  const navigate = useNavigate();
  const [genreFilter, setGenreFilter] = useState<string>("all");
  const [statusFilter, setStatusFilter] = useState<string>("all");

  const filtered = bands.filter((b) => {
    const genreMatch = genreFilter === "all" || b.genres.includes(genreFilter);
    const statusMatch = statusFilter === "all" || b.status === statusFilter;
    return genreMatch && statusMatch;
  });

  return (
    <div className="pt-20 px-6 max-w-5xl mx-auto pb-20">
      <div className="pt-12 mb-8">
        <div className="section-title">BANDS — ARCHIVE [{bands.length}]</div>
      </div>

      <div className="flex flex-wrap gap-2 mb-4">
        <button
          type="button"
          className="tag cursor-pointer bg-transparent border-0"
          onClick={() => setGenreFilter("all")}
          data-ocid="archive.filter.tab"
          style={
            genreFilter === "all"
              ? {
                  borderColor: "oklch(var(--foreground))",
                  color: "oklch(var(--foreground))",
                }
              : {}
          }
        >
          ALL
        </button>
        {ALL_GENRES.map((g) => (
          <button
            key={g}
            type="button"
            className="tag cursor-pointer bg-transparent border-0"
            onClick={() => setGenreFilter(g)}
            data-ocid="archive.filter.tab"
            style={
              genreFilter === g
                ? {
                    borderColor: "oklch(var(--foreground))",
                    color: "oklch(var(--foreground))",
                  }
                : {}
            }
          >
            {g}
          </button>
        ))}
      </div>

      <div className="flex flex-wrap gap-2 mb-8">
        {STATUSES.map((s) => (
          <button
            key={s}
            type="button"
            className="tag cursor-pointer bg-transparent border-0"
            onClick={() => setStatusFilter(s)}
            data-ocid="archive.filter.tab"
            style={
              statusFilter === s
                ? {
                    borderColor: "oklch(var(--foreground))",
                    color: "oklch(var(--foreground))",
                  }
                : {}
            }
          >
            {s}
          </button>
        ))}
      </div>

      {filtered.length === 0 ? (
        <div
          className="text-sm uppercase tracking-widest text-center py-20"
          style={{ color: "oklch(var(--muted-foreground))" }}
          data-ocid="archive.empty_state"
        >
          NO RESULTS FOUND
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {filtered.map((band, i) => (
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
      )}
    </div>
  );
}
