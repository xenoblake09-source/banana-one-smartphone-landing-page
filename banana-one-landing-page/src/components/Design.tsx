import { useEffect, useRef, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { Check } from 'lucide-react';
import { FINISH_ORDER, FINISHES, type Finish } from '../data/finishes';
import { gsap, prefersReducedMotion, reveal, useMotion } from '../lib/motion';
import { cn } from '../utils/cn';
import { PhoneBack } from './phone/PhoneBack';
import { PhoneFront, Wallpaper } from './phone/PhoneFront';
import { PhoneSide } from './phone/PhoneSide';
import { ConceptNote, Heading } from './ui/Heading';

type View = 'back' | 'front' | 'side' | 'camera' | 'frame';

const VIEWS: { id: View; label: string; title: string; text: string }[] = [
  { id: 'back', label: 'Back', title: 'The curve, front and centre.', text: 'Satin glass, one flowing crease and the banana-shaped camera deck.' },
  { id: 'front', label: 'Front', title: 'Edge to edge, with a smile.', text: 'A 6.8-inch canvas interrupted only by our crescent front camera.' },
  { id: 'side', label: 'Side', title: '7.4 mm of titanium.', text: 'A slim rail with the bright Peel Key exactly where your thumb rests.' },
  { id: 'camera', label: 'Camera', title: 'The Crescent.', text: 'Three sapphire-glass lenses following one sweeping arc.' },
  { id: 'frame', label: 'Titanium', title: 'Brushed, then polished.', text: 'A Grade 5 titanium rail, chamfered to a bright edge.' },
];

/** viewBox targets for the back render: the same vector phone, zoomed. */
const ZOOM: Record<'back' | 'camera' | 'frame', string> = {
  back: '-8 -125 376 990',
  camera: '-30 -84 400 440',
  frame: '246 0 138 232',
};

export function Design({ finish, onFinish }: { finish: Finish; onFinish: (f: Finish) => void }) {
  const root = useRef<HTMLElement>(null);
  const svg = useRef<SVGSVGElement>(null);
  const [view, setView] = useState<View>('back');
  const f = FINISHES[finish];
  const current = VIEWS.find((v) => v.id === view)!;
  const usesBack = view === 'back' || view === 'camera' || view === 'frame';
  const light = f.onStage === 'light';

  useMotion(root, () => reveal(root.current));

  useEffect(() => {
    if (view !== 'back' && view !== 'camera' && view !== 'frame') return;
    gsap.to(svg.current, {
      attr: { viewBox: ZOOM[view] },
      duration: prefersReducedMotion() ? 0 : 1.2,
      ease: 'expo.inOut',
    });
  }, [view]);

  return (
    <section id="design" ref={root} className="relative bg-white py-28 sm:py-36">
      <div className="mx-auto max-w-7xl px-4 sm:px-6">
        <Heading eyebrow="Design" lead="Pure form. Pure" accent="function.">
          Every line follows the banana curve — from the sweeping corners to the camera that embraces them.
        </Heading>

        <div
          data-reveal
          className={cn(
            'relative mt-14 h-[var(--sh)] overflow-hidden rounded-[2.5rem] [--sh:clamp(560px,86svh,780px)]',
            light ? 'text-white' : 'text-ink',
          )}
        >
          {FINISH_ORDER.map((id) => (
            <div
              key={id}
              className={cn('absolute inset-0 transition-opacity duration-700', id === finish ? 'opacity-100' : 'opacity-0')}
              style={{ background: FINISHES[id].stage }}
            />
          ))}

          {/* Back, camera and titanium views */}
          <div className={cn('absolute inset-0 transition-opacity duration-500', usesBack ? 'opacity-100' : 'opacity-0')}>
            <PhoneBack finish={finish} viewBox={ZOOM.back} svgRef={svg} className="h-full w-full drop-shadow-[0_30px_40px_rgba(8,9,11,0.28)]" />
          </div>

          {/* Front */}
          <div
            className={cn(
              'absolute inset-0 flex items-center justify-center transition-all duration-700',
              view === 'front' ? 'scale-100 opacity-100' : 'pointer-events-none scale-90 opacity-0',
            )}
          >
            <div className="product-shadow w-[calc(var(--sh)*0.368)]">
              <PhoneFront finish={finish}>
                <Wallpaper />
              </PhoneFront>
            </div>
          </div>

          {/* Side profile */}
          <div
            className={cn(
              'absolute inset-0 flex flex-col items-center justify-center px-5 transition-all duration-700',
              view === 'side' ? 'translate-x-0 opacity-100' : 'pointer-events-none translate-x-16 opacity-0',
            )}
          >
            <div className="relative w-full max-w-4xl">
              <PhoneSide finish={finish} className="product-shadow w-full" />
              <div className="mt-6 flex items-center gap-3 text-[11px] font-semibold uppercase tracking-[0.25em] opacity-70">
                <span className="h-3 w-px bg-current" />
                <span className="h-px flex-1 bg-current opacity-40" />
                162.8 mm
                <span className="h-px flex-1 bg-current opacity-40" />
                <span className="h-3 w-px bg-current" />
              </div>
              <div className="mt-8 flex justify-center">
                <span className="headline text-7xl sm:text-9xl">
                  7.4<span className="text-3xl">mm</span>
                </span>
              </div>
            </div>
          </div>

          {/* View switcher */}
          <div className="absolute inset-x-0 top-4 z-10 flex justify-center px-3 sm:top-6">
            <div className="glass no-scrollbar flex max-w-full gap-1 overflow-x-auto rounded-full p-1 text-ink" role="tablist" aria-label="Product views">
              {VIEWS.map((v) => (
                <button
                  key={v.id}
                  type="button"
                  role="tab"
                  aria-selected={view === v.id}
                  onClick={() => setView(v.id)}
                  className={cn('relative shrink-0 rounded-full px-3.5 py-2 text-xs font-semibold sm:px-5 sm:text-[13px]', view === v.id ? 'text-white' : 'text-graphite')}
                >
                  {view === v.id && <motion.span layoutId="view-pill" className="absolute inset-0 rounded-full bg-ink" transition={{ type: 'spring', stiffness: 360, damping: 32 }} />}
                  <span className="relative">{v.label}</span>
                </button>
              ))}
            </div>
          </div>

          {/* Caption */}
          <div className="absolute bottom-5 left-5 right-5 z-10 sm:bottom-8 sm:left-8 sm:max-w-xs">
            <AnimatePresence mode="wait">
              <motion.div
                key={view}
                initial={{ opacity: 0, y: 14 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                transition={{ duration: 0.3 }}
                className="glass rounded-2xl px-5 py-4 text-ink"
              >
                <h3 className="headline text-xl">{current.title}</h3>
                <p className="mt-1.5 text-[13px] leading-snug text-graphite/70">{current.text}</p>
              </motion.div>
            </AnimatePresence>
          </div>
        </div>

        {/* Finish selector */}
        <div data-reveal className="mt-6 grid grid-cols-2 gap-3 lg:grid-cols-4" role="radiogroup" aria-label="Finish">
          {FINISH_ORDER.map((id) => {
            const item = FINISHES[id];
            const selected = finish === id;
            return (
              <button
                key={id}
                type="button"
                role="radio"
                aria-checked={selected}
                onClick={() => onFinish(id)}
                className={cn(
                  'flex items-center gap-3 rounded-2xl border p-3 text-left transition-all sm:p-4',
                  selected ? 'border-ink bg-white shadow-lg' : 'border-silver bg-white hover:border-titanium',
                )}
              >
                <span className="relative grid h-10 w-10 shrink-0 place-items-center rounded-full shadow-[inset_0_0_0_1px_rgba(0,0,0,0.12)]" style={{ background: item.swatch }}>
                  {selected && <Check className={cn('h-4 w-4', id === 'midnight' ? 'text-white' : 'text-ink')} />}
                </span>
                <span className="min-w-0">
                  <span className="block text-[13px] font-semibold leading-tight text-ink sm:text-sm">{item.name}</span>
                  <span className="hidden truncate text-[11px] text-graphite/55 sm:block">{item.material}</span>
                </span>
              </button>
            );
          })}
        </div>
        <p className="mx-auto mt-5 max-w-xl text-center text-sm text-graphite/65" aria-live="polite">
          {f.description}
        </p>
        <ConceptNote className="mt-6">Dimensions and materials are fictional concept details.</ConceptNote>
      </div>
    </section>
  );
}
