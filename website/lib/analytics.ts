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

export function trackEventAndNavigate(
  eventName: string,
  url: string,
  params: GtagEventParams = {},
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

  gtag("event", eventName, {
    ...params,
    transport_type: "beacon",
    event_callback: navigate,
  });

  window.setTimeout(navigate, 500);
}

export function trackDownloadAndNavigate(
  url: string,
  details: { placement: string; platform: string },
) {
  trackEventAndNavigate("download_cta_click", url, {
    event_category: "conversion",
    page_path: typeof window === "undefined" ? "" : window.location.pathname,
    link_url: url,
    placement: details.placement,
    platform: details.platform,
    download_target: url.endsWith(".zip") ? "direct_zip" :
      url.endsWith("#-pypi") ? "install_notes" :
      url.endsWith("/releases/latest") ? "release_page" : "other",
  });
}
