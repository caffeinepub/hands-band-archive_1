import { members } from "../data";

export function MembersPage() {
  return (
    <div className="pt-20 px-6 max-w-4xl mx-auto pb-24">
      <section className="pt-16 pb-8">
        <div className="section-title mb-4">MEMBERS</div>
        <hr className="border-border mb-12" />
      </section>

      <div className="flex flex-col gap-12">
        {members.map((member, i) => (
          <div
            key={member.id}
            className="archive-card grid grid-cols-1 md:grid-cols-[200px_1fr] gap-8"
            data-ocid={`members.${member.id}.card`}
          >
            {/* Mugshot column */}
            <div className="flex flex-col items-start gap-2">
              <div
                className="border-2 border-white/80 overflow-hidden"
                style={{ filter: "grayscale(0.4) contrast(1.05)" }}
              >
                <img
                  src={member.photo}
                  alt={`${member.name} — band portrait`}
                  className="w-full block"
                  style={{ maxWidth: "200px" }}
                />
              </div>
              <div
                className="text-xs tracking-widest uppercase"
                style={{
                  color: "oklch(var(--muted-foreground))",
                  fontFamily: "'JetBrains Mono', monospace",
                  letterSpacing: "0.15em",
                }}
              >
                ID: {`${member.id.toUpperCase().replace(/-/g, "-")}`}-
                {String(i + 1).padStart(3, "0")} /{" "}
                {member.role
                  .toUpperCase()
                  .replace(" / ", "-")
                  .replace(" ", "-")}
              </div>
            </div>

            {/* Info column */}
            <div className="flex flex-col justify-center">
              <h2
                className="text-3xl md:text-4xl font-bold tracking-tight uppercase mb-2"
                style={{ fontFamily: "'JetBrains Mono', monospace" }}
              >
                {member.name}
              </h2>
              <div className="flex items-center gap-3 mb-4">
                <span
                  className="text-xs uppercase tracking-widest px-2 py-1 border border-white/30"
                  style={{ color: "oklch(var(--muted-foreground))" }}
                >
                  {member.role}
                </span>
                <span
                  className="text-xs uppercase tracking-widest px-2 py-1 border"
                  style={{
                    borderColor: "oklch(0.75 0.18 28 / 0.5)",
                    color: "oklch(0.75 0.18 28)",
                  }}
                >
                  ACTIVE
                </span>
              </div>
              <p
                className="text-sm leading-loose"
                style={{ color: "oklch(var(--muted-foreground))" }}
              >
                {member.bio}
              </p>
            </div>
          </div>
        ))}
      </div>

      <p
        className="text-xs mt-12 tracking-widest uppercase"
        style={{ color: "oklch(var(--muted-foreground) / 0.5)" }}
      >
        More members to be added.
      </p>
    </div>
  );
}
