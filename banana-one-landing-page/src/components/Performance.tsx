import { useRef } from 'react';
import { BrainCircuit, Cpu, Layers, Sparkles, Wind } from 'lucide-react';
import { gsap, reveal, useMotion } from '../lib/motion';
import { BANANA_BODY, BANANA_STEM, BANANA_TIP } from './brand/bananaPaths';
import { ConceptNote, Heading } from './ui/Heading';

const STATS = [
  { value: 3, unit: 'nm', label: 'Process concept' },
  { value: 8, unit: '', label: 'CPU cores' },
  { value: 6, unit: '', label: 'Graphics cores' },
  { value: 16, unit: 'GB', label: 'Unified memory' },
];

function ChipArt() {
  const traces = Array.from({ length: 7 }, (_, i) => {
    const x = 222 + i * 26;
    return `M${x} 196V${162 - (i % 3) * 14}L${x + (i - 3) * 24} ${108 - (i % 2) * 18}V${16 + (i % 3) * 22}`;
  });

  return (
    <svg viewBox="0 0 600 600" className="h-full w-full" role="img" aria-label="Concept illustration of the BANANA B1 processor">
      <defs>
        <linearGradient id="chipBody" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#3b3f46" />
          <stop offset=".5" stopColor="#15161a" />
          <stop offset="1" stopColor="#050506" />
        </linearGradient>
        <linearGradient id="chipRim" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#fff1b0" />
          <stop offset=".45" stopColor="#b98c14" />
          <stop offset="1" stopColor="#ffd23f" />
        </linearGradient>
        <radialGradient id="chipGlow">
          <stop offset="0" stopColor="#ffd23f" stopOpacity=".55" />
          <stop offset="1" stopColor="#ffd23f" stopOpacity="0" />
        </radialGradient>
      </defs>
      <circle cx="300" cy="300" r="230" fill="url(#chipGlow)" className="animate-glow" />
      {[0, 90, 180, 270].map((angle) => (
        <g key={angle} transform={`rotate(${angle} 300 300)`} fill="none">
          {traces.map((d, i) => (
            <g key={d}>
              <path d={d} stroke="#fff" strokeOpacity=".12" strokeWidth="2" />
              <path
                d={d}
                stroke={(i + angle / 90) % 3 === 0 ? '#6c8fff' : '#ffd23f'}
                strokeWidth="2.6"
                strokeLinecap="round"
                strokeDasharray="10 86"
                className="animate-flow"
                style={{ animationDelay: `${-(i * 0.37 + angle / 200)}s` }}
              />
            </g>
          ))}
          {traces.map((_, i) => (
            <rect key={i} x={217 + i * 26} y="182" width="10" height="16" rx="2" fill="#8c9097" />
          ))}
        </g>
      ))}
      <rect x="196" y="196" width="208" height="208" rx="34" fill="url(#chipRim)" />
      <rect x="201" y="201" width="198" height="198" rx="30" fill="url(#chipBody)" />
      <rect x="216" y="216" width="168" height="168" rx="20" fill="none" stroke="#fff" strokeOpacity=".08" />
      <g transform="translate(270 232) scale(.62)" fill="url(#chipRim)">
        <path d={BANANA_BODY} />
        <path d={BANANA_STEM} />
        <path d={BANANA_TIP} />
      </g>
      <text x="300" y="350" textAnchor="middle" fill="#fff" fontFamily="Outfit, sans-serif" fontWeight="700" fontSize="52" letterSpacing="2">
        B1
      </text>
      <text x="300" y="374" textAnchor="middle" fill="#c8cdd2" fontFamily="Inter, sans-serif" fontSize="11" letterSpacing="5">
        CONCEPT SILICON
      </text>
    </svg>
  );
}

function Feature({ icon: Icon, title, text, children }: { icon: typeof Cpu; title: string; text: string; children: React.ReactNode }) {
  return (
    <article data-reveal className="group flex flex-col rounded-[2rem] bg-white/[0.05] p-6 ring-1 ring-white/10 transition-colors hover:bg-white/[0.08]">
      <div className="flex h-28 items-center justify-center">{children}</div>
      <div className="mt-5 flex items-center gap-2 text-banana">
        <Icon className="h-4 w-4" />
        <span className="h-px flex-1 bg-white/10" />
      </div>
      <h3 className="headline mt-4 text-2xl text-white">{title}</h3>
      <p className="mt-2 text-sm leading-relaxed text-titanium/70">{text}</p>
    </article>
  );
}

export function Performance() {
  const root = useRef<HTMLElement>(null);

  useMotion(root, () => {
    reveal(root.current);
    gsap.from('[data-chip]', {
      scale: 0.6,
      rotate: -25,
      autoAlpha: 0,
      duration: 1.6,
      ease: 'expo.out',
      scrollTrigger: { trigger: '[data-chip]', start: 'top 80%', once: true },
    });
    gsap.utils.toArray<HTMLElement>('[data-count]', root.current).forEach((el) => {
      const counter = { v: 0 };
      gsap.to(counter, {
        v: Number(el.dataset.count),
        duration: 1.8,
        ease: 'power3.out',
        onUpdate: () => {
          el.textContent = String(Math.round(counter.v));
        },
        scrollTrigger: { trigger: el, start: 'top 90%', once: true },
      });
    });
  });

  return (
    <section id="performance" data-dark ref={root} className="relative overflow-hidden bg-graphite py-28 text-white sm:py-36">
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(80%_50%_at_50%_30%,rgba(8,9,11,0.85),transparent)]" />
      <div className="relative mx-auto max-w-7xl px-4 sm:px-6">
        <Heading tone="dark" eyebrow="Performance" lead="Powerfully" accent="simple.">
          The B1 concept processor is designed to feel instant, stay cool and get out of your way.
        </Heading>

        <div data-chip className="mx-auto mt-10 aspect-square w-full max-w-xl">
          <ChipArt />
        </div>

        <div className="mt-6 grid grid-cols-2 gap-px overflow-hidden rounded-[2rem] bg-white/10 lg:grid-cols-4">
          {STATS.map((s) => (
            <div key={s.label} className="bg-[#1c1f23] px-4 py-8 text-center">
              <p className="headline text-5xl sm:text-7xl">
                <span data-count={s.value}>{s.value}</span>
                <span className="gold-text-bright text-[0.45em]">{s.unit}</span>
              </p>
              <p className="mt-2 text-xs text-titanium/60">{s.label}</p>
            </div>
          ))}
        </div>

        <div className="mt-5 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          <Feature icon={Cpu} title="Next-gen processor" text="A concept B1 chip that balances speedy cores with frugal ones.">
            <div className="grid grid-cols-4 gap-2">
              {Array.from({ length: 8 }, (_, i) => (
                <span key={i} className="h-9 w-9 animate-glow rounded-lg bg-gradient-to-br from-banana to-ripe" style={{ animationDelay: `${i * -0.55}s` }} />
              ))}
            </div>
          </Feature>
          <Feature icon={Wind} title="Intelligent cooling" text="A vapour layer spreads warmth into the titanium rail, quietly.">
            <svg viewBox="0 0 200 100" className="h-full w-full" aria-hidden="true">
              {[20, 40, 60, 80].map((y, i) => (
                <path
                  key={y}
                  d={`M5 ${y}C40 ${y - 22} 60 ${y + 22} 100 ${y}S160 ${y - 22} 195 ${y}`}
                  fill="none"
                  stroke={i % 2 ? '#6c8fff' : '#c8cdd2'}
                  strokeWidth="3"
                  strokeLinecap="round"
                  strokeDasharray="36 60"
                  className="animate-flow"
                  style={{ animationDelay: `${i * -0.5}s` }}
                />
              ))}
            </svg>
          </Feature>
          <Feature icon={Layers} title="Smooth multitasking" text="Jump between your apps and pick up exactly where you left off.">
            <div className="relative h-24 w-36">
              {['bg-tech', 'bg-titanium', 'bg-banana'].map((c, i) => (
                <span
                  key={c}
                  className={`absolute top-0 h-24 w-16 rounded-xl ${c} shadow-xl transition-transform duration-500`}
                  style={{ left: `${i * 34}px`, transform: `rotate(${(i - 1) * 8}deg)` }}
                />
              ))}
            </div>
          </Feature>
          <Feature icon={BrainCircuit} title="Advanced AI experiences" text="Ask naturally and get help that stays private on your device.">
            <div className="w-full max-w-[220px] space-y-2 text-xs">
              <p className="ml-auto w-fit rounded-2xl rounded-br-sm bg-banana px-3 py-2 font-medium text-ink">Find that lake at sunset</p>
              <p className="flex w-fit items-center gap-2 rounded-2xl rounded-bl-sm bg-white/10 px-3 py-2">
                <Sparkles className="h-3.5 w-3.5 text-tech" /> Found 3 golden shots
              </p>
            </div>
          </Feature>
        </div>
        <ConceptNote tone="dark" className="mt-10">
          Processor, memory and AI details are fictional concepts. No benchmark or performance results are claimed.
        </ConceptNote>
      </div>
    </section>
  );
}
