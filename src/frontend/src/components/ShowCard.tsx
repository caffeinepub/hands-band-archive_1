interface ShowCardProps {
  date: string;
  bandName: string;
  venue: string;
  city: string;
  notes: string;
  ocid?: string;
  onClick?: () => void;
}

export function ShowCard({
  date,
  bandName,
  venue,
  city,
  notes,
  ocid,
  onClick,
}: ShowCardProps) {
  return (
    <div
      className="archive-card"
      data-ocid={ocid ?? "show.card"}
      onClick={onClick}
      onKeyDown={(e) => {
        if (e.key === "Enter" || e.key === " ") onClick?.();
      }}
      role={onClick ? "button" : undefined}
      tabIndex={onClick ? 0 : undefined}
    >
      <div
        className="text-xs mb-1"
        style={{ color: "oklch(var(--muted-foreground))" }}
      >
        {date}
      </div>
      <div className="uppercase font-bold mb-1 tracking-wide">{bandName}</div>
      <div
        className="text-xs mb-2"
        style={{ color: "oklch(var(--muted-foreground))" }}
      >
        {venue} / {city}
      </div>
      {notes && <div className="text-sm opacity-70">{notes}</div>}
    </div>
  );
}
