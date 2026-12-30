import { useRef } from 'react';
import { ArrowRight } from 'lucide-react';
import type { Finish } from '../data/finishes';
import { gsap, reveal, useMotion } from '../lib/motion';
import { PhoneBack } from './phone/PhoneBack';
import { PhoneFront, Wallpaper } from './phone/PhoneFront';
import { ConceptNote, Heading } from './ui/Heading';

/** Five phones arranged along one banana-shaped arc. */
const LINEUP: { finish: Finish; d: number }[] = [
  { finish: 'midnight', d: -2 },
  { finish: 'titanium', d: -1 },
  { finish: 'gold', d: 0 },
  { finish: 'arctic', d: 1 },
  { finish: 'gold', d: 2 },
];

export function FinalExperience({ onBuy, onSpecs }: { onBuy: () => void; onSpecs: () => void }) {
  const root = useRef<HTMLElement>(null);

  useMotion(root, () => {
    reveal(root.current);
    gsap.fromTo(
      '[data-lift]',
      { y: 220, autoAlpha: 0 },
      {
        y: 0,
        autoAlpha: 1,
        ease: 'power3.out',
        stagger: { each: 0.08, from: 'center' },
        scrollTrigger: { trigger: '[data-lineup]', start: 'top 95%', end: 'top 35%', scrub: 1 },
      },
    );
  });

  return (
    <section id="finale" data-dark ref={root} className="relative overflow-hidden bg-ink pb-24 pt-28 text-white sm:pt-40">
      <div className="pointer-events-none absolute left-1/2 top-[55%] h-[90vmax] w-[90vmax] -translate-x-1/2 -translate-y-1/2 rounded-full bg-[radial-gradient(circle,rgba(255,200,40,0.2),transparent_60%)]" />

      <div className="relative px-4 sm:px-6">
        <Heading tone="dark" eyebrow="BANANA ONE" lead="The future looks" accent="beautiful.">
          Meet BANANA ONE.
        </Heading>
      </div>

      <div data-lineup className="relative mx-auto mt-14 h-[calc(var(--w)*2.3)] [--step:calc(var(--w)*0.78)] [--w:min(230px,34vw)]">
        {LINEUP.map((p, i) => (
          <div
            key={i}
            className="absolute left-1/2 top-0 w-[var(--w)]"
            style={{
              transform: `translateX(calc(-50% + ${p.d} * var(--step))) translateY(calc(${p.d * p.d} * var(--w) * 0.09)) rotate(${p.d * 8}deg) scale(${p.d === 0 ? 1.08 : 1 - Math.abs(p.d) * 0.06})`,
              zIndex: 10 - Math.abs(p.d),
            }}
          >
            <div data-lift className="drop-shadow-[0_40px_40px_rgba(0,0,0,0.65)]">
              {p.d === 0 ? (
                <PhoneFront finish={p.finish}>
                  <Wallpaper />
                  <div className="relative flex h-full flex-col items-center justify-end pb-[18cqw] text-white">
                    <p className="font-serif text-[13cqw] italic">beautiful.</p>
                  </div>
                </PhoneFront>
              ) : (
                <PhoneBack finish={p.finish} className="h-auto w-full" />
              )}
            </div>
          </div>
        ))}
        <div className="pointer-events-none absolute inset-x-0 bottom-0 z-20 h-2/5 bg-gradient-to-t from-ink to-transparent" />
      </div>

      <div className="relative z-30 flex flex-col items-center gap-4 px-4 sm:flex-row sm:justify-center">
        <button
          type="button"
          onClick={onBuy}
          className="group flex h-14 items-center gap-3 rounded-full bg-banana px-9 text-sm font-bold tracking-wide text-ink shadow-[0_18px_50px_-12px_rgba(255,200,30,0.75)] transition-transform hover:scale-105"
        >
          DISCOVER BANANA ONE
          <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
        </button>
        <button type="button" onClick={onSpecs} className="h-14 rounded-full bg-white/10 px-8 text-sm font-semibold transition-colors hover:bg-white/20">
          Tech specs
        </button>
      </div>
      <ConceptNote tone="dark" className="relative mt-10">
        BANANA ONE is a fictional concept product created for design demonstration.
      </ConceptNote>
    </section>
  );
}
