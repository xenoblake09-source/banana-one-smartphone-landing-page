import { useLayoutEffect, useRef, useState, type ReactNode } from 'react';
import { Maximize2 } from 'lucide-react';
import { FINISHES } from '../data/finishes';
import { PHOTOS, photo } from '../data/media';
import { gsap, reveal, useMotion } from '../lib/motion';
import { cn } from '../utils/cn';
import { PhoneBack } from './phone/PhoneBack';
import { PhoneFront, Wallpaper } from './phone/PhoneFront';
import { PhoneSide } from './phone/PhoneSide';
import { Heading } from './ui/Heading';
import { Modal } from './ui/Modal';

interface Item {
  id: string;
  kicker: string;
  title: string;
  wide?: boolean;
  dark?: boolean;
  render: () => ReactNode;
}

const ITEMS: Item[] = [
  {
    id: 'front',
    kicker: 'Front view',
    title: 'Light, to the very edge.',
    render: () => (
      <div className="absolute inset-0 grid place-items-center" style={{ background: FINISHES.gold.stage }}>
        <div className="product-shadow w-[min(52%,260px)] pb-10">
          <PhoneFront finish="gold">
            <Wallpaper />
          </PhoneFront>
        </div>
      </div>
    ),
  },
  {
    id: 'lifestyle-architecture',
    kicker: 'Lifestyle',
    title: 'Made for sunny walls.',
    wide: true,
    dark: true,
    render: () => (
      <div className="absolute inset-0">
        <img src={photo(PHOTOS.yellowBuilding.id, 1600)} alt={PHOTOS.yellowBuilding.alt} loading="lazy" className="h-full w-full object-cover" />
        <div className="absolute right-[12%] top-[7%] h-[88%] rotate-[14deg]">
          <PhoneBack finish="gold" className="h-full w-auto drop-shadow-[-30px_40px_30px_rgba(8,20,40,0.45)]" />
        </div>
      </div>
    ),
  },
  {
    id: 'rear',
    kicker: 'Rear view',
    title: 'One flowing crease.',
    render: () => (
      <div className="absolute inset-0 grid place-items-center" style={{ background: FINISHES.titanium.stage }}>
        <div className="product-shadow h-[80%] -rotate-6 pb-6">
          <PhoneBack finish="titanium" className="h-full w-auto" />
        </div>
      </div>
    ),
  },
  {
    id: 'camera',
    kicker: 'Camera details',
    title: 'Sapphire along the arc.',
    dark: true,
    render: () => (
      <div className="absolute inset-0 overflow-hidden bg-[radial-gradient(90%_70%_at_30%_20%,#2b2f36,#08090b_70%)]">
        <PhoneBack finish="midnight" viewBox="-10 -30 280 360" className="h-full w-full" />
      </div>
    ),
  },
  {
    id: 'titanium',
    kicker: 'Titanium close-up',
    title: 'The sweep, in metal.',
    dark: true,
    render: () => (
      <div className="absolute inset-0 overflow-hidden bg-graphite">
        <PhoneBack finish="titanium" viewBox="168 548 224 230" className="h-full w-full" />
      </div>
    ),
  },
  {
    id: 'lifestyle-still',
    kicker: 'Lifestyle',
    title: 'Meet the muse.',
    wide: true,
    render: () => (
      <div className="absolute inset-0">
        <img src={photo(PHOTOS.bananaStill.id, 1600, 1100)} alt={PHOTOS.bananaStill.alt} loading="lazy" className="h-full w-full object-cover" />
        <div className="absolute bottom-[4%] right-[10%] h-[72%] rotate-[8deg]">
          <PhoneBack finish="arctic" className="h-full w-auto drop-shadow-[-24px_30px_24px_rgba(80,60,30,0.35)]" />
        </div>
      </div>
    ),
  },
  {
    id: 'profile',
    kicker: 'Side profile',
    title: 'Slim, with a spark of yellow.',
    wide: true,
    render: () => (
      <div className="absolute inset-0 flex flex-col items-center justify-center overflow-hidden bg-[linear-gradient(160deg,#ffffff,#e9ecef)]">
        <div className="w-[112%] -rotate-[9deg]">
          <PhoneSide finish="titanium" className="product-shadow w-full" />
        </div>
        <p className="headline mt-6 text-7xl text-ink sm:text-9xl">
          7.4<span className="text-3xl">mm</span>
        </p>
      </div>
    ),
  },
];

function Card({ item, onOpen }: { item: Item; onOpen: () => void }) {
  return (
    <button
      type="button"
      onClick={onOpen}
      data-card
      className={cn(
        'group relative shrink-0 overflow-hidden rounded-[2rem] bg-silver text-left',
        'aspect-[4/5] lg:aspect-auto lg:h-full',
        item.wide ? 'sm:col-span-2 sm:aspect-[16/11] lg:w-[min(62vw,820px)]' : 'lg:w-[min(36vw,460px)]',
      )}
      aria-label={`Enlarge ${item.kicker.toLowerCase()} image`}
    >
      <div data-parallax className="absolute inset-0 transition-transform duration-700 group-hover:scale-[1.04]">
        {item.render()}
      </div>
      <div className={cn('absolute inset-x-0 bottom-0 h-2/5', item.dark ? 'bg-gradient-to-t from-black/70 to-transparent' : 'bg-gradient-to-t from-white/90 via-white/40 to-transparent')} />
      <span className={cn('absolute bottom-5 left-6 right-16', item.dark ? 'text-white' : 'text-ink')}>
        <span className={cn('block text-[10px] font-semibold uppercase tracking-[0.24em]', item.dark ? 'text-banana' : 'text-graphite/55')}>{item.kicker}</span>
        <span className="headline mt-1 block text-2xl sm:text-3xl">{item.title}</span>
      </span>
      <span className="absolute bottom-5 right-5 grid h-10 w-10 place-items-center rounded-full bg-white/85 text-ink opacity-100 transition-opacity lg:opacity-0 lg:group-hover:opacity-100">
        <Maximize2 className="h-4 w-4" />
      </span>
    </button>
  );
}

export function Gallery() {
  const root = useRef<HTMLElement>(null);
  const pin = useRef<HTMLDivElement>(null);
  const track = useRef<HTMLDivElement>(null);
  const [open, setOpen] = useState<Item | null>(null);

  useMotion(root, () => reveal(root.current));

  // Desktop: vertical scroll drives a horizontal filmstrip
  useLayoutEffect(() => {
    const mm = gsap.matchMedia(root);
    mm.add('(min-width: 1024px) and (prefers-reduced-motion: no-preference)', () => {
      const distance = () => Math.max(0, track.current!.scrollWidth - document.documentElement.clientWidth);
      const move = gsap.to(track.current, {
        x: () => -distance(),
        ease: 'none',
        scrollTrigger: { trigger: pin.current, start: 'top top', end: () => `+=${distance()}`, scrub: 0.8, pin: true, invalidateOnRefresh: true, anticipatePin: 1 },
      });
      gsap.utils.toArray<HTMLElement>('[data-card]', track.current).forEach((card) => {
        gsap.fromTo(
          card,
          { clipPath: 'inset(8% 18% 8% 0% round 32px)' },
          { clipPath: 'inset(0% 0% 0% 0% round 32px)', ease: 'none', scrollTrigger: { trigger: card, containerAnimation: move, start: 'left 100%', end: 'left 60%', scrub: true } },
        );
      });
    });
    return () => mm.revert();
  }, []);

  return (
    <section id="gallery" ref={root} className="relative overflow-hidden bg-white">
      <div ref={pin} className="flex flex-col justify-center py-24 lg:h-[100svh] lg:min-h-[640px] lg:pb-8 lg:pt-24">
        <div className="px-4 sm:px-6 lg:px-12">
          <Heading
            eyebrow="Gallery"
            lead="Seen from every"
            accent="curve."
            className="lg:mx-0 lg:max-w-none lg:text-left [&_h2]:lg:text-[clamp(2.4rem,4.6vw,4.5rem)] [&_h2_.mask]:lg:inline-block [&_h2_.mask]:lg:pr-4"
          />
        </div>
        <div
          ref={track}
          className="mt-10 grid grid-cols-1 gap-4 px-4 sm:grid-cols-2 sm:px-6 lg:mt-8 lg:flex lg:h-[min(64svh,640px)] lg:w-max lg:gap-6 lg:px-12 motion-reduce:lg:w-full motion-reduce:lg:overflow-x-auto"
        >
          {ITEMS.map((item) => (
            <Card key={item.id} item={item} onOpen={() => setOpen(item)} />
          ))}
        </div>
      </div>

      <Modal open={!!open} onClose={() => setOpen(null)} label={open?.title ?? 'Gallery image'} className="max-w-4xl">
        {open && (
          <figure>
            <div className="relative aspect-[4/5] max-h-[72svh] w-full overflow-hidden sm:aspect-[4/3]">{open.render()}</div>
            <figcaption className="p-6">
              <p className="text-[10px] font-semibold uppercase tracking-[0.24em] text-graphite/55">{open.kicker}</p>
              <p className="headline mt-1 text-3xl text-ink">{open.title}</p>
              <p className="mt-2 text-xs text-graphite/55">Product render of the fictional BANANA ONE. Background photography is illustrative.</p>
            </figcaption>
          </figure>
        )}
      </Modal>
    </section>
  );
}
