import { NextResponse } from "next/server";
import { fetchLatestRelease, findAndroidApk, isTrustedAssetUrl, RELEASES_PAGE_URL } from "@/lib/release/github";

export const dynamic = "force-dynamic";

export async function GET() {
  // Resolved on every click (no cache), so a new release is served immediately.
  const release = await fetchLatestRelease("no-store");
  const apk = release ? findAndroidApk(release) : undefined;
  // If the API is unavailable or the asset is missing, GitHub's latest release page still has it.
  const target =
    apk && isTrustedAssetUrl(apk.browser_download_url) ? apk.browser_download_url : RELEASES_PAGE_URL;

  return NextResponse.redirect(target, { status: 302, headers: { "Cache-Control": "no-store" } });
}
