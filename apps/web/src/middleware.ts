import createMiddleware from 'next-intl/middleware';
import { locales, defaultLocale } from './i18n';

export default createMiddleware({
  locales,
  defaultLocale,
  localePrefix: 'as-needed',
});

export const config = {
  // Skip i18n routing for admin, OG image, API routes, Next internals, and static files
  matcher: ['/((?!admin|og|api|_next|_vercel|.*\\..*).*)'],
};
