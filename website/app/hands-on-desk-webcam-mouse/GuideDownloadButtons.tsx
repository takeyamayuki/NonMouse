"use client";

import { useEffect, useRef, useState } from "react";
import { Button } from "@/components/ui/button";
import { trackAnalyticsEvent, trackDownloadAndNavigate } from "@/lib/analytics";
import { getLatestRelease, type GitHubRelease } from "@/lib/github-release";
import { getPlatformDownloadUrl } from "@/lib/platform-utils";

const platforms = ["Windows", "macOS"] as const;

export function GuideDownloadButtons({ placement }: { placement: string }) {
  const [latestRelease, setLatestRelease] = useState<GitHubRelease | null>(null);
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    getLatestRelease().then(setLatestRelease);
  }, []);

  useEffect(() => {
    const element = containerRef.current;
    if (!element) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (!entry?.isIntersecting) return;

        trackAnalyticsEvent("download_cta_view", {
          event_category: "conversion_funnel",
          page_path: "/hands-on-desk-webcam-mouse",
          placement,
          platform: "Windows_and_macOS",
        });
        observer.disconnect();
      },
      { threshold: 0 },
    );

    observer.observe(element);
    return () => observer.disconnect();
  }, [placement]);

  return (
    <div ref={containerRef} aria-label="NonMouse downloads" className="grid w-full gap-3 sm:grid-cols-2">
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
