import { useLayoutEffect, useRef } from 'react';
import { ArrowRight } from 'lucide-react';
import { FINISH_ORDER, FINISHES, type Finish } from '../data/finishes';
import { gsap, prefersReducedMotion, useMotion } from '../lib/motion';
import { scrollToSection } from '../lib/scroll';
import { cn } from '../utils/cn';
import { BananaMark } from './brand/BananaLogo';
import { CurveClock } from './phone/CurveClock';
import { PhoneBack } from './phone/PhoneBack';
import { PhoneFront, Wallpaper } from './phone/PhoneFront';

const GLOW: Record<Finish, string> = {
  gold: '#ffd84a',
  titanium: '#cfd5dc',
  midnight: '#8d939d',
  arctic: '#cddcf5',
};

function Letters({ text }: { text: string }) {
  return (
    <span className="inline-block whitespace-nowrap" aria-hidden="true">
      {text.split('').map((ch, i) => (
        <span key={i} data-char className="inline-block bg-gradient-to-b from-ink via-ink to-[#4a5058] bg-clip-text text-transparent">
          {ch}
        </span>
      ))}
    </span>
  );
}

interface HeroProps {
  ready: boolean;
  finish: Finish;
  onFinish: (f: Finish) => void;
  onBuy: () => void;
}

export function Hero({ ready, finish, onFinish, onBuy }: HeroProps) {
  const root = useRef<HTMLElement>(null);

  // Entrance, played once the intro curtain lifts
  useLayoutEffect(() => {
    if (prefersReducedMotion()) return;
    const ctx = gsap.context(() => {
      if (!ready) {
        gsap.set('[data-enter], [data-phone-in]', { autoAlpha: 0 });
        gsap.set('[data-char]', { yPercent: 140 });
        return;
      }
      gsap
        .timeline({ defaults: { ease: 'expo.out' } })
        .fromTo('[data-arc]', { autoAlpha: 0, scale: 0.7, rotate: -40 }, { autoAlpha: 1, scale: 1, rotate: 0, duration: 2 }, 0.1)
        .fromTo('[data-char]', { yPercent: 140 }, { yPercent: 0, duration: 1.3, stagger: 0.045 }, 0.15)
        .fromTo('[data-phone-in="back"]', { autoAlpha: 0, y: 160, scale: 0.82, rotate: 14 }, { autoAlpha: 1, y: 0, scale: 1, rotate: 0, duration: 1.7 }, 0.35)
        .fromTo('[data-phone-in="front"]', { autoAlpha: 0, y: 220, scale: 0.82, rotate: -14 }, { autoAlpha: 1, y: 0, scale: 1, rotate: 0, duration: 1.7 }, 0.5)
        .fromTo('[data-enter]', { autoAlpha: 0, y: 26 }, { autoAlpha: 1, y: 0, duration: 1, stagger: 0.08 }, 0.8);
    }, root);
    return () => ctx.revert();
  }, [ready]);

  // Scroll: the two phones part like a peel
  useMotion(root, () => {
    const scrub = { trigger: root.current, start: 'top top', end: 'bottom top', scrub: 0.8 };
    gsap.to('[data-phone="back"]', { xPercent: -34, rotate: -10, yPercent: 8, ease: 'none', scrollTrigger: { ...scrub } });
    gsap.to('[data-phone="front"]', { xPercent: 34, rotate: 10, yPercent: 14, ease: 'none', scrollTrigger: { ...scrub } });
    gsap.to('[data-title]', { yPercent: 45, autoAlpha: 0.15, ease: 'none', scrollTrigger: { ...scrub } });
    gsap.to('[data-arc-wrap]', { yPercent: 22, rotate: 25, ease: 'none', scrollTrigger: { ...scrub } });
  });

  return (
    <section
      id="overview"
      ref={root}
      className="relative flex min-h-[100svh] flex-col overflow-hidden bg-white pt-20 [--ph:clamp(330px,min(44.5svh,104vw),660px)] sm:pt-24 md:[--ph:clamp(380px,min(54svh,112vw),660px)] md:[@media(max-height:820px)]:[--ph:clamp(340px,48svh,660px)]"
    >
      {/* Giant soft banana curve behind the product */}
      <div data-arc-wrap className="pointer-events-none absolute left-1/2 top-[52%] w-[min(1150px,150vw)] -translate-x-1/2 -translate-y-1/2" aria-hidden="true">
        <svg data-arc viewBox="0 0 96 100" className="w-full transition-colors duration-700" style={{ color: GLOW[finish] }}>
          <path
            d="M70.5 21.5C76 40 70 58 54 69C40 78.5 22 80 8.5 74.5C6 73.5 4.5 76.5 6.5 78.5C17 90 35 96 53 91.5C77 85.5 92 63 89.5 42C88.6 34.5 86 28 82.5 23.5Z"
            fill="currentColor"
            style={{ filter: 'blur(5px)', opacity: 0.38 }}
          />
        </svg>
      </div>
      <div className="pointer-events-none absolute inset-x-0 bottom-0 h-56 bg-gradient-to-t from-white to-transparent" />

      <div className="relative z-10 text-center">
        <p data-enter className="inline-flex items-center gap-3 text-[10px] font-semibold uppercase tracking-[0.26em] text-graphite/70 sm:text-[11px] sm:tracking-[0.34em]">
          Introducing
          <span className="h-px w-8 bg-titanium" />
          Think differently.
        </p>
      </div>

      <h1 data-title className="headline relative z-0 mt-3 text-center text-[clamp(3rem,13.8vw,14rem)] leading-[0.86] tracking-[-0.05em] md:[@media(max-height:820px)]:text-[clamp(4rem,min(13.8vw,22svh),14rem)]">
        <span className="sr-only">BANANA ONE</span>
        <span className="mask flex flex-wrap justify-center gap-x-[0.22em]">
          <Letters text="BANANA" />
          <Letters text="ONE" />
        </span>
      </h1>

      {/* Product stage */}
      <div className="relative z-10 -mt-[3.2vw] h-[var(--ph)] w-full max-md:mt-3 max-lg:-mt-[1vw]">
        <div className="absolute top-0 w-[calc(var(--ph)*0.497)]" style={{ left: 'calc(50% - var(--ph) * 0.437)' }}>
          <div className="rotate-[-9deg]">
            <div data-phone="back" className="will-change-transform">
              <div data-phone-in="back" className="product-shadow">
                <PhoneBack finish={finish} className="h-[var(--ph)] w-full" />
              </div>
            </div>
          </div>
        </div>
        <div className="absolute top-[4%] w-[calc(var(--ph)*0.497)]" style={{ left: 'calc(50% - var(--ph) * 0.07)' }}>
          <div className="rotate-[7deg]">
            <div data-phone="front" className="will-change-transform">
              <div data-phone-in="front" className="product-shadow">
                <PhoneFront finish={finish} label="BANANA ONE front view">
                  <Wallpaper />
                  <CurveClock />
                </PhoneFront>
              </div>
            </div>
          </div>
        </div>

        {/* Floating highlights */}
        <div data-enter className="absolute left-[max(2rem,calc(50%-34rem))] top-[34%] hidden lg:block">
          <div className="glass animate-float rounded-2xl px-5 py-4">
            <p className="headline text-3xl text-ink">50MP</p>
            <p className="text-xs text-graphite/60">The Crescent camera</p>
          </div>
        </div>
        <div data-enter className="absolute right-[max(2rem,calc(50%-35rem))] top-[24%] hidden lg:block">
          <div className="glass animate-float rounded-2xl px-5 py-4 [animation-delay:-2s]">
            <p className="headline text-3xl text-ink">6.8″</p>
            <p className="text-xs text-graphite/60">AMOLED · 120Hz</p>
          </div>
        </div>
        <div data-enter className="absolute bottom-[16%] right-[max(3rem,calc(50%-31rem))] hidden md:block">
          <div className="glass animate-float flex items-center gap-3 rounded-full py-2 pl-2 pr-5 [animation-delay:-4s]">
            <span className="grid h-9 w-9 place-items-center rounded-full bg-banana">
              <BananaMark className="h-5 w-5" tone="mono" />
            </span>
            <p className="text-xs font-semibold text-ink">Grade 5 titanium</p>
          </div>
        </div>
      </div>

      {/* Copy and actions */}
      <div className="relative z-20 mx-auto mt-auto grid w-full max-w-7xl items-end gap-4 px-6 pb-4 pt-6 text-center lg:gap-5 lg:pb-6 lg:pt-5 lg:grid-cols-[1fr_auto_1fr] lg:text-left">
        <div data-enter className="order-1">
          <p className="headline text-[1.35rem] text-ink sm:text-[1.75rem]">
            Beautifully designed.
            <br />
            Brilliantly engineered.
          </p>
          <p className="mt-2 text-[13px] text-graphite/65 sm:text-sm">Meet a new perspective on what a smartphone can be.</p>
        </div>

        <div data-enter className="order-3 flex flex-col items-center gap-2 lg:order-2">
          <div className="glass flex items-center gap-1 rounded-full p-1.5" role="group" aria-label="Choose a finish">
            {FINISH_ORDER.map((id) => (
              <button
                key={id}
                type="button"
                onClick={() => onFinish(id)}
                aria-label={FINISHES[id].name}
                aria-pressed={finish === id}
                className={cn('grid h-9 w-9 place-items-center rounded-full border-2 transition-all', finish === id ? 'border-ink' : 'border-transparent hover:border-titanium')}
              >
                <span className="h-6 w-6 rounded-full shadow-[inset_0_0_0_1px_rgba(0,0,0,0.12)]" style={{ background: FINISHES[id].swatch }} />
              </button>
            ))}
          </div>
          <p className="text-xs font-medium text-graphite/60 max-sm:sr-only">{FINISHES[finish].name}</p>
        </div>

        <div data-enter className="order-2 flex flex-col items-center gap-4 lg:order-3 lg:items-end">
          <div className="flex gap-3">
            <button
              type="button"
              onClick={() => scrollToSection('introduction')}
              className="group flex h-12 items-center gap-2 rounded-full bg-banana px-7 text-sm font-semibold text-ink shadow-[0_12px_30px_-10px_rgba(242,176,0,0.8)] transition-transform hover:scale-[1.04]"
            >
              Discover
              <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
            </button>
            <button type="button" onClick={onBuy} className="h-12 rounded-full bg-ink px-7 text-sm font-semibold text-white transition-transform hover:scale-[1.04]">
              Buy
            </button>
          </div>
          <button
            type="button"
            onClick={() => scrollToSection('introduction')}
            className="hidden items-center gap-3 text-[10px] font-semibold uppercase tracking-[0.3em] text-graphite/50 sm:flex"
          >
            Scroll to explore
            <span className="relative block h-8 w-5 rounded-full border border-titanium">
              <span className="absolute left-1/2 top-1.5 h-1.5 w-1 -translate-x-1/2 animate-bounce rounded-full bg-ink" />
            </span>
          </button>
        </div>
      </div>
    </section>
  );
}
