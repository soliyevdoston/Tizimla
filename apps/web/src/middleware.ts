import createMiddleware from 'next-intl/middleware';
import { locales, defaultLocale } from './i18n';

export default createMiddleware({
  locales,
  defaultLocale,
  localePrefix: 'as-needed',
});

export const config = {
  // i18n marshrutlashni admin, OG rasm, API, Next ichki marshrutlari va statik fayllar uchun o'tkazib yuborish
  matcher: ['/((?!admin|og|api|_next|_vercel|.*\\..*).*)'],
};
