import { NextResponse } from "next/server";
import {
  DISPLAY_REVALIDATE_SECONDS,
  fetchLatestRelease,
  fetchReleases,
  isPrerelease,
  toLatestRelease,
} from "@/lib/release/github";
import type { DownloadsResponse } from "@/lib/release/types";

export const revalidate = 300;

function stripMarkdown(text: string): string {
  return text
    .replace(/\*\*(.+?)\*\*/g, "$1")
    .replace(/\*(.+?)\*/g, "$1")
    .replace(/_(.+?)_/g, "$1")
    .replace(/`(.+?)`/g, "$1")
    .replace(/\[(.+?)\]\(.+?\)/g, "$1")
    .replace(/[\u{1F300}-\u{1FFFF}]/gu, "")
    .trim();
}

function parseChangelog(body: string | null): string[] {
  if (!body) return [];
  return body
    .split("\n")
    .filter((l) => /^\s*[-*]\s+/.test(l))
    .map((l) => stripMarkdown(l.replace(/^\s*[-*]\s+/, "")))
    .filter(Boolean);
}

export async function GET() {
  const [releases, latest] = await Promise.all([
    fetchReleases(DISPLAY_REVALIDATE_SECONDS),
    fetchLatestRelease(DISPLAY_REVALIDATE_SECONDS),
  ]);

  if (!releases) {
    return NextResponse.json({ error: "GitHub API unavailable" }, { status: 502 });
  }

  // Same source as /api/download/*: the release GitHub marks as "Latest".
  const latestSource = latest ?? releases.find((rel) => !isPrerelease(rel)) ?? null;

  const data: DownloadsResponse = {
    total: 0,
    releases: [],
    latest: latestSource ? toLatestRelease(latestSource, parseChangelog(latestSource.body)) : null,
    changelogs: [],
    cached_at: new Date().toISOString(),
  };

  for (const rel of releases) {
    const count = rel.assets.reduce((sum, a) => sum + a.download_count, 0);
    data.total += count;
    data.releases.push({ tag: rel.tag_name, count });

    if (!isPrerelease(rel)) {
      const items = parseChangelog(rel.body);
      if (items.length > 0) {
        data.changelogs.push({ tag: rel.tag_name, date: rel.published_at, items });
      }
    }
  }

  return NextResponse.json(data, {
    headers: { "Cache-Control": "public, s-maxage=300, stale-while-revalidate=300" },
  });
}
