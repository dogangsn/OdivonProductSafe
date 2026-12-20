type Gtag = (command: 'event', event: string, params?: Record<string, unknown>) => void;

interface TrackingWindow {
  gtag?: Gtag;
}

/** Sends an event to GA4 when loaded. Never throws. */
export function trackEvent(event: string, params: Record<string, unknown> = {}): void {
  const w = window as unknown as TrackingWindow;
  try {
    w.gtag?.('event', event, params);
  } catch {
    // Analytics must never break the user flow.
  }
}
