import { useEffect, useRef, useState } from "react";
import { Image as ImageIcon, User } from "lucide-react";

const TONE_GRADIENTS = {
  sage: "from-[#dce8e4] via-[#eef3f0] to-[#d5e2dc] dark:from-[#1b2c2a] dark:via-[#172129] dark:to-[#1d312d]",
  slate:
    "from-[#dde3e8] via-[#edf0f2] to-[#cfd8e0] dark:from-[#1d2530] dark:via-[#161c24] dark:to-[#24303e]",
  sand: "from-[#eae4d8] via-[#f4f1ea] to-[#dfd5c5] dark:from-[#26231e] dark:via-[#191d22] dark:to-[#2d2821]",
  mist: "from-[#dfebe9] via-[#f0f4f3] to-[#d4e1e3] dark:from-[#1a272b] dark:via-[#151c23] dark:to-[#203036]",
  stone:
    "from-[#e5e3de] via-[#f1f0ec] to-[#d8d5ce] dark:from-[#232428] dark:via-[#171c22] dark:to-[#2a2d33]",
};

/**
 * Menampilkan gambar lokal dari `public/images/` dengan fallback gradient
 * editorial yang rapi apabila file gambar belum tersedia.
 */
export function SmartImage({
  src,
  alt,
  className = "",
  imgClassName = "object-cover",
  tone = "sage",
  variant = "landscape", // "landscape" | "portrait" | "avatar"
  label,
  loading = "lazy",
}) {
  const [failedSrc, setFailedSrc] = useState(null);
  const [loadedSrc, setLoadedSrc] = useState(null);
  const imageRef = useRef(null);
  const hasError = Boolean(src) && failedSrc === src;

  const gradientClass = TONE_GRADIENTS[tone] || TONE_GRADIENTS.sage;

  useEffect(() => {
    const image = imageRef.current;
    if (image?.complete && image.naturalWidth > 0) setLoadedSrc(src);
  }, [src]);

  if (!src || hasError) {
    const displayPath = src
      ? src.startsWith("/")
        ? `public${src}`
        : src
      : "public/images/...";
    const isPortrait = variant === "portrait";
    const isAvatar = variant === "avatar";

    return (
      <div
        role="img"
        aria-label={alt || label || "Placeholder gambar"}
        className={`relative flex h-full w-full flex-col items-center justify-center overflow-hidden bg-linear-to-br ${gradientClass} select-none ${className}`}
      >
        <div
          className="pointer-events-none absolute inset-0 opacity-60 dot-backdrop"
          aria-hidden="true"
        />
        <div
          className="pointer-events-none absolute -top-10 -right-10 h-32 w-32 rounded-full blur-2xl"
          style={{ backgroundColor: "var(--accent-soft)" }}
          aria-hidden="true"
        />
        <div
          className="pointer-events-none absolute -bottom-10 -left-10 h-32 w-32 rounded-full blur-2xl"
          style={{ backgroundColor: "var(--accent-soft)" }}
          aria-hidden="true"
        />

        <div className="relative z-10 flex flex-col items-center px-5 text-center">
          <div
            className="flex items-center justify-center rounded-2xl border shadow-sm"
            style={{
              width: isAvatar ? 36 : isPortrait ? 56 : 48,
              height: isAvatar ? 36 : isPortrait ? 56 : 48,
              backgroundColor: "var(--bg-elevated)",
              borderColor: "var(--border-strong)",
              color: "var(--accent)",
            }}
          >
            {isPortrait || isAvatar ? (
              <User
                className={isAvatar ? "h-4 w-4" : "h-6 w-6"}
                strokeWidth={1.6}
              />
            ) : (
              <ImageIcon className="h-5 w-5" strokeWidth={1.6} />
            )}
          </div>

          {!isAvatar && (
            <>
              <p
                className="mt-3 text-sm font-medium tracking-tight"
                style={{ color: "var(--text)" }}
              >
                {label || alt || "Pratinjau Media"}
              </p>
              <span
                className="mt-1.5 inline-flex items-center rounded-full border px-2.5 py-0.5 font-mono text-[11px]"
                style={{
                  borderColor: "var(--border)",
                  backgroundColor: "var(--bg-elevated)",
                  color: "var(--text-soft)",
                }}
              >
                {displayPath}
              </span>
            </>
          )}
        </div>
      </div>
    );
  }

  return (
    <img
      src={src}
      alt={alt}
      loading={loading}
      decoding="async"
      fetchPriority={loading === "eager" ? "high" : "auto"}
      onError={() => setFailedSrc(src)}
      ref={imageRef}
      className={`smart-image h-full w-full ${loadedSrc === src ? "is-loaded" : ""} ${imgClassName} ${className}`}
      onLoad={() => setLoadedSrc(src)}
    />
  );
}
