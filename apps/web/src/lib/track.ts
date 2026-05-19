declare global {
  interface Window {
    plausible?: (
      event: string,
      options?: { props?: Record<string, string | number | boolean> },
    ) => void;
  }
}

export type TrackEvent =
  | 'Lead Submitted'
  | 'Newsletter Subscribed'
  | 'Chat Opened'
  | 'Chat Lead Captured'
  | 'Search Performed'
  | 'Project Viewed'
  | 'Blog Post Viewed'
  | 'CTA Clicked';

export function track(
  event: TrackEvent,
  props?: Record<string, string | number | boolean>,
): void {
  if (typeof window === 'undefined') return;
  try {
    window.plausible?.(event, props ? { props } : undefined);
  } catch {
    // Halokatli emas — tracking ishlamasa ham sahifa ishlayveradi
  }
}
