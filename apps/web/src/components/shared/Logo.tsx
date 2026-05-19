import Link from 'next/link';
import { cn } from '@/lib/utils';

type LogoProps = {
  href?: string;
  size?: 'sm' | 'md' | 'lg';
  className?: string;
};

/**
 * Tizimla logotipi — kursiv serif + alanga markazli konsentrik aylanalar belgisi.
 * Standalone HTML referensiyada aniqlangan vizual identifikatsiyaga mos keladi.
 */
export function Logo({ href = '/', size = 'md', className }: LogoProps) {
  const dims = {
    sm: { ring: 18, dot: 6, font: 'text-[20px]' },
    md: { ring: 22, dot: 8, font: 'text-[26px]' },
    lg: { ring: 36, dot: 14, font: 'text-[44px]' },
  }[size];

  const inner = (
    <span className={cn('inline-flex items-center gap-2.5', className)}>
      <svg
        width={dims.ring}
        height={dims.ring}
        viewBox="0 0 32 32"
        aria-hidden="true"
        className="shrink-0"
      >
        <circle
          cx="16"
          cy="16"
          r="14"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.5"
          opacity="0.55"
        />
        <circle cx="16" cy="16" r={dims.dot} fill="#A56A3A" className="animate-pulse-ring" />
      </svg>
      <span
        className={cn(
          'font-serif italic tracking-tight text-ink-paper leading-none',
          dims.font,
        )}
      >
        tizimla
      </span>
    </span>
  );

  if (!href) return inner;
  return (
    <Link href={href} className="group">
      {inner}
    </Link>
  );
}
