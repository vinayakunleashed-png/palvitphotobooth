export interface TrackEventPayload {
  action: string;
  booth?: string;
  label?: string;
  destination?: string;
  timestamp: string;
}

const STORAGE_KEY = 'palvit_click_telemetry_v1';

/**
 * Safely appends UTM attribution parameters while preserving any existing
 * query parameters such as Instagram share tokens (?igsh=...).
 */
export function withUtmParams(
  rawUrl: string,
  campaign: string,
  content?: string,
): string {
  try {
    const parsed = new URL(rawUrl);
    if (!parsed.searchParams.has('utm_source')) {
      parsed.searchParams.set('utm_source', 'palvit_website');
    }
    if (!parsed.searchParams.has('utm_medium')) {
      parsed.searchParams.set('utm_medium', 'referral');
    }
    parsed.searchParams.set('utm_campaign', campaign);
    if (content) {
      parsed.searchParams.set('utm_content', content);
    }
    return parsed.toString();
  } catch {
    return rawUrl;
  }
}

/**
 * Static-host-safe lightweight interaction tracker.
 * Pushes events to window.dataLayer (if GTM is attached), dispatches a custom
 * DOM event (`palvit:track`), and stores an aggregate click tally in sessionStorage
 * with zero network calls or blocking latency.
 */
export function trackEvent(
  action: string,
  details: { booth?: string; label?: string; destination?: string } = {},
): void {
  const payload: TrackEventPayload = {
    action,
    booth: details.booth,
    label: details.label,
    destination: details.destination,
    timestamp: new Date().toISOString(),
  };

  try {
    const w = window as unknown as {
      dataLayer?: Array<Record<string, unknown>>;
    };
    if (Array.isArray(w.dataLayer)) {
      w.dataLayer.push({
        event: 'palvit_interaction',
        track_action: action,
        track_booth: details.booth ?? '',
        track_label: details.label ?? '',
        track_destination: details.destination ?? '',
      });
    }

    window.dispatchEvent(new CustomEvent('palvit:track', { detail: payload }));

    const raw = window.sessionStorage.getItem(STORAGE_KEY);
    const counts: Record<string, number> = raw ? JSON.parse(raw) : {};
    const key = details.booth ? `${action}:${details.booth}` : action;
    counts[key] = (counts[key] ?? 0) + 1;
    window.sessionStorage.setItem(STORAGE_KEY, JSON.stringify(counts));
  } catch {
    // Ignore storage/privacy-mode errors cleanly so UI actions are never blocked
  }
}
