export type GitHubReleaseAsset = {
  name: string;
  browser_download_url: string;
};

export type GitHubRelease = {
  tag_name: string;
  assets: GitHubReleaseAsset[];
};

const latestReleaseApiUrl =
  "https://api.github.com/repos/takeyamayuki/NonMouse/releases/latest";

let latestReleaseRequest: Promise<GitHubRelease | null> | null = null;

function isGitHubRelease(value: unknown): value is GitHubRelease {
  if (!value || typeof value !== "object") return false;

  const candidate = value as Partial<GitHubRelease>;
  return (
    typeof candidate.tag_name === "string" &&
    Array.isArray(candidate.assets) &&
    candidate.assets.every(
      (asset) =>
        asset &&
        typeof asset.name === "string" &&
        typeof asset.browser_download_url === "string",
    )
  );
}

export function getLatestRelease(): Promise<GitHubRelease | null> {
  if (!latestReleaseRequest) {
    latestReleaseRequest = fetch(latestReleaseApiUrl, {
      headers: { Accept: "application/vnd.github+json" },
    })
      .then(async (response) => {
        if (!response.ok) return null;

        const data: unknown = await response.json();
        return isGitHubRelease(data) ? data : null;
      })
      .catch(() => null);
  }

  return latestReleaseRequest;
}
