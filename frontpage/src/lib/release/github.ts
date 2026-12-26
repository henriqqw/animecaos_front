// Server-only: the single source of truth for "the latest version".
// Pages that display a version and the routes that serve downloads both read the release GitHub
// marks as "Latest", with the same asset matchers, so what the site shows is what users download.
import { FALLBACK_RELEASE, type LatestRelease } from "./types";

const REPO = "henriqqw/AnimeCaos";
const API_BASE = `https://api.github.com/repos/${REPO}`;
const ASSET_PATH_PREFIX = `/${REPO}/releases/download/`;

export const RELEASES_PAGE_URL = `https://github.com/${REPO}/releases/latest`;

/** How long displayed release data may be cached, in seconds. Download redirects never cache. */
export const DISPLAY_REVALIDATE_SECONDS = 300;

export interface GithubAsset {
  name: string;
  browser_download_url: string;
  download_count: number;
  size: number;
}

export interface GithubRelease {
  tag_name: string;
  prerelease: boolean;
  published_at: string;
  body: string | null;
  assets: GithubAsset[];
}

/** Seconds to revalidate in the Next.js data cache, or "no-store" for an always-fresh read. */
export type GithubCache = number | "no-store";

async function githubJson<T>(path: string, cache: GithubCache): Promise<T | null> {
  const headers: Record<string, string> = {
    Accept: "application/vnd.github+json",
    "X-GitHub-Api-Version": "2022-11-28",
  };
  // Optional and server-side only: lifts the anonymous limit (60 requests/hour per IP, and
  // Vercel functions share IPs) to 5,000/hour.
  const token = process.env.GITHUB_TOKEN;
  if (token) headers.Authorization = `Bearer ${token}`;

  try {
    const res = await fetch(
      `${API_BASE}${path}`,
      cache === "no-store" ? { headers, cache: "no-store" } : { headers, next: { revalidate: cache } },
    );
    return res.ok ? ((await res.json()) as T) : null;
  } catch {
    return null;
  }
}

export const fetchLatestRelease = (cache: GithubCache) => githubJson<GithubRelease>("/releases/latest", cache);

export const fetchReleases = (cache: GithubCache) => githubJson<GithubRelease[]>("/releases?per_page=100", cache);

export const findWindowsInstaller = (release: GithubRelease) =>
  release.assets?.find((asset) => /windows.*setup\.exe$/i.test(asset.name));

export const findLinuxAppImage = (release: GithubRelease) =>
  release.assets?.find((asset) => asset.name.toLowerCase().endsWith(".appimage"));

// Anchored at the end so the .apk.sha256 checksum never matches.
export const findAndroidApk = (release: GithubRelease) =>
  release.assets?.find((asset) => /android.*\.apk$/i.test(asset.name));

/** Redirect targets must be this repository's release assets on github.com. */
export function isTrustedAssetUrl(url: string): boolean {
  try {
    const parsed = new URL(url);
    return parsed.protocol === "https:" && parsed.hostname === "github.com" && parsed.pathname.startsWith(ASSET_PATH_PREFIX);
  } catch {
    return false;
  }
}

/** SemVer pre-release tags (v3.0.6-rc4) count as pre-releases even when GitHub isn't told so. */
export const isPrerelease = (release: Pick<GithubRelease, "tag_name" | "prerelease">) =>
  release.prerelease || /^v?\d+\.\d+\.\d+-/.test(release.tag_name);

export function toLatestRelease(release: GithubRelease, changelog: string[] = []): LatestRelease {
  return {
    tag: release.tag_name,
    version: release.tag_name.replace(/^v/, ""),
    windows_url: "/api/download/windows",
    windows_size_bytes: findWindowsInstaller(release)?.size ?? null,
    linux_filename: findLinuxAppImage(release)?.name ?? null,
    linux_url: "/api/download/linux",
    linux_size_bytes: findLinuxAppImage(release)?.size ?? null,
    android_url: "/api/download/android",
    android_size_bytes: findAndroidApk(release)?.size ?? null,
    changelog,
  };
}

/** The release the pages display: GitHub's "Latest", or the fallback when GitHub is unreachable. */
export async function getDisplayedRelease(): Promise<LatestRelease> {
  const latest = await fetchLatestRelease(DISPLAY_REVALIDATE_SECONDS);
  return latest ? toLatestRelease(latest) : FALLBACK_RELEASE;
}
