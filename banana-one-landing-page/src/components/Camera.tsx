import { useRef, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { Aperture, Expand, Moon, MoveHorizontal, Sparkles } from 'lucide-react';
import { PHOTOS, photo } from '../data/media';
import { gsap, reveal, useMotion } from '../lib/motion';
import { cn } from '../utils/cn';
import { BananaMark } from './brand/BananaLogo';
import { PhoneBack } from './phone/PhoneBack';
import { ConceptNote, Eyebrow } from './ui/Heading';
import { Modal } from './ui/Modal';

const LENSES = [
  { icon: Aperture, title: '50MP main camera', text: 'Our largest eye sits at the fattest point of the curve, built for detail and depth.' },
  { icon: Expand, title: 'Ultra-wide photography', text: 'Step back without stepping back, and fit the whole skyline in the frame.' },
  { icon: Moon, title: 'Night photography', text: 'Multi-frame capture keeps the mood after dark without washing it out.' },
  { icon: Sparkles, title: 'Intelligent processing', text: 'Scene-aware tuning for skin, skies and shadows, right on the device.' },
];

/** 0.6× shows the whole scene; longer lengths crop into it. */
const ZOOMS = [
  { label: '0.6×', scale: 1 },
  { label: '1×', scale: 1.4 },
  { label: '2×', scale: 2.2 },
  { label: '5×', scale: 4.2 },
];

const SAMPLES = [
  { ...PHOTOS.mountain, title: 'Golden hour', lens: 'Main · 1×', span: 'col-span-2 aspect-[4/3] lg:col-span-4 lg:aspect-[16/10]' },
  { ...PHOTOS.portraitWarm, title: 'Warm light', lens: 'Portrait', span: 'col-span-1 aspect-[3/4] lg:col-span-2 lg:row-span-2 lg:aspect-auto' },
  { ...PHOTOS.neon, title: 'After rain', lens: 'Night', span: 'col-span-1 aspect-[3/4] lg:col-span-2 lg:aspect-square' },
  { ...PHOTOS.yellowBuilding, title: 'Sun geometry', lens: 'Ultra-wide', span: 'col-span-2 aspect-[4/3] lg:col-span-2 lg:aspect-square' },
  { ...PHOTOS.portraitBold, title: 'Bold shapes', lens: 'Portrait', span: 'col-span-1 aspect-[3/4] lg:col-span-3 lg:aspect-[4/3]' },
  { ...PHOTOS.bananaStill, title: 'The muse', lens: 'Studio', span: 'col-span-1 aspect-[3/4] lg:col-span-3 lg:aspect-[4/3]' },
];

function Pill({ id }: { id: number }) {
  return (
    <span className="mx-[0.08em] inline-block h-[0.68em] w-[1.5em] translate-y-[-0.04em] overflow-hidden rounded-full align-middle">
      <img src={photo(id, 320, 160)} alt="" loading="lazy" className="h-full w-full object-cover" />
    </span>
  );
}

export function CameraSection() {
  const root = useRef<HTMLElement>(null);
  const [zoom, setZoom] = useState(1);
  const [shots, setShots] = useState<{ key: number; scale: number }[]>([]);
  const [split, setSplit] = useState(52);
  const [open, setOpen] = useState<number | null>(null);
  const scene = photo(PHOTOS.mountain.id, 2200);
  const night = photo(PHOTOS.nightStreet.id, 1600);

  useMotion(root, () => {
    reveal(root.current);
    gsap.utils.toArray<HTMLElement>('[data-frame]', root.current).forEach((frame) => {
      gsap.fromTo(
        frame,
        { clipPath: 'inset(100% 0% 0% 0% round 28px)' },
        { clipPath: 'inset(0% 0% 0% 0% round 28px)', duration: 1.3, ease: 'expo.inOut', scrollTrigger: { trigger: frame, start: 'top 92%', once: true } },
      );
      gsap.fromTo(
        frame.querySelector('img'),
        { yPercent: -6, scale: 1.16 },
        { yPercent: 6, ease: 'none', scrollTrigger: { trigger: frame, start: 'top bottom', end: 'bottom top', scrub: true } },
      );
    });
  });

  return (
    <section id="camera" ref={root} className="relative bg-white py-28 sm:py-36">
      <div className="mx-auto max-w-7xl px-4 sm:px-6">
        <header className="text-center">
          <Eyebrow className="text-graphite/70">Camera</Eyebrow>
          <h2 className="headline mt-6 text-[clamp(2.5rem,8vw,6.75rem)] uppercase text-ink">
            <span className="mask">
              <span data-line className="block">
                Your world. <Pill id={PHOTOS.neon.id} />
              </span>
            </span>
            <span className="mask">
              <span data-line="0.12" className="block">
                <Pill id={PHOTOS.portraitWarm.id} /> Your <span className="accent gold-text pr-[0.08em] text-[1.18em] lowercase">frame.</span>
              </span>
            </span>
          </h2>
          <p data-reveal="0.15" className="mx-auto mt-7 max-w-xl text-base text-graphite/70 sm:text-lg">
            Three lenses, one banana-shaped deck and processing that understands the moment.
          </p>
        </header>

        {/* The Crescent, up close */}
        <div data-reveal className="mt-16 grid items-center gap-8 overflow-hidden rounded-[2.5rem] bg-ink p-6 text-white sm:p-10 lg:grid-cols-2">
          <div className="relative mx-auto aspect-square w-full max-w-md overflow-hidden rounded-[2rem] bg-[radial-gradient(70%_70%_at_30%_30%,rgba(255,205,40,0.2),transparent_70%)]">
            <PhoneBack finish="gold" viewBox="-22 -28 360 360" className="h-full w-full" label="The Crescent camera deck" />
            {[
              { n: 1, x: '40%', y: '40%' },
              { n: 2, x: '60%', y: '31%' },
              { n: 3, x: '31%', y: '62%' },
            ].map((m) => (
              <span key={m.n} className="absolute grid h-7 w-7 place-items-center rounded-full bg-banana text-xs font-bold text-ink shadow-lg" style={{ left: m.x, top: m.y }}>
                {m.n}
              </span>
            ))}
            <div className="pointer-events-none absolute inset-x-0 bottom-0 h-24 bg-gradient-to-t from-ink to-transparent" />
          </div>
          <div>
            <h3 className="headline text-4xl sm:text-5xl">
              The <span className="accent text-banana">Crescent.</span>
            </h3>
            <ul className="mt-7 divide-y divide-white/10">
              {LENSES.map((l) => (
                <li key={l.title} className="flex gap-4 py-4">
                  <span className="grid h-11 w-11 shrink-0 place-items-center rounded-full bg-white/8 text-banana">
                    <l.icon className="h-5 w-5" />
                  </span>
                  <div>
                    <p className="font-semibold">{l.title}</p>
                    <p className="mt-1 text-sm leading-relaxed text-titanium/70">{l.text}</p>
                  </div>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Viewfinder */}
        <div data-reveal className="mt-6 rounded-[2.5rem] bg-ink p-2.5 sm:p-4">
          <div className="relative aspect-[3/4] overflow-hidden rounded-[2rem] sm:aspect-[16/9]">
            <img
              src={scene}
              alt={PHOTOS.mountain.alt}
              loading="lazy"
              className="h-full w-full object-cover transition-transform duration-1000 ease-[cubic-bezier(.16,1,.3,1)]"
              style={{ transform: `scale(${ZOOMS[zoom].scale})`, transformOrigin: '64% 46%' }}
            />
            <div className="pointer-events-none absolute inset-0 opacity-30">
              <span className="absolute inset-y-0 left-1/3 w-px bg-white" />
              <span className="absolute inset-y-0 left-2/3 w-px bg-white" />
              <span className="absolute inset-x-0 top-1/3 h-px bg-white" />
              <span className="absolute inset-x-0 top-2/3 h-px bg-white" />
            </div>
            <div className="absolute inset-x-0 top-0 flex justify-between bg-gradient-to-b from-black/55 to-transparent p-4 text-[11px] font-semibold uppercase tracking-[0.2em] text-white sm:p-6">
              <span>BANANA Camera</span>
              <span className="text-banana">50MP concept</span>
            </div>
            <motion.span
              key={zoom}
              className="pointer-events-none absolute left-1/2 top-1/2 h-20 w-20 -translate-x-1/2 -translate-y-1/2 rounded-2xl border-2 border-banana"
              initial={{ scale: 1.6, opacity: 0 }}
              animate={{ scale: 1, opacity: [0, 1, 1, 0] }}
              transition={{ duration: 1.2 }}
            />
            <AnimatePresence>
              {shots.length > 0 && (
                <motion.span
                  key={shots[0].key}
                  className="pointer-events-none absolute inset-0 bg-white"
                  initial={{ opacity: 0.9 }}
                  animate={{ opacity: 0 }}
                  transition={{ duration: 0.45 }}
                />
              )}
            </AnimatePresence>

            <div className="absolute inset-x-0 bottom-0 flex flex-col items-center gap-4 bg-gradient-to-t from-black/65 to-transparent p-4 pt-16 sm:p-6 sm:pt-20">
              <div className="flex gap-2" role="group" aria-label="Zoom">
                {ZOOMS.map((z, i) => (
                  <button
                    key={z.label}
                    type="button"
                    onClick={() => setZoom(i)}
                    aria-pressed={zoom === i}
                    className={cn('h-11 w-11 rounded-full text-xs font-bold backdrop-blur-md transition-colors', zoom === i ? 'bg-banana text-ink' : 'bg-black/45 text-white')}
                    style={{ transform: `translateY(${(i - 1.5) ** 2 * 8}px)` }}
                  >
                    {z.label}
                  </button>
                ))}
              </div>
              <div className="grid w-full grid-cols-3 items-center">
                <div className="flex justify-start">
                  <div className="h-12 w-12 overflow-hidden rounded-xl border-2 border-white/70 bg-black/50">
                    {shots.length > 0 && (
                      <img src={scene} alt="Last captured frame" className="h-full w-full object-cover" style={{ transform: `scale(${shots[0].scale})`, transformOrigin: '64% 46%' }} />
                    )}
                  </div>
                </div>
                <button
                  type="button"
                  onClick={() => setShots((s) => [{ key: Date.now(), scale: ZOOMS[zoom].scale }, ...s])}
                  className="mx-auto h-[4.5rem] w-[4.5rem] rounded-full border-4 border-banana p-1 transition-transform active:scale-90"
                  aria-label="Take photo"
                >
                  <span className="grid h-full w-full place-items-center rounded-full bg-white">
                    <BananaMark className="h-8 w-8" />
                  </span>
                </button>
                <p className="text-right text-[11px] font-semibold text-white/80" aria-live="polite">
                  {shots.length ? `${shots.length} captured` : 'Tap the shutter'}
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* Night mode comparison */}
        <div data-reveal className="mt-6 grid items-center gap-8 rounded-[2.5rem] bg-[#f4f5f7] p-5 sm:p-10 lg:grid-cols-[1fr_1.6fr]">
          <div>
            <h3 className="headline text-4xl text-ink sm:text-5xl">
              Night, <span className="accent text-ripe">lifted.</span>
            </h3>
            <p className="mt-4 max-w-sm text-sm leading-relaxed text-graphite/65 sm:text-base">
              Drag to compare. Night mode recovers colour and detail while keeping the atmosphere intact.
            </p>
            <p className="mt-4 text-[11px] font-semibold uppercase tracking-[0.2em] text-graphite/45">Simulated concept comparison</p>
          </div>
          <div className="relative aspect-[4/5] select-none overflow-hidden rounded-[2rem] sm:aspect-[16/10]">
            <img src={night} alt={`${PHOTOS.nightStreet.alt}, with night mode`} loading="lazy" className="absolute inset-0 h-full w-full object-cover brightness-125 saturate-125" />
            <img
              src={night}
              alt=""
              loading="lazy"
              className="absolute inset-0 h-full w-full object-cover brightness-[0.35] saturate-50"
              style={{ clipPath: `inset(0 ${100 - split}% 0 0)` }}
            />
            <span className="absolute left-3 top-3 rounded-full bg-black/60 px-3 py-1 text-[11px] font-semibold text-white">Night mode off</span>
            <span className="absolute right-3 top-3 rounded-full bg-banana px-3 py-1 text-[11px] font-semibold text-ink">Night mode on</span>
            <span className="pointer-events-none absolute inset-y-0 w-0.5 bg-white" style={{ left: `${split}%` }}>
              <span className="absolute left-1/2 top-1/2 grid h-11 w-11 -translate-x-1/2 -translate-y-1/2 place-items-center rounded-full bg-white text-ink shadow-xl">
                <MoveHorizontal className="h-5 w-5" />
              </span>
            </span>
            <input
              type="range"
              min={0}
              max={100}
              value={split}
              onChange={(e) => setSplit(Number(e.target.value))}
              className="absolute inset-0 h-full w-full cursor-ew-resize touch-pan-y opacity-0"
              aria-label="Compare night mode"
            />
          </div>
        </div>

        {/* Editorial gallery */}
        <div className="mt-24 flex flex-wrap items-end justify-between gap-4">
          <h3 data-reveal className="headline text-4xl text-ink sm:text-6xl">
            Light, <span className="accent text-ripe">collected.</span>
          </h3>
          <p data-reveal className="max-w-xs text-sm text-graphite/60">
            A mood board for the Crescent. Tap any frame to view it larger.
          </p>
        </div>
        <div className="mt-8 grid grid-cols-2 gap-3 sm:gap-5 lg:grid-cols-6">
          {SAMPLES.map((s, i) => (
            <button
              key={s.id}
              type="button"
              data-frame
              onClick={() => setOpen(i)}
              className={cn('group relative overflow-hidden rounded-[1.75rem] bg-silver text-left', s.span)}
              aria-label={`View ${s.title}`}
            >
              <img src={photo(s.id, 1100)} alt={s.alt} loading="lazy" className="absolute inset-0 h-full w-full object-cover" />
              <span className="absolute inset-0 bg-gradient-to-t from-black/65 via-transparent to-transparent" />
              <span className="absolute bottom-4 left-4 right-4 text-white">
                <span className="block text-[10px] font-semibold uppercase tracking-[0.22em] text-banana">{s.lens}</span>
                <span className="headline block text-lg sm:text-2xl">{s.title}</span>
              </span>
            </button>
          ))}
        </div>
        <ConceptNote className="mt-10">Illustrative stock photography, not captured on a BANANA ONE. Camera specifications are fictional concepts.</ConceptNote>
      </div>

      <Modal open={open !== null} onClose={() => setOpen(null)} label="Photo preview" className="max-w-4xl bg-ink" closeTone="dark">
        {open !== null && (
          <figure className="text-white">
            <img src={photo(SAMPLES[open].id, 1600)} alt={SAMPLES[open].alt} className="max-h-[72svh] w-full object-contain" />
            <figcaption className="flex flex-wrap items-end justify-between gap-2 p-5">
              <span>
                <span className="block text-[10px] font-semibold uppercase tracking-[0.22em] text-banana">{SAMPLES[open].lens}</span>
                <span className="headline text-2xl">{SAMPLES[open].title}</span>
              </span>
              <span className="text-xs text-titanium/60">Photo: {SAMPLES[open].by} / Pexels</span>
            </figcaption>
          </figure>
        )}
      </Modal>
    </section>
  );
}
