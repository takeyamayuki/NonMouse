"use client";

import { useEffect } from "react";
import { trackAnalyticsEvent } from "@/lib/analytics";

const funnelSteps = [
  { id: "quick-start", eventName: "guide_quick_start_view" },
  { id: "typing", eventName: "guide_faq_view" },
  { id: "guide-end-downloads", eventName: "guide_end_download_view" },
] as const;

export function GuideFunnelTracking() {
  useEffect(() => {
    trackAnalyticsEvent("guide_view", {
      event_category: "conversion_funnel",
      page_path: "/hands-on-desk-webcam-mouse",
    });

    const seen = new Set<string>();
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (!entry.isIntersecting || seen.has(entry.target.id)) continue;

          const step = funnelSteps.find(({ id }) => id === entry.target.id);
          if (!step) continue;

          seen.add(step.id);
          trackAnalyticsEvent(step.eventName, {
            page_path: "/hands-on-desk-webcam-mouse",
            funnel_step: step.id,
          });
          observer.unobserve(entry.target);
        }
      },
      { threshold: 0.25 },
    );

    for (const { id } of funnelSteps) {
      const element = document.getElementById(id);
      if (element) observer.observe(element);
    }

    return () => observer.disconnect();
  }, []);

  return null;
}