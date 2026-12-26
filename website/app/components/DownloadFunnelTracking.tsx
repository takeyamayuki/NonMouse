"use client";

import { useEffect } from "react";
import { trackAnalyticsEvent, trackEventAndNavigate } from "@/lib/analytics";
import { detectPlatform } from "@/lib/platform-utils";

const ctaPlacements = [
  { id: "hero", placement: "hero" },
  { id: "about-nonmouse", placement: "search_overview" },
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
          trackAnalyticsEvent(cta.id === "about-nonmouse" ? "search_overview_view" : "download_cta_view", {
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

    const guideLink = document.getElementById("hands-on-desk-guide-link");
    const trackGuideClick = (event: MouseEvent) => {
      if (
        event.defaultPrevented ||
        event.button !== 0 ||
        event.metaKey ||
        event.ctrlKey ||
        event.shiftKey ||
        event.altKey
      ) {
        return;
      }

      event.preventDefault();
      trackEventAndNavigate("guide_cta_click", "/hands-on-desk-webcam-mouse", {
        event_category: "conversion",
        page_path: "/",
        link_url: "/hands-on-desk-webcam-mouse",
        placement: "search_overview",
        platform,
      });
    };
    guideLink?.addEventListener("click", trackGuideClick);

    return () => {
      observer.disconnect();
      guideLink?.removeEventListener("click", trackGuideClick);
    };
  }, []);

  return null;
}
