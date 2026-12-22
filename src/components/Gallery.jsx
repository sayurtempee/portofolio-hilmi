import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import {
  Calendar,
  Camera,
  ChevronLeft,
  ChevronRight,
  Expand,
  LayoutGrid,
  Quote,
  SlidersHorizontal,
  X,
} from "lucide-react";
import { galleryCategoryOrder, galleryItems } from "../data/portfolioData";
import {
  updatePointerPosition,
  useScrollParallax,
  useScrollReveal,
} from "../hooks/useScrollReveal";
import { SectionHeading } from "./SectionHeading";
import { SmartImage } from "./SmartImage";

function formatDateRange(startDate, endDate) {
  if (startDate && endDate) return `${startDate} – ${endDate}`;
  if (startDate) return startDate;
  if (endDate) return endDate;
  return null;
}

function getVisibleCount(width) {
  if (width >= 1024) return 3;
  if (width >= 640) return 2;
  return 1;
}

function getItemSrc(item) {
  return item.src || item.image;
}

function getItemNote(item) {
  return item.note || item.caption || item.description || "";
}

function getShortFileLabel(src) {
  if (!src) return null;
  return src.replace(/^\/images\//, "");
}

function GalleryCard({ item, onOpen }) {
  const imageParallaxRef = useScrollParallax(12);
  const dateRange = formatDateRange(item.startDate, item.endDate);
  const src = getItemSrc(item);
  const note = getItemNote(item);
  const isHobby = item.category === "Hobi & Fotografi";

  return (
    <button
      type="button"
      onClick={onOpen}
      onPointerMove={updatePointerPosition}
      className="group cursor-highlight surface-card surface-card-interactive flex h-full w-full cursor-pointer flex-col overflow-hidden rounded-2xl text-left focus:outline-none focus-visible:ring-2"
      style={{ "--tw-ring-color": "var(--accent)" }}
    >
      {/* Frame gambar dengan hover overlay adaptif Light/Dark mode */}
      <div
        className="relative aspect-4/3 w-full overflow-hidden border-b"
        style={{ borderColor: "var(--border)" }}
      >
        <div
          ref={imageParallaxRef}
          className="gallery-parallax-layer h-full w-full"
        >
          <SmartImage
            src={src}
            alt={item.alt || item.title}
            tone={item.tone}
            imgClassName={item.imgClassName || "object-cover"}
            label={item.title}
          />
        </div>

        {/* Badge kategori ringan di pojok kiri atas */}
        <span
          className="absolute top-3 left-3 inline-flex items-center gap-1 rounded-full border px-2.5 py-1 text-[11px] font-medium backdrop-blur-md transition-opacity duration-220 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:opacity-0 group-focus-visible:opacity-0"
          style={{
            backgroundColor: "var(--overlay-bg)",
            borderColor: "var(--overlay-border)",
            color: "var(--overlay-text)",
          }}
        >
          {isHobby && <Camera className="h-3 w-3" style={{ color: "var(--accent)" }} />}
          {item.category}
        </span>

        {/* Ikon pratinjau penuh di pojok kanan atas */}
        <span
          className="absolute top-3 right-3 flex h-8 w-8 items-center justify-center rounded-full border opacity-0 backdrop-blur-md transition-[transform,opacity] duration-220 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:opacity-100 group-focus-visible:opacity-100"
          style={{
            backgroundColor: "var(--overlay-bg)",
            borderColor: "var(--overlay-border)",
            color: "var(--overlay-text)",
          }}
          aria-hidden="true"
        >
          <Expand className="h-3.5 w-3.5" />
        </span>

        {/* Overlay adaptif lengkap saat hover atau fokus keyboard */}
        <div className="gallery-overlay absolute inset-x-0 bottom-0 flex translate-y-3 flex-col gap-1.5 p-4 opacity-0 transition-[transform,opacity] duration-220 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:translate-y-0 group-hover:opacity-100 group-focus-visible:translate-y-0 group-focus-visible:opacity-100">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <span
              className="font-mono text-[10px] font-medium uppercase tracking-wider"
              style={{ color: "var(--accent)" }}
            >
              {item.category}
            </span>
            {dateRange && (
              <span
                className="inline-flex items-center gap-1 font-mono text-[10px]"
                style={{ color: "var(--overlay-muted)" }}
              >
                <Calendar className="h-3 w-3" />
                {dateRange}
              </span>
            )}
          </div>

          <h3
            className="text-sm font-semibold leading-snug"
            style={{ color: "var(--overlay-text)" }}
          >
            {item.title}
          </h3>

          {note && (
            <p
              className="line-clamp-3 text-xs leading-relaxed"
              style={{ color: "var(--overlay-muted)" }}
            >
              {isHobby ? `“${note}”` : note}
            </p>
          )}
        </div>
      </div>

      {/* Ringkasan judul & catatan/kata-kata selalu terbaca (ramah mobile & touch) */}
      <div className="flex flex-1 flex-col gap-1.5 p-4">
        <div className="flex items-start justify-between gap-2">
          <h3
            className="text-sm font-semibold leading-snug tracking-tight"
            style={{ color: "var(--text)" }}
          >
            {item.title}
          </h3>
          {dateRange && (
            <span
              className="inline-flex shrink-0 items-center gap-1 font-mono text-[10px]"
              style={{ color: "var(--text-soft)" }}
            >
              <Calendar className="h-3 w-3" />
              {dateRange}
            </span>
          )}
        </div>

        {note && (
          <div
            className={`mt-0.5 flex gap-2 text-xs leading-relaxed ${
              isHobby ? "italic" : ""
            }`}
            style={{ color: "var(--text-muted)" }}
          >
            {isHobby && (
              <Quote
                className="mt-0.5 h-3.5 w-3.5 shrink-0 opacity-75"
                style={{ color: "var(--accent)" }}
                aria-hidden="true"
              />
            )}
            <p className="line-clamp-2">{note}</p>
          </div>
        )}
      </div>
    </button>
  );
}

export function Gallery() {
  const categories = useMemo(() => {
    const counts = new Map();
    for (const item of galleryItems) {
      counts.set(item.category, (counts.get(item.category) ?? 0) + 1);
    }
    const ordered = galleryCategoryOrder.filter(
      (cat) => cat === "Semua" || counts.has(cat)
    );
    const extras = Array.from(counts.keys()).filter(
      (cat) => !ordered.includes(cat)
    );
    return [...ordered, ...extras].map((name) => ({
      name,
      count: name === "Semua" ? galleryItems.length : counts.get(name) ?? 0,
    }));
  }, []);

  const [activeCategory, setActiveCategory] = useState("Semua");
  const [viewMode, setViewMode] = useState("slider"); // "slider" | "grid"
  const [currentIndex, setCurrentIndex] = useState(0);
  const [visibleCount, setVisibleCount] = useState(() =>
    typeof window === "undefined" ? 3 : getVisibleCount(window.innerWidth)
  );
  const [lightboxIndex, setLightboxIndex] = useState(null);
  const [isLightboxClosing, setIsLightboxClosing] = useState(false);

  const touchStartX = useRef(null);
  const dragDeltaX = useRef(0);
  const sliderRef = useRef(null);
  const closeTimerRef = useRef(null);
  const { ref: sectionRef, isVisible } = useScrollReveal();

  const openLightbox = useCallback((index) => {
    window.clearTimeout(closeTimerRef.current);
    setIsLightboxClosing(false);
    setLightboxIndex(index);
  }, []);

  const closeLightbox = useCallback(() => {
    if (lightboxIndex === null) return;
    setIsLightboxClosing(true);
    window.clearTimeout(closeTimerRef.current);
    closeTimerRef.current = window.setTimeout(() => {
      setLightboxIndex(null);
      setIsLightboxClosing(false);
    }, 220);
  }, [lightboxIndex]);

  useEffect(
    () => () => window.clearTimeout(closeTimerRef.current),
    []
  );

  // Jika pengguna menavigasi ke #hobbies, aktifkan tab "Hobi & Fotografi" otomatis
  useEffect(() => {
    const syncFromHash = () => {
      if (window.location.hash === "#hobbies") {
        setActiveCategory("Hobi & Fotografi");
        setCurrentIndex(0);
      }
    };
    syncFromHash();
    window.addEventListener("hashchange", syncFromHash);
    return () => window.removeEventListener("hashchange", syncFromHash);
  }, []);

  const filteredItems = useMemo(() => {
    if (activeCategory === "Semua") return galleryItems;
    return galleryItems.filter((item) => item.category === activeCategory);
  }, [activeCategory]);

  useEffect(() => {
    const handleResize = () => {
      setVisibleCount(getVisibleCount(window.innerWidth));
    };
    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  }, []);

  const maxIndex = Math.max(0, filteredItems.length - visibleCount);
  const safeIndex = Math.min(currentIndex, maxIndex);

  const handleCategoryChange = (category) => {
    setActiveCategory(category);
    setCurrentIndex(0);
    window.clearTimeout(closeTimerRef.current);
    setIsLightboxClosing(false);
    setLightboxIndex(null);
  };

  const handlePrev = useCallback(() => {
    setCurrentIndex((prev) => {
      const clamped = Math.min(prev, maxIndex);
      return clamped <= 0 ? maxIndex : clamped - 1;
    });
  }, [maxIndex]);

  const handleNext = useCallback(() => {
    setCurrentIndex((prev) => {
      const clamped = Math.min(prev, maxIndex);
      return clamped >= maxIndex ? 0 : clamped + 1;
    });
  }, [maxIndex]);

  const handleTouchStart = (event) => {
    touchStartX.current = event.touches[0].clientX;
    dragDeltaX.current = 0;
  };

  const handleTouchMove = (event) => {
    if (touchStartX.current === null) return;
    dragDeltaX.current = event.touches[0].clientX - touchStartX.current;
  };

  const handleTouchEnd = () => {
    if (Math.abs(dragDeltaX.current) > 48) {
      if (dragDeltaX.current < 0) handleNext();
      else handlePrev();
    }
    touchStartX.current = null;
    dragDeltaX.current = 0;
  };

  const handleSliderKeyDown = (event) => {
    if (event.key === "ArrowLeft") {
      event.preventDefault();
      handlePrev();
    } else if (event.key === "ArrowRight") {
      event.preventDefault();
      handleNext();
    }
  };

  // Kontrol keyboard dan kunci scroll ketika lightbox terbuka
  useEffect(() => {
    if (lightboxIndex === null) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    const handleKey = (event) => {
      if (isLightboxClosing) return;
      if (event.key === "Escape") {
        closeLightbox();
      } else if (event.key === "ArrowLeft") {
        setLightboxIndex((prev) =>
          prev <= 0 ? filteredItems.length - 1 : prev - 1
        );
      } else if (event.key === "ArrowRight") {
        setLightboxIndex((prev) =>
          prev >= filteredItems.length - 1 ? 0 : prev + 1
        );
      }
    };

    window.addEventListener("keydown", handleKey);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener("keydown", handleKey);
    };
  }, [lightboxIndex, filteredItems.length, isLightboxClosing, closeLightbox]);

  const totalStops = maxIndex + 1;
  const activeLightboxItem =
    lightboxIndex !== null ? filteredItems[lightboxIndex] : null;
  const activeLightboxDateRange = activeLightboxItem
    ? formatDateRange(activeLightboxItem.startDate, activeLightboxItem.endDate)
    : null;
  const activeLightboxNote = activeLightboxItem
    ? getItemNote(activeLightboxItem)
    : "";
  const activeLightboxFileLabel = activeLightboxItem
    ? getShortFileLabel(getItemSrc(activeLightboxItem))
    : null;

  return (
    <section
      id="gallery"
      className="border-t py-16 sm:py-20"
      style={{ borderColor: "var(--border)" }}
    >
      {/* Anchor tambahan untuk tautan langsung ke kategori Hobi & Fotografi */}
      <span id="hobbies" className="block -mt-20 pt-20" aria-hidden="true" />

      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <SectionHeading
          eyebrow="Galeri & Hobi"
          title="Foto diri, proyek, catatan belajar & fotografi"
          description="Pilih kategori untuk menjelajahi karya, catatan belajar, dan fotografi. Klik foto untuk melihat pratinjau penuh."
          action={
            <div className="flex items-center gap-2">
              {/* Toggle tampilan Slider / Grid */}
              <div
                className="inline-flex items-center rounded-full border p-0.5"
                style={{
                  backgroundColor: "var(--bg-elevated)",
                  borderColor: "var(--border-strong)",
                }}
                role="group"
                aria-label="Mode tampilan galeri"
              >
                <button
                  type="button"
                  onClick={() => setViewMode("slider")}
                  aria-pressed={viewMode === "slider"}
                  title="Tampilan Slider"
                  className="inline-flex cursor-pointer items-center gap-1 rounded-full px-2.5 py-1.5 text-xs font-medium"
                  style={{
                    backgroundColor:
                      viewMode === "slider" ? "var(--accent)" : "transparent",
                    color:
                      viewMode === "slider"
                        ? "var(--accent-contrast)"
                        : "var(--text-muted)",
                  }}
                >
                  <SlidersHorizontal className="h-3.5 w-3.5" />
                  <span className="hidden sm:inline">Slider</span>
                </button>
                <button
                  type="button"
                  onClick={() => setViewMode("grid")}
                  aria-pressed={viewMode === "grid"}
                  title="Tampilan Grid"
                  className="inline-flex cursor-pointer items-center gap-1 rounded-full px-2.5 py-1.5 text-xs font-medium"
                  style={{
                    backgroundColor:
                      viewMode === "grid" ? "var(--accent)" : "transparent",
                    color:
                      viewMode === "grid"
                        ? "var(--accent-contrast)"
                        : "var(--text-muted)",
                  }}
                >
                  <LayoutGrid className="h-3.5 w-3.5" />
                  <span className="hidden sm:inline">Grid</span>
                </button>
              </div>

              {viewMode === "slider" && (
                <>
                  <button
                    type="button"
                    onClick={handlePrev}
                    disabled={maxIndex === 0}
                    aria-label="Slide sebelumnya"
                    className="inline-flex h-9 w-9 cursor-pointer items-center justify-center rounded-full border transition-transform duration-220 ease-[cubic-bezier(0.22,1,0.36,1)] hover:-translate-y-0.5 active:scale-95 disabled:cursor-not-allowed disabled:opacity-40"
                    style={{
                      backgroundColor: "var(--bg-elevated)",
                      borderColor: "var(--border-strong)",
                      color: "var(--text)",
                    }}
                  >
                    <ChevronLeft className="h-4 w-4" />
                  </button>
                  <button
                    type="button"
                    onClick={handleNext}
                    disabled={maxIndex === 0}
                    aria-label="Slide berikutnya"
                    className="inline-flex h-9 w-9 cursor-pointer items-center justify-center rounded-full border transition-transform duration-220 ease-[cubic-bezier(0.22,1,0.36,1)] hover:-translate-y-0.5 active:scale-95 disabled:cursor-not-allowed disabled:opacity-40"
                    style={{
                      backgroundColor: "var(--bg-elevated)",
                      borderColor: "var(--border-strong)",
                      color: "var(--text)",
                    }}
                  >
                    <ChevronRight className="h-4 w-4" />
                  </button>
                </>
              )}
            </div>
          }
        />

        {/* Filter kategori */}
        <div
          className="mt-7 flex flex-wrap items-center gap-2"
          role="tablist"
          aria-label="Filter kategori galeri"
        >
          {categories.map(({ name, count }) => {
            const active = activeCategory === name;
            const isHobbyTab = name === "Hobi & Fotografi";
            return (
              <button
                key={name}
                type="button"
                role="tab"
                aria-selected={active}
                onClick={() => handleCategoryChange(name)}
                className="inline-flex cursor-pointer items-center gap-1.5 rounded-full border px-3.5 py-1.5 text-xs font-medium transition-transform duration-220 ease-[cubic-bezier(0.22,1,0.36,1)] active:scale-95"
                style={{
                  backgroundColor: active
                    ? "var(--accent)"
                    : "var(--bg-elevated)",
                  borderColor: active ? "var(--accent)" : "var(--border)",
                  color: active ? "var(--accent-contrast)" : "var(--text-muted)",
                }}
              >
                {isHobbyTab && <Camera className="h-3.5 w-3.5" />}
                <span>{name}</span>
                <span
                  className="rounded-full px-1.5 py-0.5 font-mono text-[10px] leading-none"
                  style={{
                    backgroundColor: active
                      ? "color-mix(in srgb, var(--accent-contrast) 18%, transparent)"
                      : "var(--bg-subtle)",
                    color: active ? "var(--accent-contrast)" : "var(--text-soft)",
                  }}
                >
                  {count}
                </span>
              </button>
            );
          })}
        </div>

        {/* Konten Galeri: Slider atau Grid */}
        <div
          ref={sectionRef}
          className={`reveal mt-7 ${isVisible ? "is-visible" : ""}`}
        >
          {viewMode === "slider" ? (
            <>
              <div
                ref={sliderRef}
                tabIndex={0}
                aria-roledescription="carousel"
                aria-label="Galeri foto dan screenshot proyek"
                onKeyDown={handleSliderKeyDown}
                onTouchStart={handleTouchStart}
                onTouchMove={handleTouchMove}
                onTouchEnd={handleTouchEnd}
                className="overflow-hidden rounded-2xl pb-1 focus:outline-none focus-visible:ring-2"
                style={{ "--tw-ring-color": "var(--accent)" }}
              >
                <div
                  className="-mx-2.5 flex items-stretch transition-transform duration-260 ease-[cubic-bezier(0.22,1,0.36,1)]"
                  style={{
                    transform: `translateX(-${(safeIndex * 100) / visibleCount}%)`,
                  }}
                >
                  {filteredItems.map((item, idx) => (
                    <div
                      key={item.id}
                      className="shrink-0 px-2.5"
                      style={{ width: `${100 / visibleCount}%` }}
                    >
                      <GalleryCard
                        item={item}
                        onOpen={() => openLightbox(idx)}
                      />
                    </div>
                  ))}
                </div>
              </div>

              {/* Indikator slide adaptif (dot untuk <= 12 stops, scrubber untuk > 12 stops) */}
              <div className="mt-5 flex items-center justify-between gap-4">
                {totalStops <= 12 ? (
                  <div
                    className="flex flex-wrap items-center gap-1.5"
                    aria-label="Indikator slide"
                  >
                    {Array.from({ length: totalStops }).map((_, idx) => {
                      const isActive = idx === safeIndex;
                      return (
                        <button
                          key={idx}
                          type="button"
                          aria-label={`Buka slide ${idx + 1}`}
                          aria-current={isActive ? "true" : undefined}
                          onClick={() => setCurrentIndex(idx)}
                          className="h-2 cursor-pointer rounded-full transition-[transform,opacity] duration-220 ease-[cubic-bezier(0.22,1,0.36,1)]"
                          style={{
                            width: isActive ? 24 : 8,
                            backgroundColor: isActive
                              ? "var(--accent)"
                              : "var(--border-strong)",
                          }}
                        />
                      );
                    })}
                  </div>
                ) : (
                  <div className="flex flex-1 items-center gap-3">
                    <input
                      type="range"
                      min={0}
                      max={maxIndex}
                      value={safeIndex}
                      onChange={(event) =>
                        setCurrentIndex(Number(event.target.value))
                      }
                      aria-label="Geser posisi slide galeri"
                      className="gallery-scrubber w-full max-w-sm"
                    />
                    <span
                      className="hidden text-xs sm:inline"
                      style={{ color: "var(--text-soft)" }}
                    >
                      Geser untuk lompat cepat
                    </span>
                  </div>
                )}

                <p
                  className="shrink-0 font-mono text-xs"
                  style={{ color: "var(--text-soft)" }}
                >
                  {String(safeIndex + 1).padStart(2, "0")} /{" "}
                  {String(totalStops).padStart(2, "0")}
                </p>
              </div>
            </>
          ) : (
            <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
              {filteredItems.map((item, idx) => (
                <GalleryCard
                  key={item.id}
                  item={item}
                  onOpen={() => openLightbox(idx)}
                />
              ))}
            </div>
          )}
        </div>
      </div>

      {/* Lightbox Modal Pratinjau Besar */}
      {activeLightboxItem && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={`Pratinjau ${activeLightboxItem.title}`}
          className={`lightbox-backdrop fixed inset-0 z-50 flex items-center justify-center bg-slate-950/70 p-4 backdrop-blur-sm sm:p-6 ${
            isLightboxClosing ? "is-closing" : ""
          }`}
          onClick={closeLightbox}
        >
          <div
            className="lightbox-panel surface-card relative flex max-h-[92vh] w-full max-w-4xl flex-col overflow-hidden rounded-3xl"
            onClick={(event) => event.stopPropagation()}
          >
            <div
              className="lightbox-media relative mx-auto shrink-0 overflow-hidden border-b"
              style={{
                borderColor: "var(--border)",
                backgroundColor: "var(--bg-subtle)",
              }}
            >
              <SmartImage
                key={activeLightboxItem.id}
                src={getItemSrc(activeLightboxItem)}
                alt={activeLightboxItem.alt || activeLightboxItem.title}
                tone={activeLightboxItem.tone}
                label={activeLightboxItem.title}
                imgClassName="object-contain bg-[var(--bg-subtle)]"
                className="lightbox-image-enter"
              />

              <button
                type="button"
                onClick={closeLightbox}
                aria-label="Tutup pratinjau"
                className="absolute top-3 right-3 inline-flex h-9 w-9 cursor-pointer items-center justify-center rounded-full border backdrop-blur-md transition-transform duration-220 ease-[cubic-bezier(0.22,1,0.36,1)] hover:scale-105"
                style={{
                  backgroundColor: "var(--overlay-bg)",
                  borderColor: "var(--overlay-border)",
                  color: "var(--overlay-text)",
                }}
              >
                <X className="h-4 w-4" />
              </button>

              {filteredItems.length > 1 && (
                <>
                  <button
                    type="button"
                    onClick={() =>
                      setLightboxIndex((prev) =>
                        prev <= 0 ? filteredItems.length - 1 : prev - 1
                      )
                    }
                    aria-label="Gambar sebelumnya"
                    className="absolute top-1/2 left-3 inline-flex h-10 w-10 -translate-y-1/2 cursor-pointer items-center justify-center rounded-full border backdrop-blur-md transition-transform duration-220 ease-[cubic-bezier(0.22,1,0.36,1)] hover:scale-105"
                    style={{
                      backgroundColor: "var(--overlay-bg)",
                      borderColor: "var(--overlay-border)",
                      color: "var(--overlay-text)",
                    }}
                  >
                    <ChevronLeft className="h-5 w-5" />
                  </button>
                  <button
                    type="button"
                    onClick={() =>
                      setLightboxIndex((prev) =>
                        prev >= filteredItems.length - 1 ? 0 : prev + 1
                      )
                    }
                    aria-label="Gambar berikutnya"
                    className="absolute top-1/2 right-3 inline-flex h-10 w-10 -translate-y-1/2 cursor-pointer items-center justify-center rounded-full border backdrop-blur-md transition-transform duration-220 ease-[cubic-bezier(0.22,1,0.36,1)] hover:scale-105"
                    style={{
                      backgroundColor: "var(--overlay-bg)",
                      borderColor: "var(--overlay-border)",
                      color: "var(--overlay-text)",
                    }}
                  >
                    <ChevronRight className="h-5 w-5" />
                  </button>
                </>
              )}
            </div>

            <div className="flex flex-col gap-3 overflow-y-auto p-5 sm:flex-row sm:items-start sm:justify-between sm:p-6">
              <div className="min-w-0 flex-1">
                <div className="flex flex-wrap items-center gap-2.5">
                  <span
                    className="inline-flex items-center gap-1 rounded-full border px-2.5 py-0.5 font-mono text-[11px] font-medium"
                    style={{
                      backgroundColor: "var(--accent-soft)",
                      borderColor: "var(--accent-border)",
                      color: "var(--accent)",
                    }}
                  >
                    {activeLightboxItem.category === "Hobi & Fotografi" && (
                      <Camera className="h-3 w-3" />
                    )}
                    {activeLightboxItem.category}
                  </span>
                  {activeLightboxDateRange && (
                    <span
                      className="inline-flex items-center gap-1 font-mono text-xs"
                      style={{ color: "var(--text-soft)" }}
                    >
                      <Calendar className="h-3.5 w-3.5" />
                      {activeLightboxDateRange}
                    </span>
                  )}
                  {activeLightboxFileLabel && (
                    <span
                      className="font-mono text-[11px]"
                      style={{ color: "var(--text-soft)" }}
                    >
                      {activeLightboxFileLabel}
                    </span>
                  )}
                </div>

                <h3
                  className="mt-2.5 text-lg font-semibold"
                  style={{ color: "var(--text)" }}
                >
                  {activeLightboxItem.title}
                </h3>

                {activeLightboxNote && (
                  <blockquote
                    className="mt-2.5 rounded-2xl border px-4 py-3 text-sm leading-relaxed"
                    style={{
                      backgroundColor: "var(--bg-subtle)",
                      borderColor: "var(--border)",
                      color: "var(--text-muted)",
                    }}
                  >
                    {activeLightboxItem.category === "Hobi & Fotografi" ? (
                      <span className="flex items-start gap-2.5 italic">
                        <Quote
                          className="mt-0.5 h-4 w-4 shrink-0"
                          style={{ color: "var(--accent)" }}
                          aria-hidden="true"
                        />
                        <span>{activeLightboxNote}</span>
                      </span>
                    ) : (
                      activeLightboxNote
                    )}
                  </blockquote>
                )}
              </div>

              <span
                className="shrink-0 font-mono text-xs"
                style={{ color: "var(--text-soft)" }}
              >
                {lightboxIndex + 1} / {filteredItems.length}
              </span>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
