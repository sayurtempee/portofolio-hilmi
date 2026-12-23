import { useEffect, useState } from "react";
import {
  Activity,
  AlertCircle,
  ArrowUpRight,
  GitBranch,
  GitCommitHorizontal,
  GitFork,
  RefreshCw,
  Rocket,
  Star,
} from "lucide-react";
import { siteConfig } from "../data/portfolioData";
import { useGitHubData } from "../hooks/useGitHubData";
import {
  updatePointerPosition,
  useScrollReveal,
} from "../hooks/useScrollReveal";
import { SectionHeading } from "./SectionHeading";
import { GitHubIcon } from "./SocialIcons";

const LANGUAGE_DOTS = {
  JavaScript: "#c4a35a",
  TypeScript: "#5b89a8",
  PHP: "#7b7fa8",
  HTML: "#b87662",
  CSS: "#6c8ea4",
  Shell: "#6e9887",
  Python: "#6d8fb3",
  Vue: "#639c88",
};
const CURRENT_YEAR = new Date().getFullYear();

function formatRelativeTime(isoDate, nowMs = Date.now()) {
  if (!isoDate) return "";
  const date = new Date(isoDate);
  if (Number.isNaN(date.getTime())) return "";
  const diffSec = Math.max(0, Math.floor((nowMs - date.getTime()) / 1000));
  if (diffSec < 60) return "baru saja";
  const diffMin = Math.floor(diffSec / 60);
  if (diffMin < 60) return `${diffMin} menit lalu`;
  const diffHour = Math.floor(diffMin / 60);
  if (diffHour < 24) return `${diffHour} jam lalu`;
  const diffDay = Math.floor(diffHour / 24);
  if (diffDay < 30) return `${diffDay} hari lalu`;
  return date.toLocaleDateString("id-ID", {
    day: "2-digit",
    month: "short",
    year: "numeric",
  });
}

function formatAbsoluteDateTime(isoDate) {
  if (!isoDate) return "";
  const date = new Date(isoDate);
  if (Number.isNaN(date.getTime())) return "";
  return date.toLocaleString("id-ID", {
    day: "2-digit",
    month: "short",
    year: "numeric",
    hour: "2-digit",
    minute: "2-digit",
  });
}

function getLevelStyle(level) {
  if (level <= 0) {
    return {
      backgroundColor: "var(--bg-subtle)",
      borderColor: "var(--border)",
    };
  }
  if (level === 1) {
    return {
      backgroundColor: "color-mix(in srgb, var(--accent) 26%, transparent)",
      borderColor: "color-mix(in srgb, var(--accent) 32%, transparent)",
    };
  }
  if (level === 2) {
    return {
      backgroundColor: "color-mix(in srgb, var(--accent) 50%, transparent)",
      borderColor: "color-mix(in srgb, var(--accent) 56%, transparent)",
    };
  }
  if (level === 3) {
    return {
      backgroundColor: "color-mix(in srgb, var(--accent) 76%, transparent)",
      borderColor: "color-mix(in srgb, var(--accent) 82%, transparent)",
    };
  }
  return {
    backgroundColor: "var(--accent)",
    borderColor: "var(--accent)",
  };
}

export function GitHubActivity() {
  const {
    loading,
    error,
    isRateLimited,
    contributionError,
    profile,
    repos,
    activities,
    contributions,
    fetchedAt,
    usingFallback,
    refresh,
  } = useGitHubData(siteConfig.githubUsername);

  const [now, setNow] = useState(() => Date.now());

  useEffect(() => {
    const updateNow = () => setNow(Date.now());
    const intervalId = window.setInterval(updateNow, 60_000);
    const handleVisibilityChange = () => {
      if (document.visibilityState === "visible") {
        updateNow();
      }
    };
    document.addEventListener("visibilitychange", handleVisibilityChange);

    return () => {
      window.clearInterval(intervalId);
      document.removeEventListener("visibilitychange", handleVisibilityChange);
    };
  }, []);

  const { ref: contentRef, isVisible } = useScrollReveal();
  const {
    ref: contributionRef,
    isVisible: contributionVisible,
  } = useScrollReveal();
  const { ref: profileRef, isVisible: profileVisible, style: profileReveal } =
    useScrollReveal({ stagger: 70, index: 0 });
  const {
    ref: activityRef,
    isVisible: activityVisible,
    style: activityReveal,
  } = useScrollReveal({ stagger: 70, index: 1 });
  const { ref: reposRef, isVisible: reposVisible } = useScrollReveal();
  const visibleRepos = repos.slice(0, 6);
  const totalStars = repos.reduce(
    (sum, repo) => sum + (repo.stargazers_count || 0),
    0
  );

  return (
    <section
      id="github"
      className="border-t py-16 sm:py-20"
      style={{ borderColor: "var(--border)" }}
    >
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <SectionHeading
          eyebrow="GitHub & Contribution Activity"
          title={`Aktivitas kode @${siteConfig.githubUsername}`}
          description="Kalender kontribusi publik tahunan dari seluruh repositori akun GitHub, beserta aktivitas terbaru."
          action={
            <div className="flex flex-wrap items-center gap-2">
              <button
                type="button"
                onClick={refresh}
                disabled={loading}
                className="inline-flex cursor-pointer items-center gap-1.5 rounded-full border px-3.5 py-2 text-xs font-medium transition-transform duration-220 ease-[cubic-bezier(0.22,1,0.36,1)] hover:-translate-y-0.5 active:scale-95 disabled:opacity-60"
                style={{
                  backgroundColor: "var(--bg-elevated)",
                  borderColor: "var(--border-strong)",
                  color: "var(--text)",
                }}
              >
                <RefreshCw
                  className={`h-3.5 w-3.5 ${loading ? "animate-spin" : ""}`}
                />
                Perbarui
              </button>
              <a
                href={`https://github.com/${siteConfig.githubUsername}`}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-1.5 rounded-full border px-3.5 py-2 text-xs font-medium transition-transform duration-220 ease-[cubic-bezier(0.22,1,0.36,1)] hover:-translate-y-0.5"
                style={{
                  backgroundColor: "var(--accent)",
                  borderColor: "var(--accent)",
                  color: "var(--accent-contrast)",
                }}
              >
                <GitHubIcon className="h-3.5 w-3.5" />
                Profil GitHub
              </a>
            </div>
          }
        />

        {/* Auto-deploy dengan GitHub Actions */}
        <div
          className="surface-card mt-8 flex flex-col gap-4 rounded-2xl p-5 sm:flex-row sm:items-center sm:justify-between"
          style={{
            backgroundColor: "var(--bg-elevated)",
          }}
        >
          <div className="flex items-start gap-3.5">
            <div
              className="mt-0.5 flex h-9 w-9 shrink-0 items-center justify-center rounded-xl border"
              style={{
                backgroundColor: "var(--accent-soft)",
                borderColor: "var(--accent-border)",
                color: "var(--accent)",
              }}
            >
              <Rocket className="h-4 w-4" strokeWidth={1.75} />
            </div>
            <div>
              <p
                className="text-sm font-semibold"
                style={{ color: "var(--text)" }}
              >
                GitHub Actions · Auto-deploy
              </p>
              <p
                className="mt-1 text-xs leading-relaxed sm:text-[13px]"
                style={{ color: "var(--text-muted)" }}
              >
                Saya mengatur workflow untuk build dan deploy portofolio ini
                secara otomatis.
              </p>
            </div>
          </div>

          <a
            href={`https://github.com/${siteConfig.githubRepo}/actions`}
            target="_blank"
            rel="noreferrer"
            className="surface-subtle inline-flex shrink-0 items-center gap-1.5 self-start rounded-full px-3 py-1.5 font-mono text-[11px] font-medium transition-colors hover:opacity-80 sm:self-center"
            style={{ color: "var(--text)" }}
          >
            <GitHubIcon className="h-3.5 w-3.5" />
            Lihat workflow
            <ArrowUpRight className="h-3 w-3" />
          </a>
        </div>

        {/* Pesan fallback / rate-limit */}
        {error && (
          <div
            role="status"
            className="mt-5 flex items-start gap-3 rounded-2xl border p-4 text-xs leading-relaxed sm:text-sm"
            style={{
              backgroundColor: "var(--bg-elevated)",
              borderColor: "var(--accent-border)",
              color: "var(--text-muted)",
            }}
          >
            <AlertCircle
              className="mt-0.5 h-4 w-4 shrink-0"
              style={{ color: "var(--accent)" }}
            />
            <div>
              <p className="font-medium" style={{ color: "var(--text)" }}>
                {isRateLimited
                  ? "Rate-limit GitHub API tercapai"
                  : "Data aktivitas GitHub belum dapat dimuat"}
              </p>
              <p className="mt-0.5">{error}</p>
            </div>
          </div>
        )}

        <div
          ref={contributionRef}
          className={`reveal surface-card mt-6 rounded-2xl p-4 sm:p-5 ${
            contributionVisible ? "is-visible" : ""
          }`}
          style={{ "--reveal-delay": "40ms" }}
        >
          <div className="flex flex-wrap items-start justify-between gap-3">
            <div>
              <div className="flex items-center gap-2">
                <Activity
                  className="h-4 w-4"
                  style={{ color: "var(--accent)" }}
                />
                <h3
                  className="text-sm font-semibold"
                  style={{ color: "var(--text)" }}
                >
                  Kontribusi GitHub {contributions?.year ?? CURRENT_YEAR}
                </h3>
              </div>
              <p
                className="mt-1 text-xs"
                style={{ color: "var(--text-muted)" }}
              >
                Aktivitas dari semua repositori yang tampil pada profil GitHub publik. Geser ke samping untuk melihat seluruh tahun.
              </p>
            </div>
            {contributions && (
              <p
                className="font-mono text-sm font-semibold"
                style={{ color: "var(--text)" }}
              >
                {contributions.totalContributions.toLocaleString("id-ID")} kontribusi
              </p>
            )}
          </div>

          {loading && !contributions ? (
            <div className="skeleton mt-4 h-28 w-full rounded-xl" />
          ) : contributions ? (
            <>
              <div className="mt-4 overflow-x-auto pb-1 no-scrollbar">
                <div className="w-max">
                  <div
                    className="mb-1 grid h-4 items-start gap-x-1"
                    style={{
                      gridTemplateColumns: `repeat(${contributions.weeks.length}, 10px)`,
                    }}
                  >
                    {contributions.monthLabels.map(({ label, weekIndex }) => (
                      <span
                        key={label}
                        className="whitespace-nowrap font-mono text-[10px]"
                        style={{ gridColumn: `${weekIndex + 1} / span 4` }}
                      >
                        {label}
                      </span>
                    ))}
                  </div>

                  <div
                    className="flex gap-1"
                    role="img"
                    aria-label={`${contributions.totalContributions} kontribusi publik pada ${contributions.year} di seluruh repositori`}
                  >
                    {contributions.weeks.map((week) => (
                      <div key={week[0].key} className="grid grid-rows-7 gap-1">
                        {week.map((day) => (
                          <span
                            key={day.key}
                            title={
                              day.isFuture
                                ? ""
                                : `${day.count} kontribusi pada ${day.label}`
                            }
                            className="h-2.5 w-2.5 rounded-[3px] border sm:h-3 sm:w-3"
                            style={getLevelStyle(day.level)}
                          />
                        ))}
                      </div>
                    ))}
                  </div>
                </div>
              </div>

              <div
                className="mt-3 flex flex-wrap items-center justify-between gap-2 text-[11px]"
                style={{ color: "var(--text-soft)" }}
              >
                <span>
                  Kalender kontribusi publik · {contributions.year}
                </span>
                <div className="flex items-center gap-1">
                  <span>Sedikit</span>
                  {[0, 1, 2, 3, 4].map((level) => (
                    <span
                      key={level}
                      className="h-2.5 w-2.5 rounded-[3px] border"
                      style={getLevelStyle(level)}
                    />
                  ))}
                  <span>Banyak</span>
                </div>
              </div>
            </>
          ) : (
            <p
              className="mt-4 rounded-xl border p-3 text-xs leading-relaxed"
              role="status"
              style={{
                color: "var(--text-muted)",
                borderColor: "var(--border)",
                backgroundColor: "var(--bg-subtle)",
              }}
            >
              {contributionError ||
                "Kalender kontribusi tahunan belum tersedia."}{" "}
              Silakan lihat{" "}
              <a
                href={`https://github.com/${siteConfig.githubUsername}`}
                target="_blank"
                rel="noreferrer"
                className="font-medium underline underline-offset-2"
                style={{ color: "var(--accent)" }}
              >
                grafik kontribusi di profil GitHub
              </a>
              .
            </p>
          )}
        </div>

        <div
          ref={contentRef}
          className={`reveal mt-6 grid gap-6 lg:grid-cols-12 ${
            isVisible ? "is-visible" : ""
          }`}
        >
          {/* Kolom Kiri: Profil ringkas + Contribution Heatmap + Event Terbaru */}
          <div className="flex flex-col gap-5 lg:col-span-5">
            {/* Ringkasan profil */}
            <div
              ref={profileRef}
              className={`reveal surface-card rounded-2xl p-5 ${
                profileVisible ? "is-visible" : ""
              }`}
              style={profileReveal}
            >
              {loading && !profile ? (
                <div className="space-y-3">
                  <div className="flex items-center gap-3">
                    <div className="skeleton h-12 w-12 rounded-full" />
                    <div className="flex-1 space-y-2">
                      <div className="skeleton h-4 w-32 rounded" />
                      <div className="skeleton h-3 w-24 rounded" />
                    </div>
                  </div>
                  <div className="skeleton h-10 w-full rounded-xl" />
                </div>
              ) : (
                <>
                  <div className="flex items-center gap-3.5">
                    {profile?.avatar_url ? (
                      <img
                        src={profile.avatar_url}
                        alt={`Avatar GitHub ${siteConfig.githubUsername}`}
                        className="h-12 w-12 rounded-full border object-cover"
                        style={{ borderColor: "var(--border)" }}
                      />
                    ) : (
                      <div
                        className="flex h-12 w-12 items-center justify-center rounded-full border font-mono text-sm font-semibold"
                        style={{
                          backgroundColor: "var(--accent-soft)",
                          borderColor: "var(--accent-border)",
                          color: "var(--accent)",
                        }}
                      >
                        ST
                      </div>
                    )}
                    <div className="min-w-0 flex-1">
                      <p
                        className="truncate text-sm font-semibold"
                        style={{ color: "var(--text)" }}
                      >
                        {profile?.name || siteConfig.githubUsername}
                      </p>
                      <p
                        className="truncate font-mono text-xs"
                        style={{ color: "var(--text-soft)" }}
                      >
                        @{siteConfig.githubUsername}
                      </p>
                    </div>
                  </div>

                  {profile?.bio && (
                    <p
                      className="mt-3 text-xs leading-relaxed"
                      style={{ color: "var(--text-muted)" }}
                    >
                      {profile.bio}
                    </p>
                  )}

                  <div
                    className="mt-4 grid grid-cols-3 gap-2 border-t pt-4 text-center"
                    style={{ borderColor: "var(--border)" }}
                  >
                    <div>
                      <p
                        className="text-base font-semibold"
                        style={{ color: "var(--text)" }}
                      >
                        {profile?.public_repos ?? repos.length}
                      </p>
                      <p
                        className="text-[11px]"
                        style={{ color: "var(--text-soft)" }}
                      >
                        Repo Publik
                      </p>
                    </div>
                    <div>
                      <p
                        className="text-base font-semibold"
                        style={{ color: "var(--text)" }}
                      >
                        {profile?.followers ?? 0}
                      </p>
                      <p
                        className="text-[11px]"
                        style={{ color: "var(--text-soft)" }}
                      >
                        Followers
                      </p>
                    </div>
                    <div>
                      <p
                        className="text-base font-semibold"
                        style={{ color: "var(--text)" }}
                      >
                        {totalStars}
                      </p>
                      <p
                        className="text-[11px]"
                        style={{ color: "var(--text-soft)" }}
                      >
                        Total Star
                      </p>
                    </div>
                  </div>
                </>
              )}
            </div>

            {/* Aktivitas / Event Terbaru */}
            <div
              ref={activityRef}
              className={`reveal surface-card rounded-2xl p-5 ${
                activityVisible ? "is-visible" : ""
              }`}
              style={activityReveal}
            >
              <div className="flex items-center justify-between gap-2">
                <div className="flex items-center gap-2">
                  <GitCommitHorizontal
                    className="h-4 w-4"
                    style={{ color: "var(--accent)" }}
                  />
                  <h3
                    className="text-sm font-semibold"
                    style={{ color: "var(--text)" }}
                  >
                    Aktivitas Terbaru
                  </h3>
                </div>
                {fetchedAt && (
                  <time
                    dateTime={fetchedAt}
                    title={`Sinkronisasi terakhir: ${formatAbsoluteDateTime(fetchedAt)}`}
                    className="font-mono text-[10px]"
                    style={{ color: "var(--text-soft)" }}
                  >
                    {usingFallback ? "Cache: " : "Sinkron: "}
                    {formatRelativeTime(fetchedAt, now)}
                  </time>
                )}
              </div>

              {loading && activities.length === 0 ? (
                <div className="mt-4 space-y-2.5">
                  {[0, 1, 2].map((i) => (
                    <div key={i} className="skeleton h-10 w-full rounded-xl" />
                  ))}
                </div>
              ) : activities.length === 0 ? (
                <p
                  className="mt-4 text-xs leading-relaxed"
                  style={{ color: "var(--text-muted)" }}
                >
                  {usingFallback
                    ? "Daftar aktivitas event sementara tidak tersedia. Kunjungi profil GitHub untuk melihat riwayat commit lengkap."
                    : "Belum ada aktivitas publik terbaru yang tercatat oleh GitHub Events API."}
                </p>
              ) : (
                <ul className="mt-4 space-y-3">
                  {activities.map((item) => (
                    <li
                      key={item.id}
                      className="flex items-start justify-between gap-3 border-b pb-3 last:border-b-0 last:pb-0"
                      style={{ borderColor: "var(--border)" }}
                    >
                      <div className="min-w-0">
                        <p
                          className="text-xs font-medium"
                          style={{ color: "var(--text)" }}
                        >
                          {item.action}
                        </p>
                        <a
                          href={item.repoUrl}
                          target="_blank"
                          rel="noreferrer"
                          className="mt-0.5 inline-block truncate font-mono text-[11px] hover:underline"
                          style={{ color: "var(--accent)" }}
                        >
                          {item.repoName}
                        </a>
                        {item.detail && (
                          <p
                            className="mt-0.5 truncate text-[11px]"
                            style={{ color: "var(--text-muted)" }}
                          >
                            “{item.detail}”
                          </p>
                        )}
                      </div>
                      {item.date && (
                        <time
                          dateTime={item.date}
                          title={formatAbsoluteDateTime(item.date)}
                          className="shrink-0 font-mono text-[10px]"
                          style={{ color: "var(--text-soft)" }}
                        >
                          {formatRelativeTime(item.date, now)}
                        </time>
                      )}
                    </li>
                  ))}
                </ul>
              )}
            </div>
          </div>

          {/* Kolom Kanan: Daftar Repositori Publik */}
          <div
            ref={reposRef}
            className={`reveal lg:col-span-7 ${
              reposVisible ? "is-visible" : ""
            }`}
          >
            <div className="flex items-center justify-between pb-3">
              <div className="flex items-center gap-2">
                <GitBranch
                  className="h-4 w-4"
                  style={{ color: "var(--accent)" }}
                />
                <h3
                  className="text-sm font-semibold"
                  style={{ color: "var(--text)" }}
                >
                  Repositori Publik
                </h3>
              </div>
              <span
                className="font-mono text-xs"
                style={{ color: "var(--text-soft)" }}
              >
                {visibleRepos.length} ditampilkan
              </span>
            </div>

            {loading && repos.length <= 1 ? (
              <div className="grid gap-4 sm:grid-cols-2">
                {[0, 1, 2, 3].map((i) => (
                  <div key={i} className="skeleton h-36 rounded-2xl" />
                ))}
              </div>
            ) : (
              <div
                className={`grid gap-4 sm:grid-cols-2 ${
                  reposVisible ? "repo-grid-enter" : ""
                }`}
              >
                {visibleRepos.map((repo, index) => {
                  const isMainRepo = repo.name === "portofolio-hilmi";
                  const langColor =
                    LANGUAGE_DOTS[repo.language] || "var(--accent)";

                  return (
                    <a
                      key={repo.id}
                      href={repo.html_url}
                      target="_blank"
                      rel="noreferrer"
                      onPointerMove={updatePointerPosition}
                      className="repo-card group cursor-border-glow spotlight-surface surface-card surface-card-interactive flex h-full flex-col justify-between rounded-2xl p-5"
                      style={{
                        "--repo-delay": `${index * 55}ms`,
                        ...(isMainRepo
                          ? { borderColor: "var(--accent-border)" }
                          : {}),
                      }}
                    >
                      <div>
                        <div className="flex items-start justify-between gap-2">
                          <h4
                            className="truncate text-sm font-semibold tracking-tight transition-opacity duration-220 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:opacity-80"
                            style={{
                              color: isMainRepo
                                ? "var(--accent)"
                                : "var(--text)",
                            }}
                          >
                            {repo.name}
                          </h4>
                          <ArrowUpRight
                            className="h-4 w-4 shrink-0 transition-transform duration-220 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                            style={{ color: "var(--text-soft)" }}
                          />
                        </div>

                        {isMainRepo && (
                          <span
                            className="mt-1.5 inline-flex items-center rounded-full border px-2 py-0.5 font-mono text-[10px]"
                            style={{
                              backgroundColor: "var(--accent-soft)",
                              borderColor: "var(--accent-border)",
                              color: "var(--accent)",
                            }}
                          >
                            Repo Utama Portofolio
                          </span>
                        )}

                        <p
                          className="mt-2.5 line-clamp-2 text-xs leading-relaxed"
                          style={{ color: "var(--text-muted)" }}
                        >
                          {repo.description ||
                            "Repositori publik pada akun GitHub sayurtempee."}
                        </p>
                      </div>

                      <div
                        className="mt-4 flex flex-wrap items-center justify-between gap-2 border-t pt-3 font-mono text-[11px]"
                        style={{
                          borderColor: "var(--border)",
                          color: "var(--text-soft)",
                        }}
                      >
                        <div className="flex items-center gap-3">
                          {repo.language && (
                            <span className="inline-flex items-center gap-1.5">
                              <span
                                className="language-indicator h-2.5 w-2.5 rounded-full"
                                style={{ backgroundColor: langColor }}
                              />
                              {repo.language}
                            </span>
                          )}
                          <span className="inline-flex items-center gap-1">
                            <Star className="h-3 w-3" />
                            {repo.stargazers_count ?? 0}
                          </span>
                          <span className="inline-flex items-center gap-1">
                            <GitFork className="h-3 w-3" />
                            {repo.forks_count ?? 0}
                          </span>
                        </div>
                        {repo.pushed_at && (
                          <time
                            dateTime={repo.pushed_at}
                            title={`Push terakhir: ${formatAbsoluteDateTime(repo.pushed_at)}`}
                          >
                            {formatRelativeTime(repo.pushed_at, now)}
                          </time>
                        )}
                      </div>
                    </a>
                  );
                })}
              </div>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
