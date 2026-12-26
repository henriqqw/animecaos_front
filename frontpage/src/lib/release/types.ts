// Release types shared by the server helpers and the client provider (no server code here).

export interface LatestRelease {
  tag: string;
  version: string;
  windows_url: string | null;
  /** Windows installer size in bytes, when GitHub reports it. */
  windows_size_bytes: number | null;
  linux_filename: string | null;
  linux_url: string | null;
  /** Linux AppImage size in bytes, when GitHub reports it. */
  linux_size_bytes: number | null;
  android_url: string | null;
  /** Android APK size in bytes, when GitHub reports it. */
  android_size_bytes: number | null;
  changelog: string[];
}

export interface ReleaseChangelog {
  tag: string;
  date: string;
  items: string[];
}

export interface DownloadsResponse {
  total: number;
  releases: { tag: string; count: number }[];
  latest: LatestRelease | null;
  changelogs: ReleaseChangelog[];
  cached_at: string;
}

/**
 * Shown only when GitHub can't be reached. The download buttons still go through
 * /api/download/*, which resolve the real latest release on every click.
 */
export const FALLBACK_RELEASE: LatestRelease = {
  tag: "v3.4.0",
  version: "3.4.0",
  windows_url: "/api/download/windows",
  windows_size_bytes: null,
  linux_filename: "AnimeCaos-3.4.0-x86_64.AppImage",
  linux_url: "/api/download/linux",
  linux_size_bytes: null,
  android_url: "/api/download/android",
  android_size_bytes: null,
  changelog: [],
};

/** True when version `a` is newer than `b` (plain x.y.z, as published in the release tags). */
export function isNewerVersion(a: string, b: string): boolean {
  return a.localeCompare(b, "en", { numeric: true }) > 0;
}

/** "~93MB"-style label for an installer size, or null when unknown. */
export function formatInstallerSize(bytes: number | null): string | null {
  return bytes ? `~${Math.round(bytes / (1024 * 1024))}MB` : null;
}
