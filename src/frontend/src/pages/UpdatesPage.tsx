import { updates } from "../data";

export function UpdatesPage() {
  return (
    <div className="pt-20 px-6 max-w-3xl mx-auto pb-24">
      <section className="pt-16 pb-8">
        <div className="section-title mb-4">UPDATES</div>
        <hr className="border-border mb-12" />
      </section>

      <div className="flex flex-col">
        {updates.map((update, i) => (
          <div key={update.id}>
            <article className="py-8" data-ocid={`updates.item.${i + 1}`}>
              <time
                className="text-xs tracking-widest uppercase block mb-2"
                style={{
                  color: "oklch(var(--muted-foreground) / 0.5)",
                  fontFamily: "'JetBrains Mono', monospace",
                }}
              >
                {update.date}
              </time>
              <h2
                className="text-lg font-bold uppercase tracking-tight mb-3"
                style={{ fontFamily: "'JetBrains Mono', monospace" }}
              >
                {update.title}
              </h2>
              <p
                className="text-sm leading-loose"
                style={{ color: "oklch(var(--muted-foreground))" }}
              >
                {update.body}
              </p>
            </article>
            {i < updates.length - 1 && <hr className="border-border" />}
          </div>
        ))}
      </div>
    </div>
  );
}
