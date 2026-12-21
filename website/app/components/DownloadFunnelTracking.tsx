"use client";

import { useEffect } from "react";
import { trackAnalyticsEvent } from "@/lib/analytics";
import { detectPlatform } from "@/lib/platform-utils";

const ctaPlacements = [
  { id: "hero", placement: "hero" },
  { id: "download", placement: "download_section" },
] as const;

export function DownloadFunnelTracking() {
  useEffect(() => {
    const seen = new Set<string>();
    const platform = detectPlatform();
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (!entry.isIntersecting || seen.has(entry.target.id)) continue;

          const cta = ctaPlacements.find(({ id }) => id === entry.target.id);
          if (!cta) continue;

          seen.add(cta.id);
          trackAnalyticsEvent("download_cta_view", {
            event_category: "conversion_funnel",
            page_path: "/",
            placement: cta.placement,
            platform,
          });
          observer.unobserve(entry.target);
        }
      },
      { threshold: 0 },
    );

    for (const { id } of ctaPlacements) {
      const element = document.getElementById(id);
      if (element) observer.observe(element);
    }

    return () => observer.disconnect();
  }, []);

  return null;
}
