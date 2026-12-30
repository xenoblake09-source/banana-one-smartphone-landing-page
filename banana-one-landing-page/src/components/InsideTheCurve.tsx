import { useRef, type ReactNode } from 'react';
import wallpaper from '../assets/wallpaper.webp';
import { gsap, reveal, useMotion } from '../lib/motion';
import { BANANA_BODY, BANANA_STEM, BANANA_TIP } from './brand/bananaPaths';
import { BACK_RADII, insetBody, PHONE_VIEWBOX } from './phone/geometry';
import { PhoneBack } from './phone/PhoneBack';

const outline = insetBody(0, BACK_RADII);
const inner = insetBody(12, BACK_RADII);

function Plate({ children, label }: { children: ReactNode; label: string }) {
  return (
    <svg viewBox={PHONE_VIEWBOX} className="h-full w-full" role="img" aria-label={label}>
      {children}
    </svg>
  );
}

function Banana({ transform, fill }: { transform: string; fill: string }) {
  return (
    <g transform={transform} fill={fill}>
      <path d={BANANA_BODY} />
      <path d={BANANA_STEM} />
      <path d={BANANA_TIP} />
    </g>
  );
}

const LAYERS: { title: string; text: string; face: ReactNode }[] = [
  {
    title: 'Satin glass and the Crescent',
    text: 'Back glass and camera deck',
    face: <PhoneBack finish="gold" className="h-full w-full" label="Back glass layer" />,
  },
  {
    title: 'Vapour cooling',
    text: 'Spreads heat along the curve',
    face: (
      <Plate label="Cooling layer">
        <defs>
          <linearGradient id="copper" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0" stopColor="#f3c69a" />
            <stop offset=".5" stopColor="#b8743e" />
            <stop offset="1" stopColor="#e6a873" />
          </linearGradient>
        </defs>
        <path d={outline} fill="url(#copper)" />
        <path d={inner} fill="none" stroke="#fff" strokeOpacity=".4" strokeWidth="3" />
        {[0, 1, 2, 3].map((i) => (
          <path
            key={i}
            d={`M${70 + i * 66} 60C${190 + i * 40} 240 ${20 + i * 40} 460 ${90 + i * 60} 690`}
            fill="none"
            stroke="#fff3e3"
            strokeWidth="12"
            strokeLinecap="round"
            strokeDasharray="70 26"
            className="animate-flow"
          />
        ))}
      </Plate>
    ),
  },
  {
    title: 'B1 logic board',
    text: 'Processor, memory and radios',
    face: (
      <Plate label="Logic board layer">
        <path d={outline} fill="#13221d" />
        <path d={inner} fill="none" stroke="#2f5a49" strokeWidth="3" />
        {Array.from({ length: 12 }, (_, i) => (
          <path key={i} d={`M${30 + i * 26} ${60 + (i % 3) * 40}V${300 + (i % 4) * 60}L${60 + i * 22} ${380 + (i % 4) * 60}V700`} fill="none" stroke="#3f7a60" strokeWidth="3" />
        ))}
        {[
          [52, 110, 96, 70],
          [220, 130, 90, 90],
          [60, 480, 70, 110],
          [200, 520, 110, 80],
          [150, 640, 80, 50],
        ].map(([x, y, w, h]) => (
          <rect key={`${x}-${y}`} x={x} y={y} width={w} height={h} rx="10" fill="#0c0f10" stroke="#93a39c" strokeWidth="2" />
        ))}
        <rect x="96" y="250" width="170" height="170" rx="22" fill="#111214" stroke="#ffd23f" strokeWidth="8" />
        <Banana transform="translate(143 268) scale(.78)" fill="#ffd23f" />
        <text x="181" y="394" textAnchor="middle" fontFamily="Outfit, sans-serif" fontWeight="700" fontSize="40" fill="#fff">
          B1
        </text>
      </Plate>
    ),
  },
  {
    title: 'All-day battery',
    text: 'A large, curve-shaped cell',
    face: (
      <Plate label="Battery layer">
        <path d={outline} fill="#1d2024" />
        <rect x="34" y="200" width="292" height="500" rx="46" fill="#ffcc1f" />
        <rect x="34" y="200" width="292" height="500" rx="46" fill="none" stroke="#fff1ad" strokeWidth="6" />
        <Banana transform="translate(90 300) scale(1.9)" fill="#1d2024" />
        <text x="180" y="600" textAnchor="middle" fontFamily="Outfit, sans-serif" fontWeight="700" fontSize="38" letterSpacing="4" fill="#1d2024">
          ALL-DAY
        </text>
        <rect x="120" y="120" width="120" height="50" rx="10" fill="#3b4046" />
      </Plate>
    ),
  },
  {
    title: '6.8″ AMOLED display',
    text: 'Set in a titanium frame',
    face: (
      <Plate label="Display layer">
        <defs>
          <clipPath id="plateScreen">
            <path d={inner} />
          </clipPath>
        </defs>
        <path d={outline} fill="#c8cdd2" />
        <image href={wallpaper} x="0" y="0" width="360" height="748" preserveAspectRatio="xMidYMid slice" clipPath="url(#plateScreen)" />
        <path d={inner} fill="none" stroke="#050506" strokeWidth="7" />
      </Plate>
    ),
  },
];

export function InsideTheCurve() {
  const root = useRef<HTMLElement>(null);
  const pin = useRef<HTMLDivElement>(null);

  useMotion(root, () => {
    reveal(root.current);
    const gapOf = () => parseFloat(getComputedStyle(pin.current!.querySelector('[data-gap]')!).height);
    const tl = gsap.timeline({
      scrollTrigger: { trigger: pin.current, start: 'top top', end: '+=160%', scrub: 0.7, pin: true, invalidateOnRefresh: true, anticipatePin: 1 },
    });
    gsap.utils.toArray<HTMLElement>('[data-layer]', root.current).forEach((layer, i) => {
      tl.fromTo(layer, { y: () => (2 - i) * gapOf() * 0.86 }, { y: 0, duration: 1, ease: 'power2.inOut' }, 0.1);
    });
    tl.fromTo('[data-label]', { autoAlpha: 0, x: 30 }, { autoAlpha: 1, x: 0, stagger: 0.12, duration: 0.3 }, 0.7).to({}, { duration: 0.3 });
  });

  return (
    <section id="inside" data-dark ref={root} className="relative bg-ink text-white">
      <div ref={pin} className="relative flex h-[100svh] min-h-[640px] flex-col items-center overflow-hidden px-4 pb-6 pt-24">
        <div className="pointer-events-none absolute left-1/2 top-1/2 h-[80vmin] w-[80vmin] -translate-x-1/2 -translate-y-1/2 rounded-full bg-[radial-gradient(circle,rgba(255,205,40,0.14),transparent_65%)]" />
        <div className="relative text-center">
          <h3 data-reveal className="headline text-4xl sm:text-6xl">
            Inside the <span className="accent gold-text-bright pr-1 text-[1.15em]">curve.</span>
          </h3>
          <p data-reveal="0.1" className="mt-3 text-sm text-titanium/60">
            Scroll to peel it apart. Concept illustration.
          </p>
        </div>

        <div className="relative flex w-full flex-1 items-center justify-center [--gap:min(10.5svh,62px)] [--w:min(34vw,19svh,150px)] lg:[--gap:min(12svh,104px)] lg:[--w:min(24svh,240px)]">
          <span data-gap className="invisible absolute h-[var(--gap)]" />
          <div className="relative h-[calc(var(--gap)*4+var(--w)*0.95)] w-full max-w-5xl">
            {LAYERS.map((layer, i) => (
              <div
                key={layer.title}
                className="absolute left-1/2 h-[calc(var(--w)*2.011)] w-[var(--w)] -translate-x-1/2 lg:left-[36%]"
                style={{ top: `calc(var(--gap) * ${i} - var(--w) * 0.535)`, zIndex: 10 - i }}
              >
                <div data-layer className="h-full w-full will-change-transform">
                  <div className="h-full w-full drop-shadow-[0_18px_16px_rgba(0,0,0,0.55)]" style={{ transform: 'scaleY(0.5) rotate(-60deg)' }}>
                    {layer.face}
                  </div>
                </div>
              </div>
            ))}
            {LAYERS.map((layer, i) => (
              <div
                key={layer.title}
                className="absolute hidden -translate-y-1/2 items-center gap-4 lg:flex"
                style={{ top: `calc(var(--gap) * ${i} + var(--w) * 0.47)`, left: 'calc(36% + var(--w) * 1.1)' }}
              >
                <div data-label className="flex items-center gap-4">
                  <span className="h-px w-16 bg-gradient-to-r from-transparent to-banana" />
                  <span>
                    <span className="block text-sm font-semibold">{layer.title}</span>
                    <span className="block text-xs text-titanium/55">{layer.text}</span>
                  </span>
                </div>
              </div>
            ))}
          </div>
        </div>

        <ol className="relative grid w-full max-w-md grid-cols-2 gap-x-4 gap-y-2 text-left lg:hidden">
          {LAYERS.map((layer, i) => (
            <li key={layer.title} data-label className="flex items-baseline gap-2 text-[11px] leading-tight text-titanium/80">
              <span className="font-bold text-banana">{i + 1}</span>
              {layer.title}
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
