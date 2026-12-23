import { Code2, Database, Workflow } from "lucide-react";
import { profile } from "../data/portfolioData";
import {
  updatePointerPosition,
  useScrollReveal,
} from "../hooks/useScrollReveal";
import { SectionHeading } from "./SectionHeading";

const GROUP_ICONS = [Code2, Database, Workflow];

function SkillCard({ group, index }) {
  const { ref, isVisible, style: revealStyle } = useScrollReveal({
    stagger: 70,
    index,
  });
  const Icon = GROUP_ICONS[index % GROUP_ICONS.length];

  return (
    <article
      ref={ref}
      onPointerMove={updatePointerPosition}
      style={revealStyle}
      className={`reveal group cursor-border-glow spotlight-surface surface-card surface-card-interactive flex h-full flex-col rounded-2xl p-6 ${
        isVisible ? "is-visible" : ""
      }`}
    >
      <div
        className="icon-badge-interactive flex h-10 w-10 items-center justify-center rounded-xl border"
        style={{
          backgroundColor: "var(--accent-soft)",
          borderColor: "var(--accent-border)",
          color: "var(--accent)",
        }}
      >
        <Icon className="h-5 w-5" strokeWidth={1.7} />
      </div>

      <h3
        className="mt-4 text-base font-semibold tracking-tight"
        style={{ color: "var(--text)" }}
      >
        {group.title}
      </h3>

      <p
        className="mt-2 text-sm leading-relaxed"
        style={{ color: "var(--text-muted)" }}
      >
        {group.description}
      </p>

      <div className="mt-5 flex flex-wrap gap-1.5 pt-1">
        {group.items.map((skill) => (
          <span
            key={skill}
            className="skill-chip surface-subtle rounded-full px-2.5 py-1 text-xs font-medium"
            style={{ color: "var(--text-muted)" }}
          >
            {skill}
          </span>
        ))}
      </div>
    </article>
  );
}

export function AboutSkills() {
  return (
    <section
      id="about"
      className="border-t py-16 sm:py-20"
      style={{ borderColor: "var(--border)" }}
    >
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <SectionHeading
          eyebrow="Tentang & Keahlian"
          title="Menghubungkan desain antarmuka dengan alur rilis otomatis"
          description="Kombinasi keterampilan yang saya gunakan dan terus dalami untuk menghasilkan aplikasi web yang rapi, mudah dirawat, dan cepat diperbarui."
        />

        <div className="mt-10 grid gap-5 md:grid-cols-3">
          {profile.skillGroups.map((group, index) => (
            <SkillCard key={group.title} group={group} index={index} />
          ))}
        </div>
      </div>
    </section>
  );
}
