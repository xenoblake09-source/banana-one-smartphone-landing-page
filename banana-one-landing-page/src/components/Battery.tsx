import { useRef, useState } from 'react';
import { BrainCircuit, RotateCw, Sun, Zap } from 'lucide-react';
import { gsap, prefersReducedMotion, reveal, ScrollTrigger, useMotion } from '../lib/motion';
import { BANANA_BODY, BANANA_GLOSS, BANANA_SHADE, BANANA_STEM, BANANA_TIP } from './brand/bananaPaths';
import { ConceptNote, Heading } from './ui/Heading';

/** Liquid level (y) inside the banana for a charge percentage. */
const levelFor = (pct: number) => 93 - (pct / 100) * 75;

export function Battery() {
  const root = useRef<HTMLElement>(null);
  const liquid = useRef<SVGGElement>(null);
  const number = useRef<HTMLSpanElement>(null);
  const [charging, setCharging] = useState(false);

  const charge = () => {
    if (prefersReducedMotion()) return;
    const state = { v: 6 };
    const paint = () => {
      liquid.current?.setAttribute('transform', `translate(0 ${levelFor(state.v)})`);
      if (number.current) number.current.textContent = String(Math.round(state.v));
    };
    paint();
    setCharging(true);
    gsap.to(state, { v: 100, duration: 3, ease: 'power2.out', overwrite: true, onUpdate: paint, onComplete: () => setCharging(false) });
  };

  useMotion(root, () => {
    reveal(root.current);
    ScrollTrigger.create({ trigger: '[data-battery]', start: 'top 70%', once: true, onEnter: charge });
  });

  return (
    <section id="battery" ref={root} className="relative overflow-hidden bg-gradient-to-b from-[#fff9e3] via-white to-white py-28 sm:py-36">
      <div className="mx-auto max-w-7xl px-4 sm:px-6">
        <Heading eyebrow="Battery" lead="More day. Less" accent="waiting.">
          Designed around real routines, so you can stop hunting for chargers.
        </Heading>

        <div className="mt-16 grid items-center gap-10 lg:grid-cols-[1.1fr_1fr]">
          <div data-battery className="relative mx-auto w-full max-w-lg">
            <svg viewBox="0 0 96 100" className="w-full drop-shadow-[0_40px_40px_rgba(242,176,0,0.3)]" role="img" aria-label="Banana-shaped battery gauge">
              <defs>
                <clipPath id="cellClip">
                  <path d={BANANA_BODY} />
                </clipPath>
                <linearGradient id="juice" x1="0" y1="0" x2="1" y2="1">
                  <stop offset="0" stopColor="#ffe45c" />
                  <stop offset="1" stopColor="#f2b000" />
                </linearGradient>
              </defs>
              <path d={BANANA_BODY} fill="#f1f2f4" />
              <g clipPath="url(#cellClip)">
                <g ref={liquid} transform={`translate(0 ${levelFor(100)})`}>
                  <path
                    d="M-48 0Q-36 -2.6 -24 0T0 0T24 0T48 0T72 0T96 0T120 0T144 0V90H-48Z"
                    fill="url(#juice)"
                    style={{ animation: 'wave 2.2s linear infinite' }}
                  />
                </g>
                <path d={BANANA_SHADE} fill="#a86f00" opacity=".22" />
              </g>
              <path d={BANANA_BODY} fill="none" stroke="#24272b" strokeWidth=".5" />
              <path d={BANANA_GLOSS} fill="none" stroke="#fff" strokeWidth="2.2" strokeLinecap="round" opacity=".8" />
              <path d={BANANA_STEM} fill="#3a3120" />
              <path d={BANANA_TIP} fill="#3a3120" />
            </svg>
            <style>{`@keyframes wave{to{transform:translateX(48px)}}`}</style>

            <div className="absolute left-[2%] top-[14%] sm:left-[6%]">
              <p className="headline text-7xl text-ink sm:text-8xl">
                <span ref={number}>100</span>
                <span className="text-3xl">%</span>
              </p>
              <p className="mt-1 flex items-center gap-1.5 text-xs font-semibold uppercase tracking-[0.2em] text-graphite/55" aria-live="polite">
                <Zap className="h-3.5 w-3.5 fill-ripe text-ripe" />
                {charging ? 'Fast charging' : 'Ready for the day'}
              </p>
              <button
                type="button"
                onClick={charge}
                disabled={charging}
                className="mt-4 flex items-center gap-2 rounded-full bg-ink px-4 py-2.5 text-xs font-semibold text-white transition-transform hover:scale-105 disabled:opacity-40 motion-reduce:hidden"
              >
                <RotateCw className="h-3.5 w-3.5" />
                Replay charge
              </button>
            </div>
          </div>

          <div className="space-y-4">
            <article data-reveal className="rounded-[2rem] border border-silver bg-white p-6 shadow-[0_20px_50px_-30px_rgba(8,9,11,0.3)]">
              <div className="flex items-center gap-3">
                <span className="grid h-11 w-11 place-items-center rounded-full bg-cream text-ripe">
                  <Sun className="h-5 w-5" />
                </span>
                <h3 className="headline text-2xl text-ink">All-day battery concept</h3>
              </div>
              <div className="mt-5 h-3 overflow-hidden rounded-full bg-gradient-to-r from-[#2b3350] via-[#ffd84a] to-[#2b3350]" />
              <div className="mt-2 flex justify-between text-[11px] text-graphite/50">
                <span>Sunrise</span>
                <span>Noon</span>
                <span>Golden hour</span>
                <span>Midnight</span>
              </div>
              <p className="mt-3 text-sm text-graphite/65">Built to see you from the first alarm to the last scroll.</p>
            </article>
            <article data-reveal="0.1" className="rounded-[2rem] border border-silver bg-white p-6 shadow-[0_20px_50px_-30px_rgba(8,9,11,0.3)]">
              <div className="flex items-center gap-3">
                <span className="grid h-11 w-11 place-items-center rounded-full bg-cream text-ripe">
                  <Zap className="h-5 w-5" />
                </span>
                <h3 className="headline text-2xl text-ink">Fast charging concept</h3>
              </div>
              <p className="mt-3 text-sm text-graphite/65">A quick top-up while you make coffee, then back out the door.</p>
            </article>
            <article data-reveal="0.2" className="rounded-[2rem] border border-silver bg-white p-6 shadow-[0_20px_50px_-30px_rgba(8,9,11,0.3)]">
              <div className="flex items-center gap-3">
                <span className="grid h-11 w-11 place-items-center rounded-full bg-[#eaf0ff] text-tech">
                  <BrainCircuit className="h-5 w-5" />
                </span>
                <h3 className="headline text-2xl text-ink">Intelligent energy management</h3>
              </div>
              <p className="mt-3 text-sm text-graphite/65">Learns your routine and saves power for the moments that matter.</p>
              <div className="mt-4 flex flex-wrap gap-2 text-[11px] font-medium text-graphite/70">
                {['Overnight care', 'Quiet background', 'Smart refresh'].map((chip) => (
                  <span key={chip} className="rounded-full bg-silver px-3 py-1.5">
                    {chip}
                  </span>
                ))}
              </div>
            </article>
          </div>
        </div>
        <ConceptNote className="mt-12">Battery and charging features are fictional concepts, not tested figures.</ConceptNote>
      </div>
    </section>
  );
}
