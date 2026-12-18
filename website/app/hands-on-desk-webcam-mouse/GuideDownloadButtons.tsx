"use client";

import { useEffect, useState } from "react";
import { Button } from "@/components/ui/button";
import { trackDownloadAndNavigate } from "@/lib/analytics";
import { getLatestRelease, type GitHubRelease } from "@/lib/github-release";
import { getPlatformDownloadUrl } from "@/lib/platform-utils";

const platforms = ["Windows", "macOS"] as const;

export function GuideDownloadButtons({ placement }: { placement: string }) {
  const [latestRelease, setLatestRelease] = useState<GitHubRelease | null>(null);

  useEffect(() => {
    getLatestRelease().then(setLatestRelease);
  }, []);

  return (
    <div aria-label="NonMouse downloads" className="grid w-full gap-3 sm:grid-cols-2">
      {platforms.map((platform) => {
        const url = getPlatformDownloadUrl(platform, latestRelease);

        return (
          <Button key={platform} size="lg" asChild>
            <a
              href={url}
              onClick={(event) => {
                event.preventDefault();
                trackDownloadAndNavigate(url, {
                  placement,
                  platform,
                });
              }}
            >
              Download for {platform}
            </a>
          </Button>
        );
      })}
    </div>
  );
}
