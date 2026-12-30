import { useRef, useState } from 'react';
import { Moon, Sun, SunDim } from 'lucide-react';
import wallpaper from '../assets/wallpaper.webp';
import { gsap, prefersReducedMotion, reveal, useMotion } from '../lib/motion';
import { cn } from '../utils/cn';
import { PhoneFront } from './phone/PhoneFront';
import { ConceptNote, Heading } from './ui/Heading';

const SPECS = [
  { value: '6.8″', label: 'AMOLED display' },
  { value: '120Hz', label: 'Adaptive refresh rate' },
  { value: 'HDR', label: 'Ready for richer light' },
  { value: 'Auto', label: 'Adaptive brightness' },
];

const LIGHT = [
  { id: 'sun', label: 'Sunlight', icon: Sun, filter: 'brightness(1.3) saturate(1.2) contrast(1.05)', glow: 'rgba(255,236,170,0.55)' },
  { id: 'indoor', label: 'Indoors', icon: SunDim, filter: 'brightness(1)', glow: 'rgba(255,255,255,0)' },
  { id: 'night', label: 'Late night', icon: Moon, filter: 'brightness(0.5) sepia(0.35) saturate(0.85)', glow: 'rgba(255,140,40,0.12)' },
] as const;

function Specs() {
  return (
    <div className="mx-auto grid w-full max-w-5xl grid-cols-2 gap-3 lg:grid-cols-4">
      {SPECS.map((s) => (
        <div key={s.label} data-spec className="rounded-3xl border border-white/15 bg-black/45 px-5 py-5 text-center text-white backdrop-blur-xl">
          <p className="headline text-4xl sm:text-5xl">{s.value}</p>
          <p className="mt-1.5 text-xs text-white/70">{s.label}</p>
        </div>
      ))}
    </div>
  );
}

export function Display() {
  const root = useRef<HTMLElement>(null);
  const pin = useRef<HTMLDivElement>(null);
  const device = useRef<HTMLDivElement>(null);
  const [light, setLight] = useState<(typeof LIGHT)[number]['id']>('indoor');
  const reduced = prefersReducedMotion();
  const env = LIGHT.find((l) => l.id === light)!;

  useMotion(root, () => {
    // Clip rectangle that exactly matches the phone's screen, measured before transforms.
    const screenClip = () => {
      const box = pin.current!;
      const d = device.current!;
      const w = d.offsetWidth;
      const h = d.offsetHeight;
      const top = d.offsetTop + h * (15 / 756);
      const left = d.offsetLeft + w * (19 / 376);
      const right = box.offsetWidth - left - w * (338 / 376);
      const bottom = box.offsetHeight - top - h * (726 / 756);
      const r = (units: number) => `${(units * w) / 376}px`;
      return `inset(${top}px ${right}px ${bottom}px ${left}px round ${r(33)} ${r(73)} ${r(33)} ${r(73)})`;
    };

    gsap
      .timeline({
        scrollTrigger: {
          trigger: pin.current,
          start: 'top top',
          end: '+=220%',
          scrub: 0.6,
          pin: true,
          invalidateOnRefresh: true,
          anticipatePin: 1,
        },
      })
      .fromTo('[data-bleed]', { clipPath: screenClip }, { clipPath: 'inset(0px 0px 0px 0px round 48px 48px 48px 48px)', duration: 0.95, ease: 'power2.inOut' }, 0.25)
      .to('[data-bleed]', { clipPath: 'inset(0px 0px 0px 0px round 0px 0px 0px 0px)', duration: 0.2 }, 1.2)
      .fromTo('[data-bleed] img', { scale: 0.92 }, { scale: 1.08, duration: 1.6, ease: 'none' }, 0.25)
      .to(device.current, { scale: 3.2, autoAlpha: 0, duration: 0.85, ease: 'power2.in' }, 0.35)
      .to('[data-title]', { y: -90, autoAlpha: 0, duration: 0.45 }, 0.25)
      .fromTo('[data-shade]', { autoAlpha: 0 }, { autoAlpha: 1, duration: 0.4 }, 1.05)
      .fromTo('[data-overlay-title]', { y: 60, autoAlpha: 0 }, { y: 0, autoAlpha: 1, duration: 0.45 }, 1.1)
      .fromTo('[data-spec]', { y: 70, autoAlpha: 0 }, { y: 0, autoAlpha: 1, stagger: 0.1, duration: 0.45 }, 1.2)
      .to({}, { duration: 0.35 });
    // created after the pin so their positions include its spacing
    reveal(root.current);
  });

  return (
    <section id="display" data-dark ref={root} className="relative bg-ink text-white">
      {reduced ? (
        <div className="px-4 py-28 sm:px-6">
          <Heading tone="dark" eyebrow="Display" lead="See everything" accent="differently." />
          <div className="mx-auto mt-12 w-64">
            <PhoneFront finish="gold" />
          </div>
          <div className="mt-12">
            <Specs />
          </div>
        </div>
      ) : (
        <div ref={pin} className="relative h-[100svh] min-h-[640px] overflow-hidden">
          <div data-bleed className="absolute inset-0 overflow-hidden">
            <img src={wallpaper} alt="" className="h-full w-full object-cover" />
          </div>

          <div data-title className="absolute inset-x-0 top-24 z-10 px-4 sm:top-28">
            <Heading tone="dark" eyebrow="Display" lead="See everything" accent="differently." />
          </div>

          <div
            ref={device}
            className="absolute z-10 h-[var(--dh)] w-[calc(var(--dh)*0.4974)] [--dh:min(52svh,150vw,560px)] lg:[--dh:clamp(220px,calc(100svh-440px),560px)]"
            style={{ left: 'calc(50% - var(--dh) * 0.2487)', bottom: '3svh' }}
          >
            <PhoneFront finish="titanium" seeThrough label="BANANA ONE 6.8-inch display" />
          </div>

          <div data-shade className="pointer-events-none absolute inset-0 z-10 bg-gradient-to-b from-black/60 via-transparent to-black/75" />
          <div className="pointer-events-none absolute inset-0 z-20 flex flex-col justify-between px-4 pb-6 pt-28 sm:px-6 sm:pb-10">
            <div data-overlay-title className="text-center">
              <p className="headline text-4xl sm:text-6xl">
                Big. Bright. <span className="accent text-[1.15em] text-banana">alive.</span>
              </p>
              <p className="mt-3 text-sm text-white/70">Colour that pours right to the edge.</p>
            </div>
            <Specs />
          </div>
        </div>
      )}

      {/* Display features */}
      <div className="mx-auto max-w-6xl px-4 pb-28 pt-16 sm:px-6">
        <div className="grid gap-5 lg:grid-cols-2">
          <article data-reveal className="overflow-hidden rounded-[2rem] bg-white/[0.05] ring-1 ring-white/10">
            <div className="relative h-64 overflow-hidden">
              <img src={wallpaper} alt="Display preview" className="h-full w-full object-cover transition-[filter] duration-700" style={{ filter: env.filter }} />
              <div className="absolute inset-0 transition-colors duration-700" style={{ background: `radial-gradient(60% 80% at 80% 0%, ${env.glow}, transparent 75%)` }} />
            </div>
            <div className="p-6">
              <h3 className="headline text-2xl">Adapts to your light</h3>
              <p className="mt-2 text-sm text-titanium/70">Adaptive brightness follows the sun so your eyes don&apos;t have to.</p>
              <div className="mt-5 flex flex-wrap gap-2" role="group" aria-label="Preview lighting">
                {LIGHT.map((l) => (
                  <button
                    key={l.id}
                    type="button"
                    onClick={() => setLight(l.id)}
                    aria-pressed={light === l.id}
                    className={cn('flex items-center gap-2 rounded-full px-4 py-2 text-xs font-semibold transition-colors', light === l.id ? 'bg-banana text-ink' : 'bg-white/10 hover:bg-white/20')}
                  >
                    <l.icon className="h-3.5 w-3.5" />
                    {l.label}
                  </button>
                ))}
              </div>
            </div>
          </article>

          <article data-reveal="0.1" className="flex flex-col justify-between rounded-[2rem] bg-white/[0.05] p-6 ring-1 ring-white/10">
            <div className="space-y-8 pt-6">
              {[
                { label: 'Standard', timing: 'steps(14)', tone: 'bg-titanium' },
                { label: '120Hz', timing: 'cubic-bezier(.45,0,.55,1)', tone: 'bg-banana' },
              ].map((track) => (
                <div key={track.label}>
                  <p className="mb-3 text-[11px] font-semibold uppercase tracking-[0.25em] text-titanium/60">{track.label}</p>
                  <div className="relative h-12 rounded-full bg-black/40 [container-type:inline-size]">
                    <span className={cn('absolute left-1 top-1 h-10 w-10 rounded-full', track.tone)} style={{ animation: `slide 1.8s ${track.timing} infinite alternate` }} />
                  </div>
                </div>
              ))}
              <style>{`@keyframes slide{to{transform:translateX(calc(100cqw - 3rem))}}`}</style>
            </div>
            <div className="pt-8">
              <h3 className="headline text-2xl">Silky at 120Hz</h3>
              <p className="mt-2 text-sm text-titanium/70">Scrolling that glides. An illustration of the difference in smoothness.</p>
            </div>
          </article>
        </div>
        <ConceptNote tone="dark" className="mt-10">
          6.8-inch AMOLED, 120Hz, HDR-ready and adaptive brightness are fictional concept specifications.
        </ConceptNote>
      </div>
    </section>
  );
}
