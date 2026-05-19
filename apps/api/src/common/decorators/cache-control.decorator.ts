import { Header } from '@nestjs/common';

/**
 * Public GET endpointlar uchun cache headerlarini o'rnatadi.
 * Nginx, Cloudflare yoki Vercel CDN tomonidan ushlanadi.
 *
 * - sMaxAge: shared cache (CDN) sekundlarda
 * - maxAge: brauzer cache sekundlarda (default sMaxAge ning yarmi)
 * - swr: stale-while-revalidate sekundlarda
 */
export function CacheControl(
  sMaxAge: number,
  options: { maxAge?: number; swr?: number } = {},
): MethodDecorator {
  // Dev'da cache ishlatmaymiz — har bir o'zgarish darhol ko'rinishi uchun
  if (process.env.NODE_ENV !== 'production') {
    return Header('Cache-Control', 'no-store, must-revalidate');
  }
  const maxAge = options.maxAge ?? Math.floor(sMaxAge / 2);
  const swr = options.swr ?? sMaxAge * 2;
  const value = `public, max-age=${maxAge}, s-maxage=${sMaxAge}, stale-while-revalidate=${swr}`;
  return Header('Cache-Control', value);
}
