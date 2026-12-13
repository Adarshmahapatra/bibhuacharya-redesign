/**
 * Privacy-first analytics stub (Part 2.7).
 * No cookies, no banners. Switch provider to 'plausible' when ready.
 */
export const ANALYTICS_CONFIG = {
  provider: 'none' as 'none' | 'plausible',
  domain: 'bibhuacharya.com',
  scriptSrc: 'https://plausible.io/js/script.js',
};

export function trackEvent(eventName: string, props?: Record<string, string>): void {
  if (ANALYTICS_CONFIG.provider !== 'plausible' || typeof window === 'undefined') {
    return;
  }
  const plausible = (window as unknown as {
    plausible?: (name: string, options?: { props?: Record<string, string> }) => void;
  }).plausible;
  plausible?.(eventName, props ? { props } : undefined);
}
