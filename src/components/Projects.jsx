import { useLayoutEffect, useMemo, useRef, useState } from "react";
import { ArrowUpRight } from "lucide-react";
import { projects } from "../data/portfolioData";
import {
  updatePointerPosition,
  useScrollReveal,
} from "../hooks/useScrollReveal";
import { SectionHeading } from "./SectionHeading";
import { SmartImage } from "./SmartImage";
import { GitHubIcon } from "./SocialIcons";

function ProjectCard({ project, index, isFeaturedSpan = false }) {
  const { ref, isVisible, style: revealStyle } = useScrollReveal({
    stagger: 65,
    index,
  });

  return (
    <article
      ref={ref}
      onPointerMove={updatePointerPosition}
      style={revealStyle}
      className={`reveal group cursor-border-glow spotlight-surface surface-card surface-card-interactive flex h-full flex-col overflow-hidden rounded-2xl ${
        isFeaturedSpan ? "md:col-span-2 md:grid md:grid-cols-12" : ""
      } ${isVisible ? "is-visible" : ""}`}
    >
      {/* Screenshot proyek */}
      <div
        className={`relative w-full overflow-hidden border-b ${
          isFeaturedSpan
            ? "aspect-16/10 md:col-span-7 md:aspect-auto md:min-h-70 md:border-r md:border-b-0"
            : "aspect-16/10"
        }`}
        style={{ borderColor: "var(--border)" }}
      >
        <div className="h-full w-full">
          <SmartImage
            src={project.image}
            alt={`Screenshot ${project.title}`}
            tone={project.tone}
            imgClassName={project.imgClassName || "object-cover"}
            label={project.title}
          />
        </div>
        <span
          className="absolute top-3 right-3 rounded-full border px-2.5 py-0.5 font-mono text-[11px] backdrop-blur-md"
          style={{
            backgroundColor: "var(--overlay-bg)",
            borderColor: "var(--overlay-border)",
            color: "var(--overlay-text)",
          }}
        >
          {project.year}
        </span>
      </div>

      {/* Konten kartu */}
      <div
        className={`flex flex-1 flex-col p-6 ${
          isFeaturedSpan ? "justify-center md:col-span-5 md:p-7" : ""
        }`}
      >
        <p
          className="font-mono text-[11px] font-medium uppercase tracking-wider"
          style={{ color: "var(--accent)" }}
        >
          {project.category}
        </p>

        <h3
          className="mt-2 text-lg font-semibold tracking-tight"
          style={{ color: "var(--text)" }}
        >
          {project.title}
        </h3>

        <p
          className="mt-2 flex-1 text-sm leading-relaxed"
          style={{ color: "var(--text-muted)" }}
        >
          {project.description}
        </p>

        <div className="mt-5 flex flex-wrap gap-1.5">
          {project.tech.map((tech) => (
            <span
              key={tech}
              className="skill-chip surface-subtle rounded-full px-2.5 py-0.5 text-xs font-medium"
              style={{ color: "var(--text-muted)" }}
            >
              {tech}
            </span>
          ))}
        </div>

        <div
          className="mt-5 flex items-center gap-4 border-t pt-4 text-sm font-medium"
          style={{ borderColor: "var(--border)" }}
        >
          {project.demoUrl && (
            <a
              href={project.demoUrl}
              target={project.demoUrl.startsWith("http") ? "_blank" : undefined}
              rel={project.demoUrl.startsWith("http") ? "noreferrer" : undefined}
              className="inline-flex items-center gap-1.5 transition-opacity duration-220 ease-[cubic-bezier(0.22,1,0.36,1)] hover:opacity-80"
              style={{ color: "var(--accent)" }}
            >
              Lihat Demo
              <ArrowUpRight className="h-3.5 w-3.5" />
            </a>
          )}
          {project.repoUrl && (
            <a
              href={project.repoUrl}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-1.5 transition-opacity duration-220 ease-[cubic-bezier(0.22,1,0.36,1)] hover:opacity-80"
              style={{ color: "var(--text-muted)" }}
            >
              <GitHubIcon className="h-3.5 w-3.5" />
              Repositori
            </a>
          )}
        </div>
      </div>
    </article>
  );
}

export function Projects() {
  const categories = useMemo(() => {
    const unique = Array.from(new Set(projects.map((p) => p.category)));
    return ["Semua", ...unique];
  }, []);

  const [selectedCategory, setSelectedCategory] = useState("Semua");
  const filterRef = useRef(null);
  const tabRefs = useRef(new Map());
  const [filterIndicatorStyle, setFilterIndicatorStyle] = useState({
    opacity: 0,
  });

  const visibleProjects = useMemo(() => {
    if (selectedCategory === "Semua") return projects;
    return projects.filter((p) => p.category === selectedCategory);
  }, [selectedCategory]);

  useLayoutEffect(() => {
    const filter = filterRef.current;
    if (!filter) return undefined;

    const updateIndicator = () => {
      const activeTab = tabRefs.current.get(selectedCategory);
      if (!activeTab) {
        setFilterIndicatorStyle((current) => ({ ...current, opacity: 0 }));
        return;
      }

      setFilterIndicatorStyle({
        width: activeTab.offsetWidth,
        height: activeTab.offsetHeight,
        transform: `translate3d(${activeTab.offsetLeft}px, ${activeTab.offsetTop}px, 0)`,
        opacity: 1,
      });
    };

    updateIndicator();
    if (typeof ResizeObserver === "undefined") {
      window.addEventListener("resize", updateIndicator);
      return () => window.removeEventListener("resize", updateIndicator);
    }

    const observer = new ResizeObserver(updateIndicator);
    observer.observe(filter);
    return () => observer.disconnect();
  }, [categories, selectedCategory]);

  return (
    <section
      id="projects"
      className="border-t py-16 sm:py-20"
      style={{ borderColor: "var(--border)" }}
    >
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <SectionHeading
          eyebrow="Proyek Pilihan"
          title="Karya & eksperimen yang sedang berjalan"
          description="Kumpulan proyek web, otomasi workflow, dan eksperimen infrastruktur yang saya dokumentasikan secara terbuka."
        />

        <div
          ref={filterRef}
          className="relative mt-7 flex flex-wrap gap-2"
          role="tablist"
          aria-label="Filter kategori proyek"
        >
          <span
            className="project-filter-indicator"
            style={filterIndicatorStyle}
            aria-hidden="true"
          />
          {categories.map((cat) => {
            const active = selectedCategory === cat;
            return (
              <button
                key={cat}
                ref={(element) => {
                  if (element) tabRefs.current.set(cat, element);
                  else tabRefs.current.delete(cat);
                }}
                type="button"
                role="tab"
                aria-selected={active}
                onClick={() => setSelectedCategory(cat)}
                className="relative z-10 cursor-pointer rounded-full border px-3.5 py-1.5 text-xs font-medium transition-transform duration-220 ease-[cubic-bezier(0.22,1,0.36,1)] active:scale-95"
                style={{
                  backgroundColor: active ? "transparent" : "var(--bg-elevated)",
                  borderColor: active ? "transparent" : "var(--border)",
                  color: active ? "var(--accent-contrast)" : "var(--text-muted)",
                }}
              >
                {cat}
              </button>
            );
          })}
        </div>

        <div
          key={selectedCategory}
          className="project-list-enter mt-8 grid gap-6 md:grid-cols-2"
        >
          {visibleProjects.map((project, index) => (
            <ProjectCard
              key={project.id}
              project={project}
              index={index}
              isFeaturedSpan={
                selectedCategory === "Semua" &&
                visibleProjects.length % 2 === 1 &&
                index === 0
              }
            />
          ))}
        </div>
      </div>
    </section>
  );
}
