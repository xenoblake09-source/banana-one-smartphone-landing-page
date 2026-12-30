import { useRef, useState, type KeyboardEvent, type PointerEvent } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { ArrowLeft, ArrowRight } from 'lucide-react';
import type { Finish } from '../data/finishes';
import { reveal, useMotion } from '../lib/motion';
import { cn } from '../utils/cn';
import { PhoneFront } from './phone/PhoneFront';
import { SCREENS } from './phone/screens';
import { Heading } from './ui/Heading';

export function Software({ finish }: { finish: Finish }) {
  const root = useRef<HTMLElement>(null);
  const start = useRef<number | null>(null);
  const [active, setActive] = useState(1);
  const current = SCREENS[active];

  useMotion(root, () => reveal(root.current));

  const step = (dir: number) => setActive((a) => Math.min(SCREENS.length - 1, Math.max(0, a + dir)));

  const onPointerUp = (e: PointerEvent) => {
    if (start.current === null) return;
    const dx = e.clientX - start.current;
    start.current = null;
    if (Math.abs(dx) > 45) step(dx < 0 ? 1 : -1);
  };

  const onKey = (e: KeyboardEvent) => {
    if (e.key === 'ArrowLeft') step(-1);
    if (e.key === 'ArrowRight') step(1);
  };

  return (
    <section id="software" ref={root} className="relative overflow-hidden bg-[#f4f5f7] py-28 sm:py-36">
      <div className="mx-auto max-w-7xl px-4 sm:px-6">
        <Heading eyebrow="BANANA OS" lead="Everything in its" accent="place.">
          A quiet, warm interface drawn from the same curve as the hardware.
        </Heading>

        <div data-reveal className="no-scrollbar mt-10 flex justify-start gap-2 overflow-x-auto pb-1 sm:justify-center">
          {SCREENS.map((s, i) => (
            <button
              key={s.id}
              type="button"
              onClick={() => setActive(i)}
              aria-pressed={active === i}
              className={cn('shrink-0 rounded-full px-5 py-2.5 text-[13px] font-semibold transition-colors', active === i ? 'bg-ink text-white' : 'bg-white text-graphite hover:bg-silver')}
            >
              {s.label}
            </button>
          ))}
        </div>
      </div>

      <div
        data-reveal
        className="relative mt-12 h-[calc(var(--pw)*2.12)] touch-pan-y select-none [--pw:min(285px,62vw)] [--step:min(250px,44vw)]"
        onPointerDown={(e) => (start.current = e.clientX)}
        onPointerUp={onPointerUp}
        onKeyDown={onKey}
        tabIndex={0}
        role="region"
        aria-label="Interface previews, use arrow keys or swipe"
      >
        {SCREENS.map((s, i) => {
          const d = i - active;
          const far = Math.abs(d);
          return (
            <div
              key={s.id}
              onClick={() => d !== 0 && setActive(i)}
              className={cn('absolute left-1/2 top-0 w-[var(--pw)] transition-all duration-700 ease-[cubic-bezier(.16,1,.3,1)]', d !== 0 && 'cursor-pointer')}
              style={{
                transform: `translateX(calc(-50% + ${d} * var(--step))) translateY(${d * d * 22}px) rotate(${d * 6.5}deg) scale(${1 - Math.min(far, 2) * 0.11})`,
                zIndex: 10 - far,
                opacity: far > 2 ? 0 : 1,
                pointerEvents: far > 2 ? 'none' : 'auto',
              }}
              aria-hidden={d !== 0}
            >
              <div inert={d !== 0} className={cn('product-shadow transition-[filter] duration-500', d !== 0 && 'brightness-75')}>
                <PhoneFront finish={finish}>
                  <s.Screen />
                </PhoneFront>
              </div>
            </div>
          );
        })}
      </div>

      <div className="mx-auto mt-10 flex max-w-xl items-center gap-4 px-4 text-center">
        <button type="button" onClick={() => step(-1)} disabled={active === 0} className="grid h-12 w-12 shrink-0 place-items-center rounded-full bg-white text-ink shadow disabled:opacity-30" aria-label="Previous screen">
          <ArrowLeft className="h-5 w-5" />
        </button>
        <div className="min-h-24 flex-1" aria-live="polite">
          <AnimatePresence mode="wait">
            <motion.div key={current.id} initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -8 }} transition={{ duration: 0.3 }}>
              <h3 className="headline text-2xl text-ink sm:text-3xl">{current.title}</h3>
              <p className="mt-2 text-sm text-graphite/65">{current.text}</p>
            </motion.div>
          </AnimatePresence>
        </div>
        <button type="button" onClick={() => step(1)} disabled={active === SCREENS.length - 1} className="grid h-12 w-12 shrink-0 place-items-center rounded-full bg-white text-ink shadow disabled:opacity-30" aria-label="Next screen">
          <ArrowRight className="h-5 w-5" />
        </button>
      </div>
    </section>
  );
}
