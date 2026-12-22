import { ArrowDownRight, ArrowUpRight, Mail, MapPin } from "lucide-react";
import { profile, siteConfig } from "../data/portfolioData";
import { SmartImage } from "./SmartImage";
import { useScrollParallax } from "../hooks/useScrollReveal";

export function Hero() {
  const portraitRef = useScrollParallax(16);

  const handleMagneticMove = (event) => {
    if (
      event.pointerType === "touch" ||
      window.matchMedia("(prefers-reduced-motion: reduce)").matches
    ) {
      return;
    }

    const bounds = event.currentTarget.getBoundingClientRect();
    const offsetX = (event.clientX - bounds.left - bounds.width / 2) * 0.14;
    const offsetY = (event.clientY - bounds.top - bounds.height / 2) * 0.14;
    const x = Math.max(-5, Math.min(5, offsetX));
    const y = Math.max(-5, Math.min(5, offsetY));
    event.currentTarget.style.setProperty("--magnetic-x", `${x.toFixed(1)}px`);
    event.currentTarget.style.setProperty("--magnetic-y", `${y.toFixed(1)}px`);
  };

  const resetMagneticPosition = (event) => {
    event.currentTarget.style.setProperty("--magnetic-x", "0px");
    event.currentTarget.style.setProperty("--magnetic-y", "0px");
  };

  return (
    <section
      id="top"
      className="relative overflow-hidden py-14 sm:py-20 lg:py-24"
    >
      {/* Latar aksen halus */}
      <div
        className="pointer-events-none absolute inset-0 dot-backdrop opacity-55"
        aria-hidden="true"
      />
      <div
        className="pointer-events-none absolute -top-24 right-1/4 h-72 w-72 rounded-full blur-xl"
        style={{ backgroundColor: "var(--accent-soft)" }}
        aria-hidden="true"
      />

      <div className="relative mx-auto max-w-6xl px-5 sm:px-8">
        <div className="grid items-center gap-10 lg:grid-cols-12 lg:gap-14">
          {/* Kolom teks */}
          <div className="lg:col-span-7">
            <div
              className="hero-stagger inline-flex items-center gap-2 rounded-full border px-3.5 py-1.5 text-xs font-medium"
              style={{
                "--stagger-delay": "0ms",
                backgroundColor: "var(--bg-elevated)",
                borderColor: "var(--border)",
                color: "var(--text-muted)",
              }}
            >
              <span
                className="h-2 w-2 rounded-full"
                style={{ backgroundColor: "var(--accent)" }}
              />
              <span>{profile.availability}</span>
            </div>

            <h1
              className="mt-6 text-[clamp(2rem,7vw,3.25rem)] font-semibold tracking-tight leading-[1.12]"
              style={{ color: "var(--text)" }}
            >
              <span
                className="hero-stagger block"
                style={{ "--stagger-delay": "70ms" }}
              >
                Halo, saya {profile.shortName}.
              </span>
              <span
                className="hero-stagger mt-1.5 block font-medium"
                style={{
                  "--stagger-delay": "140ms",
                  color: "var(--text-muted)",
                }}
              >
                {profile.headline}
              </span>
            </h1>

            <p
              className="hero-stagger mt-5 max-w-xl text-[15px] leading-relaxed sm:text-base"
              style={{
                "--stagger-delay": "210ms",
                color: "var(--text-muted)",
              }}
            >
              {profile.summary}
            </p>

            {/* CTA */}
            <div
              className="hero-stagger mt-8 flex flex-wrap items-center gap-3"
              style={{ "--stagger-delay": "280ms" }}
            >
              <a
                href="#projects"
                onPointerMove={handleMagneticMove}
                onPointerLeave={resetMagneticPosition}
                className="magnetic-button group inline-flex items-center gap-2 rounded-full px-5 py-2.5 text-sm font-medium active:scale-95"
                style={{
                  backgroundColor: "var(--accent)",
                  color: "var(--accent-contrast)",
                  boxShadow: "var(--shadow-soft)",
                }}
              >
                Lihat Proyek
                <ArrowDownRight className="h-4 w-4 transition-transform duration-220 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:translate-x-0.5 group-hover:translate-y-0.5" />
              </a>

              <a
                href="#contact"
                className="inline-flex items-center gap-2 rounded-full border px-5 py-2.5 text-sm font-medium transition-transform duration-220 ease-[cubic-bezier(0.22,1,0.36,1)] hover:-translate-y-0.5"
                style={{
                  backgroundColor: "var(--bg-elevated)",
                  borderColor: "var(--border-strong)",
                  color: "var(--text)",
                }}
              >
                <Mail className="h-4 w-4" strokeWidth={1.75} />
                Hubungi Saya
              </a>

              <a
                href={`https://github.com/${siteConfig.githubUsername}`}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-1 px-3 py-2 text-sm font-medium transition-opacity duration-220 ease-[cubic-bezier(0.22,1,0.36,1)] hover:opacity-80"
                style={{ color: "var(--text-muted)" }}
              >
                GitHub
                <ArrowUpRight className="h-3.5 w-3.5" />
              </a>
            </div>

            {/* Highlight ringkas */}
            <dl
              className="hero-stagger mt-10 grid max-w-lg grid-cols-3 gap-4 border-t pt-6"
              style={{
                "--stagger-delay": "350ms",
                borderColor: "var(--border)",
              }}
            >
              {profile.highlights.map((item) => (
                <div key={item.label}>
                  <dt
                    className="font-mono text-[11px] uppercase tracking-wider"
                    style={{ color: "var(--text-soft)" }}
                  >
                    {item.label}
                  </dt>
                  <dd
                    className="mt-1 text-sm font-semibold"
                    style={{ color: "var(--text)" }}
                  >
                    {item.value}
                  </dd>
                </div>
              ))}
            </dl>
          </div>

          {/* Kolom foto profil berbingkai rapi */}
          <div
            className="hero-stagger mx-auto w-full max-w-sm lg:col-span-5 lg:max-w-none"
            style={{ "--stagger-delay": "210ms" }}
          >
            <div className="surface-card rounded-3xl p-3 sm:p-4">
              <div
                className="relative aspect-4/5 w-full overflow-hidden rounded-2xl border"
                style={{ borderColor: "var(--border)" }}
              >
                <div
                  ref={portraitRef}
                  className="gallery-parallax-layer h-full w-full"
                >
                  <SmartImage
                    src={profile.avatar}
                    alt={profile.avatarAlt}
                    variant="portrait"
                    tone="sage"
                    imgClassName="object-cover object-top"
                    label={profile.name}
                    loading="eager"
                  />
                </div>
              </div>

              <div className="mt-3.5 flex items-center justify-between gap-3 px-1">
                <div>
                  <p
                    className="text-sm font-semibold"
                    style={{ color: "var(--text)" }}
                  >
                    {profile.name}
                  </p>
                  <p
                    className="font-mono text-xs"
                    style={{ color: "var(--text-soft)" }}
                  >
                    {profile.role}
                  </p>
                </div>
                <span
                  className="inline-flex shrink-0 items-center gap-1 rounded-full border px-2.5 py-1 text-xs"
                  style={{
                    borderColor: "var(--border)",
                    backgroundColor: "var(--bg-subtle)",
                    color: "var(--text-muted)",
                  }}
                >
                  <MapPin
                    className="h-3 w-3"
                    style={{ color: "var(--accent)" }}
                  />
                  {profile.location}
                </span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
