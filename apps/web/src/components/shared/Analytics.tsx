import Script from 'next/script';

/**
 * Yengil, GDPR-ga mos Plausible analitikasi.
 * Faqat NEXT_PUBLIC_PLAUSIBLE_DOMAIN o'rnatilgan bo'lsa ishlaydi —
 * staging yoki lokal muhitlarga keraksiz tracking yuborilmaydi.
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
