import { useCallback, useEffect, useState } from "react";
import { fallbackGithubRepos } from "../data/portfolioData";

const CACHE_TTL_MS = 10 * 60 * 1000; // 10 menit
const DAY_MS = 24 * 60 * 60 * 1000;

function getCacheKey(username, year) {
  return `porto-gh-cache-v2-${username}-${year}`;
}

function readCache(username, year) {
  try {
    const raw = window.sessionStorage.getItem(getCacheKey(username, year));
    if (!raw) return null;
    const parsed = JSON.parse(raw);
    if (!parsed || Date.now() - parsed.timestamp > CACHE_TTL_MS) return null;
    return parsed.data;
  } catch {
    return null;
  }
}

function writeCache(username, year, data) {
  try {
    window.sessionStorage.setItem(
      getCacheKey(username, year),
      JSON.stringify({ timestamp: Date.now(), data })
    );
  } catch {
    // Abaikan jika sessionStorage penuh/diblokir
  }
}

function toDateKey(date) {
  return date.toISOString().slice(0, 10);
}

function buildContributionWeeks(contributions, year) {
  const contributionsByDate = new Map();
  for (const contribution of contributions) {
    if (!/^\d{4}-\d{2}-\d{2}$/.test(contribution.date || "")) continue;
    const date = new Date(`${contribution.date}T00:00:00Z`);
    const count = Number(contribution.count);
    const level = Number(contribution.level);
    if (
      Number.isNaN(date.getTime()) ||
      date.getUTCFullYear() !== year ||
      !Number.isFinite(count) ||
      count < 0 ||
      !Number.isInteger(level) ||
      level < 0 ||
      level > 4
    ) {
      continue;
    }
    contributionsByDate.set(contribution.date, { count, level });
  }

  const yearStart = new Date(Date.UTC(year, 0, 1));
  const yearEnd = new Date(Date.UTC(year, 11, 31));
  const gridStart = new Date(yearStart);
  gridStart.setUTCDate(gridStart.getUTCDate() - gridStart.getUTCDay());
  const gridEnd = new Date(yearEnd);
  gridEnd.setUTCDate(gridEnd.getUTCDate() + (6 - gridEnd.getUTCDay()));
  const today = new Date();
  today.setUTCHours(0, 0, 0, 0);
  const weeks = [];
  let totalContributions = 0;

  for (
    let weekStart = new Date(gridStart);
    weekStart <= gridEnd;
    weekStart.setUTCDate(weekStart.getUTCDate() + 7)
  ) {
    const days = [];
    for (let d = 0; d < 7; d += 1) {
      const cellDate = new Date(weekStart);
      cellDate.setUTCDate(weekStart.getUTCDate() + d);
      const key = toDateKey(cellDate);
      const isOutsideYear = cellDate.getUTCFullYear() !== year;
      const isFuture = cellDate > today;
      const contribution =
        !isOutsideYear && !isFuture ? contributionsByDate.get(key) : null;
      const count = contribution?.count ?? 0;

      if (!isOutsideYear && !isFuture) {
        totalContributions += count;
      }

      days.push({
        key,
        label: cellDate.toLocaleDateString("id-ID", {
          day: "numeric",
          month: "short",
          year: "numeric",
          timeZone: "UTC",
        }),
        count,
        level: contribution?.level ?? 0,
        isOutsideYear,
        isFuture: isOutsideYear || isFuture,
      });
    }
    weeks.push(days);
  }

  const monthLabels = Array.from({ length: 12 }, (_, month) => {
    const monthStart = new Date(Date.UTC(year, month, 1));
    const dayOffset = (monthStart.getTime() - gridStart.getTime()) / DAY_MS;
    return {
      label: monthStart.toLocaleDateString("id-ID", {
        month: "short",
        timeZone: "UTC",
      }),
      weekIndex: Math.floor(dayOffset / 7),
    };
  });

  return { year, weeks, monthLabels, totalContributions };
}

function hasCompleteContributionYear(contributions, year) {
  const expectedDays =
    (Date.UTC(year + 1, 0, 1) - Date.UTC(year, 0, 1)) / DAY_MS;
  const dates = new Set(
    contributions
      .map((contribution) => contribution?.date)
      .filter(
        (date) =>
          typeof date === "string" &&
          date.startsWith(`${year}-`) &&
          /^\d{4}-\d{2}-\d{2}$/.test(date)
      )
  );
  return dates.size === expectedDays;
}

function summarizeEvent(event) {
  const repoName = event.repo?.name?.split("/")[1] || event.repo?.name || "repository";
  const repoUrl = event.repo?.name
    ? `https://github.com/${event.repo.name}`
    : "#";
  const date = event.created_at;

  switch (event.type) {
    case "PushEvent": {
      const count =
        event.payload?.size ?? event.payload?.commits?.length ?? 1;
      const firstMessage = event.payload?.commits?.[0]?.message
        ?.split("\n")[0]
        ?.trim();
      const branch = event.payload?.ref?.replace("refs/heads/", "") || "main";
      return {
        id: event.id,
        type: "push",
        action: `Push ${count} commit ke ${branch}`,
        repoName,
        repoUrl,
        detail: firstMessage || null,
        date,
      };
    }
    case "CreateEvent": {
      const refType = event.payload?.ref_type || "resource";
      const ref = event.payload?.ref ? ` ${event.payload.ref}` : "";
      return {
        id: event.id,
        type: "create",
        action: `Membuat ${refType}${ref}`,
        repoName,
        repoUrl,
        detail: null,
        date,
      };
    }
    case "PullRequestEvent": {
      const prAction = event.payload?.action || "update";
      return {
        id: event.id,
        type: "pr",
        action: `Pull request (${prAction})`,
        repoName,
        repoUrl,
        detail: event.payload?.pull_request?.title || null,
        date,
      };
    }
    case "IssuesEvent": {
      return {
        id: event.id,
        type: "issue",
        action: `Issue (${event.payload?.action || "update"})`,
        repoName,
        repoUrl,
        detail: event.payload?.issue?.title || null,
        date,
      };
    }
    case "WatchEvent":
      return {
        id: event.id,
        type: "star",
        action: "Memberi bintang",
        repoName,
        repoUrl,
        detail: null,
        date,
      };
    case "ForkEvent":
      return {
        id: event.id,
        type: "fork",
        action: "Melakukan fork",
        repoName,
        repoUrl,
        detail: null,
        date,
      };
    default:
      return {
        id: event.id,
        type: "other",
        action: event.type?.replace(/Event$/, "") || "Aktivitas",
        repoName,
        repoUrl,
        detail: null,
        date,
      };
  }
}

async function loadGitHubSnapshot(username, primaryRepoName, force, signal) {
  const year = new Date().getFullYear();
  if (!force) {
    const cached = readCache(username, year);
    if (cached) {
      return { ...cached, loading: false };
    }
  }

  const headers = { Accept: "application/vnd.github+json" };
  const [userRes, reposRes, eventsRes, contributionResult] = await Promise.all([
    fetch(`https://api.github.com/users/${username}`, {
      headers,
      signal,
    }),
    fetch(
      `https://api.github.com/users/${username}/repos?sort=updated&per_page=30`,
      { headers, signal }
    ),
    fetch(
      `https://api.github.com/users/${username}/events/public?per_page=100`,
      { headers, signal }
    ),
    fetch(
      `https://github-contributions-api.jogruber.de/v4/${encodeURIComponent(
        username
      )}?y=${year}`,
      { signal }
    ).then(
      (response) => ({ response }),
      (error) => ({ error })
    ),
  ]);

  const responses = [userRes, reposRes, eventsRes];
  const rateLimited = responses.some(
    (r) =>
      r.status === 403 && r.headers.get("X-RateLimit-Remaining") === "0"
  );

  if (rateLimited) {
    throw Object.assign(
      new Error(
        "Batas permintaan GitHub API publik sementara tercapai. Menampilkan data fallback agar halaman tetap informatif."
      ),
      { isRateLimited: true }
    );
  }

  if (!userRes.ok || !reposRes.ok) {
    throw new Error(
      "Tidak dapat memuat data terbaru dari GitHub API saat ini. Menampilkan informasi fallback."
    );
  }

  const profileData = await userRes.json();
  const reposRaw = await reposRes.json();
  const eventsRaw = eventsRes.ok ? await eventsRes.json() : [];
  let contributions = null;
  let contributionError = null;
  if ("error" in contributionResult) {
    if (signal?.aborted) throw contributionResult.error;
    contributionError = `Kalender kontribusi GitHub tahun ${year} tidak dapat dimuat.`;
  } else if (!contributionResult.response.ok) {
    contributionError = `Layanan kalender kontribusi GitHub mengembalikan HTTP ${contributionResult.response.status}.`;
  } else {
    try {
      const contributionData = await contributionResult.response.json();
      if (!Array.isArray(contributionData?.contributions)) {
        contributionError = `Data kalender kontribusi GitHub tahun ${year} tidak tersedia dalam format yang diharapkan.`;
      } else if (
        !hasCompleteContributionYear(contributionData.contributions, year)
      ) {
        contributionError = `Data kalender kontribusi GitHub tahun ${year} belum mencakup satu tahun penuh.`;
      } else {
        contributions = buildContributionWeeks(
          contributionData.contributions,
          year
        );
      }
    } catch (error) {
      if (signal?.aborted) throw error;
      contributionError = `Gagal membaca kalender kontribusi GitHub tahun ${year}.`;
    }
  }

  // Prioritaskan repo utama portofolio lalu urutkan berdasarkan pembaruan terbaru
  const sortedRepos = (Array.isArray(reposRaw) ? reposRaw : [])
    .filter((repo) => !repo.archived)
    .sort((a, b) => {
      if (a.name === primaryRepoName) return -1;
      if (b.name === primaryRepoName) return 1;
      return (
        new Date(b.pushed_at || b.updated_at) -
        new Date(a.pushed_at || a.updated_at)
      );
    });

  const safeEvents = Array.isArray(eventsRaw) ? eventsRaw : [];
  const activities = safeEvents.slice(0, 6).map(summarizeEvent);

  const nextData = {
    error: null,
    contributionError,
    isRateLimited: false,
    profile: profileData,
    repos: sortedRepos.length > 0 ? sortedRepos : fallbackGithubRepos,
    activities,
    contributions,
    fetchedAt: new Date().toISOString(),
    usingFallback: false,
  };

  if (contributions) writeCache(username, year, nextData);
  return { ...nextData, loading: false };
}

export function useGitHubData(username, primaryRepoName = "portofolio-hilmi") {
  const [state, setState] = useState({
    loading: true,
    error: null,
    contributionError: null,
    isRateLimited: false,
    profile: null,
    repos: fallbackGithubRepos,
    activities: [],
    contributions: null,
    fetchedAt: null,
    usingFallback: false,
  });

  useEffect(() => {
    const controller = new AbortController();

    loadGitHubSnapshot(username, primaryRepoName, false, controller.signal)
      .then((nextState) => {
        if (!controller.signal.aborted) {
          setState(nextState);
        }
      })
      .catch((err) => {
        if (err.name === "AbortError" || controller.signal.aborted) return;
        setState({
          loading: false,
          error:
            err.message ||
            "Koneksi ke GitHub API sedang bermasalah. Coba muat ulang beberapa saat lagi.",
          contributionError: null,
          isRateLimited: Boolean(err.isRateLimited),
          profile: null,
          repos: fallbackGithubRepos,
          activities: [],
          contributions: null,
          fetchedAt: null,
          usingFallback: true,
        });
      });

    return () => controller.abort();
  }, [username, primaryRepoName]);

  const refresh = useCallback(() => {
    setState((prev) => ({
      ...prev,
      loading: true,
      error: null,
      contributionError: null,
      isRateLimited: false,
    }));

    loadGitHubSnapshot(username, primaryRepoName, true)
      .then((nextState) => setState(nextState))
      .catch((err) => {
        setState({
          loading: false,
          error:
            err.message ||
            "Koneksi ke GitHub API sedang bermasalah. Coba muat ulang beberapa saat lagi.",
          contributionError: null,
          isRateLimited: Boolean(err.isRateLimited),
          profile: null,
          repos: fallbackGithubRepos,
          activities: [],
          contributions: null,
          fetchedAt: null,
          usingFallback: true,
        });
      });
  }, [username, primaryRepoName]);

  return { ...state, refresh };
}
