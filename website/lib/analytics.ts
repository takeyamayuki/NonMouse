type AnalyticsValue = string | number | boolean;

type GtagEventParams = Record<string, AnalyticsValue | (() => void)>;

function getGtag() {
  if (typeof window === "undefined") return undefined;

  return (window as typeof window & {
    gtag?: (command: "event", eventName: string, params: GtagEventParams) => void;
  }).gtag;
}

export function trackAnalyticsEvent(eventName: string, params: GtagEventParams = {}) {
  getGtag()?.("event", eventName, params);
}

export function trackDownloadAndNavigate(
  url: string,
  details: { placement: string; platform: string },
) {
  if (typeof window === "undefined" || !url) return;

  const gtag = getGtag();
  let navigated = false;
  const navigate = () => {
    if (navigated) return;
    navigated = true;
    window.location.assign(url);
  };

  if (!gtag) {
    navigate();
    return;
  }

  gtag("event", "download_cta_click", {
    event_category: "conversion",
    page_path: window.location.pathname,
    link_url: url,
    placement: details.placement,
    platform: details.platform,
    transport_type: "beacon",
    event_callback: navigate,
  });

  window.setTimeout(navigate, 500);
}