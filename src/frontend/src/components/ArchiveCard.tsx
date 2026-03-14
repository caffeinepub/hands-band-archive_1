const COLOR_MAP: Record<string, string> = {
  "band-yellow": "oklch(0.85 0.12 85)",
  "band-pink": "oklch(0.80 0.06 10)",
  "band-blue": "oklch(0.65 0.08 240)",
  "band-red": "oklch(0.55 0.18 20)",
};

const STATUS_COLOR: Record<string, string> = {
  active: "oklch(0.65 0.08 240)",
  dormant: "oklch(0.85 0.12 85)",
  disbanded: "oklch(0.52 0.005 60)",
};

interface ArchiveCardProps {
  id: string;
  name: string;
  genres: string[];
  location: string;
  status: string;
  color: string;
  onClick?: () => void;
  ocid?: string;
}

export function ArchiveCard({
  name,
  genres,
  location,
  status,
  color,
  onClick,
  ocid,
}: ArchiveCardProps) {
  const borderColor = COLOR_MAP[color] ?? "oklch(var(--border))";
  const statusColor = STATUS_COLOR[status] ?? "oklch(var(--muted-foreground))";

  return (
    <div
      className="archive-card"
      style={{ borderLeft: `2px solid ${borderColor}` }}
      onClick={onClick}
      onKeyDown={(e) => {
        if (e.key === "Enter" || e.key === " ") onClick?.();
      }}
      role={onClick ? "button" : undefined}
      tabIndex={onClick ? 0 : undefined}
      data-ocid={ocid ?? "archive.card"}
    >
      <div className="flex items-start justify-between mb-2">
        <span className="uppercase font-bold text-base tracking-wide">
          {name}
        </span>
        <span
          className="text-xs uppercase tracking-widest ml-2 shrink-0"
          style={{ color: statusColor }}
        >
          {status}
        </span>
      </div>
      <div className="flex flex-wrap gap-1 mb-3">
        {genres.map((g) => (
          <span key={g} className="tag">
            {g}
          </span>
        ))}
      </div>
      <span
        className="text-xs"
        style={{ color: "oklch(var(--muted-foreground))" }}
      >
        {location}
      </span>
    </div>
  );
}
