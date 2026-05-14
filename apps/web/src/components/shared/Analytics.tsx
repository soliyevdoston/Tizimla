import Script from 'next/script';

/**
 * Lightweight, GDPR-friendly Plausible analytics.
 * Only renders when NEXT_PUBLIC_PLAUSIBLE_DOMAIN is set, so we never ship a stray
 * tracking pixel to staging or local environments.
 */
export function Analytics() {
  const domain = process.env.NEXT_PUBLIC_PLAUSIBLE_DOMAIN;
  if (!domain) return null;
  return (
    <Script
      strategy="afterInteractive"
      defer
      data-domain={domain}
      src="https://plausible.io/js/script.js"
    />
  );
}
