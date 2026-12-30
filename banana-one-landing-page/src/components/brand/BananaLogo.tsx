import { useId } from 'react';
import { BANANA_BODY, BANANA_GLOSS, BANANA_SHADE, BANANA_STEM, BANANA_TIP } from './bananaPaths';

interface MarkProps {
  className?: string;
  /** "color" = ripe yellow mark, "mono" = single colour using currentColor */
  tone?: 'color' | 'mono';
  stem?: string;
}

/** The BANANA mark. */
export function BananaMark({ className = 'h-7 w-7', tone = 'color', stem = '#3A3120' }: MarkProps) {
  const id = useId().replace(/[^a-zA-Z0-9]/g, '');

  if (tone === 'mono') {
    return (
      <svg viewBox="0 0 96 100" className={className} fill="currentColor" aria-hidden="true">
        <path d={BANANA_BODY} />
        <path d={BANANA_STEM} />
        <path d={BANANA_TIP} />
      </svg>
    );
  }

  return (
    <svg viewBox="0 0 96 100" className={className} fill="none" aria-hidden="true">
      <defs>
        <linearGradient id={`a${id}`} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#FFEB7A" />
          <stop offset=".55" stopColor="#FFD02E" />
          <stop offset="1" stopColor="#F2B200" />
        </linearGradient>
        <linearGradient id={`b${id}`} x1="1" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#F4B400" />
          <stop offset="1" stopColor="#D48F00" />
        </linearGradient>
      </defs>
      <path d={BANANA_BODY} fill={`url(#a${id})`} />
      <path d={BANANA_SHADE} fill={`url(#b${id})`} />
      <path d={BANANA_GLOSS} stroke="#FFF7C9" strokeWidth="2.6" strokeLinecap="round" opacity=".85" />
      <path d={BANANA_STEM} fill={stem} />
      <path d={BANANA_TIP} fill={stem} />
    </svg>
  );
}

/** Custom wordmark with cross-bar-less A's. */
export function Wordmark({ className = 'h-3.5' }: { className?: string }) {
  return (
    <svg
      viewBox="-2 -2 126 24"
      className={className}
      fill="none"
      stroke="currentColor"
      strokeWidth="2.6"
      strokeLinecap="round"
      strokeLinejoin="round"
      role="img"
      aria-label="BANANA"
    >
      <path d="M1 1V19H7.5C10.5 19 12.5 17 12.5 14.5S10.5 10 7.5 10H1M7 10C9.5 10 11.5 8 11.5 5.5S9.5 1 7 1H1" />
      <path d="M19 19L27 1L35 19" />
      <path d="M42 19V1L55 19V1" />
      <path d="M62 19L70 1L78 19" />
      <path d="M85 19V1L98 19V1" />
      <path d="M105 19L113 1L121 19" />
    </svg>
  );
}
