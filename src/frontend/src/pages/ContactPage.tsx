import { theBand } from "../data";

const YOUTUBE_URL = "https://youtu.be/YE6fTTwyDTc?si=9HTRD4pL2wnimWfz";

export function ContactPage() {
  return (
    <div className="pt-20 px-6 max-w-2xl mx-auto pb-24">
      <section className="pt-16 pb-8">
        <div className="section-title mb-4">CONTACT & SOCIALS</div>
        <hr className="border-border mb-12" />
      </section>

      <div className="flex flex-col gap-8">
        {/* Email */}
        <div>
          <div className="section-title text-xs mb-3">EMAIL</div>
          <a
            href={`mailto:${theBand.email}`}
            className="nav-link text-sm"
            data-ocid="contact.email.link"
          >
            {theBand.email}
          </a>
        </div>

        {/* Location */}
        <div>
          <div className="section-title text-xs mb-3">LOCATION</div>
          <p
            className="text-sm"
            style={{ color: "oklch(var(--muted-foreground))" }}
          >
            {theBand.address}
          </p>
        </div>

        {/* Socials */}
        <div>
          <div className="section-title text-xs mb-3">SOCIALS</div>
          <div className="flex flex-col gap-3">
            <a
              href={YOUTUBE_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="nav-link text-sm uppercase tracking-widest flex items-center gap-2"
              data-ocid="contact.youtube.link"
            >
              YOUTUBE →
            </a>
            <span
              className="nav-link text-sm uppercase tracking-widest flex items-center gap-2 cursor-default"
              data-ocid="contact.instagram.link"
              style={{ opacity: 0.4 }}
            >
              INSTAGRAM (coming soon)
            </span>
            <span
              className="nav-link text-sm uppercase tracking-widest flex items-center gap-2 cursor-default"
              data-ocid="contact.bandcamp.link"
              style={{ opacity: 0.4 }}
            >
              BANDCAMP (coming soon)
            </span>
          </div>
        </div>

        <p
          className="text-xs tracking-widest uppercase"
          style={{ color: "oklch(var(--muted-foreground) / 0.5)" }}
        >
          Booking and press inquiries via email.
        </p>
      </div>
    </div>
  );
}
