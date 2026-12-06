// Release types shared by the server helpers and the client provider (no server code here).

export interface LatestRelease {
  tag: string;
  version: string;
  windows_url: string | null;
  /** Windows installer size in bytes, when GitHub reports it. */
  windows_size_bytes: number | null;
  linux_filename: string | null;
  linux_url: string | null;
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
  tag: "v3.0.6",
  version: "3.0.6",
  windows_url: "/api/download/windows",
  windows_size_bytes: null,
  linux_filename: "AnimeCaos-3.0.6-x86_64.AppImage",
  linux_url: "/api/download/linux",
  changelog: [],
};

/** "~93MB"-style label for an installer size, or null when unknown. */
export function formatInstallerSize(bytes: number | null): string | null {
  return bytes ? `~${Math.round(bytes / (1024 * 1024))}MB` : null;
}
