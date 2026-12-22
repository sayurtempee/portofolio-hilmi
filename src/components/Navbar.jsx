import { useEffect, useRef, useState } from "react";
import { Menu, Moon, Sun, X } from "lucide-react";
import { profile, siteConfig } from "../data/portfolioData";
import { SmartImage } from "./SmartImage";

const NAV_ITEMS = [
  { href: "#about", label: "Tentang" },
  { href: "#gallery", label: "Galeri" },
  { href: "#projects", label: "Proyek" },
  { href: "#github", label: "GitHub" },
  { href: "#contact", label: "Kontak" },
];

export function Navbar({ isDark, onToggleTheme }) {
  const [menuOpen, setMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [activeId, setActiveId] = useState("");
  const navRef = useRef(null);
  const [indicatorStyle, setIndicatorStyle] = useState({ opacity: 0 });

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 12);
    };
    handleScroll();
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  useEffect(() => {
    const ids = NAV_ITEMS.map((item) => item.href.replace("#", ""));
    const sections = ids
      .map((id) => document.getElementById(id))
      .filter(Boolean);

    if (sections.length === 0 || typeof IntersectionObserver === "undefined") {
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setActiveId(`#${entry.target.id}`);
          }
        });
      },
      { rootMargin: "-35% 0px -55% 0px", threshold: 0 },
    );

    sections.forEach((sec) => observer.observe(sec));
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    const nav = navRef.current;
    if (!nav) return undefined;

    const updateIndicator = () => {
      const activeLink = nav.querySelector(
        `[data-nav-href="${activeId}"]`
      );
      if (!activeLink) {
        setIndicatorStyle((current) => ({ ...current, opacity: 0 }));
        return;
      }

      setIndicatorStyle({
        width: activeLink.offsetWidth,
        height: activeLink.offsetHeight,
        transform: `translate3d(${activeLink.offsetLeft}px, ${activeLink.offsetTop}px, 0)`,
        opacity: 1,
      });
    };

    updateIndicator();
    if (typeof ResizeObserver === "undefined") {
      window.addEventListener("resize", updateIndicator);
      return () => window.removeEventListener("resize", updateIndicator);
    }

    const resizeObserver = new ResizeObserver(updateIndicator);
    resizeObserver.observe(nav);
    return () => resizeObserver.disconnect();
  }, [activeId]);

  return (
    <header
      className={`site-header sticky top-0 z-40 w-full ${
        scrolled ? "scrolled shadow-xs" : ""
      }`}
    >
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between px-5 sm:px-8">
        <a
          href="#top"
          className="group flex items-center gap-2.5 text-[15px] font-semibold tracking-tight"
          style={{ color: "var(--text)" }}
        >
          <span
            className="relative h-8 w-8 shrink-0 overflow-hidden rounded-full border transition-transform duration-220 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-105"
            style={{
              backgroundColor: "var(--accent-soft)",
              borderColor: "var(--accent-border)",
            }}
          >
            <SmartImage
              src={profile.navAvatar}
              alt={profile.navAvatarAlt || profile.name}
              variant="avatar"
              tone="sand"
              label={profile.name}
              loading="eager"
            />
          </span>
          <span>
            {siteConfig.brand}
            <span style={{ color: "var(--accent)" }}>.</span>
          </span>
        </a>

        {/* Navigasi desktop */}
        <nav
          ref={navRef}
          aria-label="Navigasi utama"
          className="relative hidden items-center gap-1 md:flex"
        >
          <span
            className="nav-active-indicator"
            style={indicatorStyle}
            aria-hidden="true"
          />
          {NAV_ITEMS.map((item) => {
            const isActive = activeId === item.href;
            return (
              <a
                key={item.href}
                href={item.href}
                data-nav-href={item.href}
                aria-current={isActive ? "location" : undefined}
                className="relative z-10 rounded-full px-3.5 py-1.5 text-sm font-medium"
                style={{
                  color: isActive ? "var(--accent)" : "var(--text-muted)",
                }}
              >
                {item.label}
              </a>
            );
          })}
        </nav>

        <div className="flex items-center gap-2">
          {/* Tombol toggle tema Light / Dark */}
          <button
            type="button"
            onClick={onToggleTheme}
            aria-label={
              isDark ? "Beralih ke mode terang" : "Beralih ke mode gelap"
            }
            title={isDark ? "Mode Terang" : "Mode Gelap"}
            className="theme-toggle inline-flex h-9 w-9 cursor-pointer items-center justify-center rounded-full border hover:scale-[1.04] active:scale-95"
            style={{
              backgroundColor: "var(--bg-elevated)",
              borderColor: "var(--border)",
              color: "var(--text)",
            }}
          >
            <span className="relative flex h-4 w-4 items-center justify-center">
              <Sun
                className={`theme-icon absolute h-4 w-4 ${
                  isDark
                    ? "rotate-0 scale-100 opacity-100"
                    : "rotate-90 scale-0 opacity-0"
                }`}
                strokeWidth={1.75}
              />
              <Moon
                className={`theme-icon absolute h-4 w-4 ${
                  isDark
                    ? "-rotate-90 scale-0 opacity-0"
                    : "rotate-0 scale-100 opacity-100"
                }`}
                strokeWidth={1.75}
              />
            </span>
          </button>

          {/* Tombol menu mobile */}
          <button
            type="button"
            onClick={() => setMenuOpen((prev) => !prev)}
            aria-expanded={menuOpen}
            aria-label={menuOpen ? "Tutup menu navigasi" : "Buka menu navigasi"}
            className="inline-flex h-9 w-9 cursor-pointer items-center justify-center rounded-full border md:hidden"
            style={{
              backgroundColor: "var(--bg-elevated)",
              borderColor: "var(--border)",
              color: "var(--text)",
            }}
          >
            {menuOpen ? (
              <X className="h-4 w-4" strokeWidth={1.75} />
            ) : (
              <Menu className="h-4 w-4" strokeWidth={1.75} />
            )}
          </button>
        </div>
      </div>

      {/* Menu dropdown mobile */}
      {menuOpen && (
        <nav
          aria-label="Navigasi seluler"
          className="animate-fade-scale border-t px-5 py-3 md:hidden"
          style={{
            backgroundColor: "var(--bg-elevated)",
            borderColor: "var(--border)",
          }}
        >
          <div className="flex flex-col gap-1">
            {NAV_ITEMS.map((item) => (
              <a
                key={item.href}
                href={item.href}
                onClick={() => setMenuOpen(false)}
                className="rounded-xl px-3.5 py-2.5 text-sm font-medium"
                style={{
                  color:
                    activeId === item.href
                      ? "var(--accent)"
                      : "var(--text-muted)",
                  backgroundColor:
                    activeId === item.href
                      ? "var(--accent-soft)"
                      : "transparent",
                }}
              >
                {item.label}
              </a>
            ))}
          </div>
        </nav>
      )}
    </header>
  );
}
