interface BlogCardProps {
  title: string;
  date: string;
  excerpt: string;
  tags: string[];
  slug: string;
  ocid?: string;
  onClick?: () => void;
}

export function BlogCard({
  title,
  date,
  excerpt,
  tags,
  ocid,
  onClick,
}: BlogCardProps) {
  return (
    <div
      className="archive-card"
      data-ocid={ocid ?? "blog.card"}
      onClick={onClick}
      onKeyDown={(e) => {
        if (e.key === "Enter" || e.key === " ") onClick?.();
      }}
      role={onClick ? "button" : undefined}
      tabIndex={onClick ? 0 : undefined}
    >
      <div className="uppercase font-bold tracking-wide mb-1">{title}</div>
      <div
        className="text-xs mb-2"
        style={{ color: "oklch(var(--muted-foreground))" }}
      >
        {date}
      </div>
      <div className="text-sm mb-3 opacity-70">{excerpt}</div>
      <div className="flex flex-wrap gap-1">
        {tags.map((t) => (
          <span key={t} className="tag">
            {t}
          </span>
        ))}
      </div>
    </div>
  );
}
