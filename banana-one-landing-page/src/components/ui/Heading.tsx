import type { ReactNode } from 'react';
import { cn } from '../../utils/cn';
import { BananaMark } from '../brand/BananaLogo';

export function Eyebrow({ children, className }: { children: ReactNode; className?: string }) {
  return (
    <p
      data-reveal
      className={cn('inline-flex items-center gap-2 text-[11px] font-semibold uppercase tracking-[0.32em]', className)}
    >
      <BananaMark className="h-4 w-4" />
      {children}
    </p>
  );
}

interface HeadingProps {
  eyebrow?: string;
  lead: ReactNode;
  accent: string;
  children?: ReactNode;
  tone?: 'light' | 'dark';
  className?: string;
}

/** Section heading: uppercase display line(s) followed by an italic serif word. */
export function Heading({ eyebrow, lead, accent, children, tone = 'light', className }: HeadingProps) {
  const dark = tone === 'dark';
  return (
    <header className={cn('mx-auto max-w-5xl text-center', className)}>
      {eyebrow && <Eyebrow className={cn('mb-6', dark ? 'text-titanium' : 'text-graphite/70')}>{eyebrow}</Eyebrow>}
      <h2 className={cn('headline text-[clamp(2.6rem,8vw,6.75rem)] uppercase', dark ? 'text-white' : 'text-ink')}>
        <span className="mask">
          <span data-line className="block">{lead}</span>
        </span>
        <span className="mask">
          <span data-line="0.12" className={cn('accent -mb-[0.16em] block pb-[0.16em] pr-[0.08em] text-[1.18em] lowercase', dark ? 'gold-text-bright' : 'gold-text')}>
            {accent}
          </span>
        </span>
      </h2>
      {children && (
        <p
          data-reveal="0.15"
          className={cn('mx-auto mt-7 max-w-2xl text-base leading-relaxed sm:text-lg', dark ? 'text-titanium/80' : 'text-graphite/70')}
        >
          {children}
        </p>
      )}
    </header>
  );
}

export function ConceptNote({ children, tone = 'light', className }: { children: ReactNode; tone?: 'light' | 'dark'; className?: string }) {
  return (
    <p
      className={cn(
        'mx-auto flex w-fit max-w-full items-center gap-2 rounded-full px-4 py-1.5 text-center text-[11px] tracking-wide',
        tone === 'dark' ? 'bg-white/8 text-titanium/75' : 'bg-silver/80 text-graphite/65',
        className,
      )}
    >
      <span className="h-1.5 w-1.5 shrink-0 rounded-full bg-tech" />
      {children}
    </p>
  );
}
