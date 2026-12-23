import { useScrollReveal } from "../hooks/useScrollReveal";

export function SectionHeading({
  eyebrow,
  title,
  description,
  action = null,
  className = "",
}) {
  const { ref, isVisible } = useScrollReveal();

  return (
    <div
      ref={ref}
      className={`reveal flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between ${
        isVisible ? "is-visible" : ""
      } ${className}`}
    >
      <div className="max-w-2xl">
        {eyebrow && (
          <p
            className="inline-flex items-center gap-2.5 font-mono text-xs font-medium uppercase tracking-[0.16em]"
            style={{ color: "var(--accent)" }}
          >
            <span className="section-eyebrow-line" aria-hidden="true" />
            {eyebrow}
          </p>
        )}
        <h2
          className="section-title-underline mt-2.5 text-2xl font-semibold tracking-tight sm:text-3xl"
          style={{ color: "var(--text)" }}
        >
          {title}
        </h2>
        {description && (
          <p
            className="mt-2.5 text-sm leading-relaxed sm:text-[15px]"
            style={{ color: "var(--text-muted)" }}
          >
            {description}
          </p>
        )}
      </div>
      {action && <div className="shrink-0">{action}</div>}
    </div>
  );
}
