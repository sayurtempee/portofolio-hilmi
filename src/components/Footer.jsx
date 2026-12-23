import { useEffect, useState } from "react";
import { ArrowUp } from "lucide-react";
import { contacts, profile, siteConfig } from "../data/portfolioData";

const START_YEAR = 2024;
const CURRENT_YEAR = new Date().getFullYear();
const yearLabel =
  CURRENT_YEAR > START_YEAR
    ? `${START_YEAR} - ${CURRENT_YEAR}`
    : `${START_YEAR}`;

export function Footer() {
  const [showBackToTop, setShowBackToTop] = useState(false);

  useEffect(() => {
    const updateVisibility = () => {
      setShowBackToTop(window.scrollY > 360);
    };

    updateVisibility();
    window.addEventListener("scroll", updateVisibility, { passive: true });
    return () => window.removeEventListener("scroll", updateVisibility);
  }, []);

  return (
    <footer
      className="border-t py-10"
      style={{
        borderColor: "var(--border)",
        backgroundColor: "var(--bg-elevated)",
      }}
    >
      <div className="mx-auto flex max-w-6xl flex-col items-start justify-between gap-6 px-5 sm:flex-row sm:items-center sm:px-8">
        <div>
          <a
            href="#top"
            className="text-sm font-semibold tracking-tight"
            style={{ color: "var(--text)" }}
          >
            {siteConfig.brand}
            <span style={{ color: "var(--accent)" }}>.</span>
          </a>
          <p className="mt-1 text-xs" style={{ color: "var(--text-soft)" }}>
            &copy; {yearLabel} {profile?.name}
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-5 text-xs font-medium">
          <a
            href="#hobbies"
            className="transition-colors hover:opacity-80"
            style={{ color: "var(--text-muted)" }}
          >
            Hobi &amp; Fotografi
          </a>
          <a
            href={contacts.githubUrl}
            target="_blank"
            rel="noreferrer"
            className="transition-colors hover:opacity-80"
            style={{ color: "var(--text-muted)" }}
          >
            GitHub
          </a>
          <a
            href={contacts.tiktokUrl}
            target="_blank"
            rel="noreferrer"
            className="transition-colors hover:opacity-80"
            style={{ color: "var(--text-muted)" }}
          >
            TikTok
          </a>
          <a
            href={contacts.instagramUrl}
            target="_blank"
            rel="noreferrer"
            className="transition-colors hover:opacity-80"
            style={{ color: "var(--text-muted)" }}
          >
            Instagram
          </a>
          <a
            href={`https://mail.google.com/mail/?view=cm&fs=1&to=${encodeURIComponent(contacts.email)}`}
            target="_blank"
            rel="noreferrer"
            className="transition-colors hover:opacity-80"
            style={{ color: "var(--text-muted)" }}
          >
            Email
          </a>
        </div>
      </div>

      {showBackToTop && (
        <a
          href="#top"
          aria-label="Kembali ke atas"
          title="Kembali ke atas"
          className="group animate-fade-scale fixed z-40 inline-flex h-12 w-12 items-center justify-center rounded-full border shadow-lg transition-transform duration-200 hover:-translate-y-1 hover:scale-105 focus-visible:outline-none focus-visible:ring-4 active:scale-95"
          style={{
            backgroundColor: "var(--accent)",
            borderColor: "var(--accent-border)",
            color: "var(--accent-contrast)",
            boxShadow: "var(--shadow-hover)",
            "--tw-ring-color": "var(--accent-soft)",
            right: "max(1rem, env(safe-area-inset-right))",
            bottom: "max(1rem, env(safe-area-inset-bottom))",
          }}
        >
          <ArrowUp className="h-5 w-5" aria-hidden="true" />
          <span
            className="pointer-events-none absolute right-full mr-3 whitespace-nowrap rounded-lg border px-3 py-1.5 text-xs font-medium opacity-0 shadow-md transition-opacity group-hover:opacity-100 group-focus-visible:opacity-100"
            style={{
              backgroundColor: "var(--bg-elevated)",
              borderColor: "var(--border)",
              color: "var(--text)",
            }}
          >
            Kembali ke atas
          </span>
        </a>
      )}
    </footer>
  );
}
