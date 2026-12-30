import { useEffect, useRef, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { ArrowUpRight, Menu, X } from 'lucide-react';
import { lockScroll, scrollToSection } from '../lib/scroll';
import { cn } from '../utils/cn';
import { BananaMark, Wordmark } from './brand/BananaLogo';

const PRIMARY = [
  { id: 'overview', label: 'Overview' },
  { id: 'design', label: 'Design' },
  { id: 'camera', label: 'Camera' },
  { id: 'performance', label: 'Performance' },
];

const ALL = [
  { id: 'overview', label: 'Overview' },
  { id: 'design', label: 'Design' },
  { id: 'display', label: 'Display' },
  { id: 'camera', label: 'Camera' },
  { id: 'performance', label: 'Performance' },
  { id: 'battery', label: 'Battery' },
  { id: 'software', label: 'Software' },
  { id: 'gallery', label: 'Gallery' },
];

/** Which primary link each section belongs to. */
const GROUP: Record<string, string> = {
  overview: 'overview',
  introduction: 'overview',
  design: 'design',
  display: 'design',
  camera: 'camera',
  performance: 'performance',
  inside: 'performance',
  battery: 'performance',
};

export function Navbar({ onBuy, onSpecs }: { onBuy: () => void; onSpecs: () => void }) {
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState('overview');
  const [dark, setDark] = useState(false);
  const bar = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const onScroll = () => {
      const max = document.documentElement.scrollHeight - window.innerHeight;
      if (bar.current) bar.current.style.transform = `scaleX(${max > 0 ? window.scrollY / max : 0})`;

      const marker = window.innerHeight * 0.45;
      let current = window.scrollY < window.innerHeight ? 'overview' : '';
      for (const id of Object.keys(GROUP).concat('software', 'gallery', 'finale')) {
        const el = document.getElementById(id);
        if (el) {
          const rect = el.getBoundingClientRect();
          if (rect.top <= marker && rect.bottom > marker) current = GROUP[id] ?? '';
        }
      }
      setActive(current);

      // Switch to dark glass while a dark section sits underneath the pill
      setDark(
        Array.from(document.querySelectorAll('[data-dark]')).some((el) => {
          const rect = el.getBoundingClientRect();
          return rect.top <= 44 && rect.bottom > 44;
        }),
      );
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    if (!open) return;
    const unlock = lockScroll();
    const onKey = (e: KeyboardEvent) => e.key === 'Escape' && setOpen(false);
    window.addEventListener('keydown', onKey);
    return () => {
      unlock();
      window.removeEventListener('keydown', onKey);
    };
  }, [open]);

  const go = (id: string) => {
    setOpen(false);
    requestAnimationFrame(() => scrollToSection(id));
  };

  return (
    <>
      <div className="pointer-events-none fixed inset-x-0 top-0 z-[60] h-[3px]">
        <div ref={bar} className="h-full origin-left scale-x-0 bg-banana" />
      </div>

      <header className="fixed inset-x-0 top-3 z-50 px-3 sm:top-4">
        <nav
          aria-label="Primary"
          className={cn(
            'mx-auto flex h-14 max-w-4xl items-center justify-between rounded-full pl-4 pr-2 transition-colors duration-500',
            dark ? 'bg-graphite/70 ring-1 ring-white/10 backdrop-blur-xl' : 'glass',
          )}
        >
          <button type="button" onClick={() => go('top')} className={cn('flex items-center gap-2.5', dark ? 'text-white' : 'text-ink')} aria-label="BANANA home">
            <BananaMark className="h-7 w-7" stem={dark ? '#8B7A45' : '#3A3120'} />
            <Wordmark className="h-[13px]" />
          </button>

          <ul className="hidden items-center md:flex">
            {PRIMARY.map((link) => (
              <li key={link.id}>
                <button
                  type="button"
                  onClick={() => go(link.id)}
                  aria-current={active === link.id ? 'true' : undefined}
                  className={cn(
                    'relative rounded-full px-4 py-2 text-[13px] font-medium transition-colors',
                    dark
                      ? active === link.id ? 'text-white' : 'text-titanium/70 hover:text-white'
                      : active === link.id ? 'text-ink' : 'text-graphite/65 hover:text-ink',
                  )}
                >
                  {active === link.id && (
                    <motion.span layoutId="nav-pill" className={cn('absolute inset-0 rounded-full', dark ? 'bg-white/12' : 'bg-ink/[0.07]')} transition={{ type: 'spring', stiffness: 380, damping: 32 }} />
                  )}
                  <span className="relative">{link.label}</span>
                </button>
              </li>
            ))}
          </ul>

          <div className="flex items-center gap-1.5">
            <button
              type="button"
              onClick={onBuy}
              className={cn(
                'flex h-10 items-center gap-1.5 rounded-full px-5 text-[13px] font-semibold transition-transform hover:scale-[1.04]',
                dark ? 'bg-banana text-ink' : 'bg-ink text-white',
              )}
            >
              Buy
              <span className={cn('h-1.5 w-1.5 rounded-full', dark ? 'bg-ink' : 'bg-banana')} />
            </button>
            <button
              type="button"
              onClick={() => setOpen(true)}
              className={cn('grid h-10 w-10 place-items-center rounded-full md:hidden', dark ? 'text-white hover:bg-white/10' : 'text-ink hover:bg-silver')}
              aria-label="Open menu"
              aria-expanded={open}
            >
              <Menu className="h-5 w-5" />
            </button>
          </div>
        </nav>
      </header>

      <AnimatePresence>
        {open && (
          <motion.div
            className="fixed inset-0 z-[70] flex flex-col bg-white px-6 pb-8 pt-5 md:hidden"
            initial={{ clipPath: 'circle(0% at 92% 6%)' }}
            animate={{ clipPath: 'circle(150% at 92% 6%)' }}
            exit={{ clipPath: 'circle(0% at 92% 6%)' }}
            transition={{ duration: 0.55, ease: [0.76, 0, 0.24, 1] }}
            data-lenis-prevent
          >
            <div className="flex items-center justify-between text-ink">
              <span className="flex items-center gap-2.5">
                <BananaMark className="h-7 w-7" />
                <Wordmark className="h-[13px]" />
              </span>
              <button type="button" onClick={() => setOpen(false)} className="grid h-11 w-11 place-items-center rounded-full bg-silver" aria-label="Close menu">
                <X className="h-5 w-5" />
              </button>
            </div>
            <ul className="mt-8 flex-1 overflow-y-auto">
              {ALL.map((link) => (
                <li key={link.id} className="border-b border-silver">
                  <button type="button" onClick={() => go(link.id)} className="headline flex w-full items-center justify-between py-3.5 text-3xl text-ink">
                    {link.label}
                    <ArrowUpRight className="h-5 w-5 text-titanium" />
                  </button>
                </li>
              ))}
            </ul>
            <div className="grid grid-cols-2 gap-3 pt-5">
              <button
                type="button"
                onClick={() => {
                  setOpen(false);
                  onSpecs();
                }}
                className="h-12 rounded-full bg-silver text-sm font-semibold text-ink"
              >
                Tech specs
              </button>
              <button
                type="button"
                onClick={() => {
                  setOpen(false);
                  onBuy();
                }}
                className="h-12 rounded-full bg-banana text-sm font-semibold text-ink"
              >
                Buy BANANA ONE
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
