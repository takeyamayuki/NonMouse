import type { GitHubRelease } from "@/lib/github-release";

const latestReleaseUrl = "https://github.com/takeyamayuki/NonMouse/releases/latest";
const linuxInstallUrl = "https://github.com/takeyamayuki/NonMouse?tab=readme-ov-file#-pypi";

export function getPlatformDownloadUrl(platform: string, latestRelease: GitHubRelease | null): string {
  if (platform === "Linux") {
    return linuxInstallUrl;
  }

  if (platform === "PC" || platform === "Unknown" || !latestRelease) {
    return latestReleaseUrl;
  }

  const pattern = platform === "Windows" ? /win/i : /mac/i;
  const asset = Array.isArray(latestRelease.assets)
    ? latestRelease.assets.find((candidate) => pattern.test(candidate.name))
    : undefined;

  return asset ? asset.browser_download_url : latestReleaseUrl;
}

export function detectPlatform(): string {
  if (typeof window === "undefined") return "PC";
  
  const platform = navigator.platform.toLowerCase();
  const userAgent = navigator.userAgent.toLowerCase();
  const isMobile = /iphone|ipad|ipod|android|mobile/.test(userAgent);
  if (isMobile) return "PC";

  if (platform.includes("win")) return "Windows";
  if (platform.includes("mac")) return "macOS";
  if (platform.includes("linux")) return "Linux";
  return "PC";
}