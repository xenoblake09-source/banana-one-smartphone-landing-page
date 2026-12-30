import { useRef, type ReactNode } from 'react';
import { gsap, reveal, useMotion } from '../lib/motion';
import { Heading } from './ui/Heading';
import { PhoneBack } from './phone/PhoneBack';
import { PhoneFront } from './phone/PhoneFront';
import { PhoneSide } from './phone/PhoneSide';
import { BACK_RADII, squircle } from './phone/geometry';

const STATEMENT = 'Every detail has a purpose. Every curve has a reason. Nothing is ordinary.';

function Tile({ title, text, children, className }: { title: string; text: string; children: ReactNode; className?: string }) {
  return (
    <article data-reveal className={`group flex flex-col overflow-hidden rounded-[2rem] bg-[#f4f5f7] ${className ?? ''}`}>
      <div className="relative h-72 overflow-hidden">{children}</div>
      <div className="p-6 pt-4">
        <h3 className="headline text-2xl text-ink">{title}</h3>
        <p className="mt-2 text-sm leading-relaxed text-graphite/65">{text}</p>
      </div>
    </article>
  );
}

export function Introduction() {
  const root = useRef<HTMLElement>(null);

  useMotion(root, () => {
    reveal(root.current);
    gsap.fromTo(
      '[data-word]',
      { opacity: 0.12 },
      {
        opacity: 1,
        stagger: 0.1,
        ease: 'none',
        scrollTrigger: { trigger: '[data-statement]', start: 'top 85%', end: 'bottom 50%', scrub: true },
      },
    );
    gsap.fromTo(
      '[data-hero-product]',
      { scale: 1.28, yPercent: 10, rotate: -16 },
      {
        scale: 1,
        yPercent: 0,
        rotate: -8,
        ease: 'none',
        scrollTrigger: { trigger: '[data-stage]', start: 'top bottom', end: 'center center', scrub: 1 },
      },
    );
    gsap.fromTo(
      '[data-ghost]',
      { xPercent: 12 },
      { xPercent: -12, ease: 'none', scrollTrigger: { trigger: '[data-stage]', start: 'top bottom', end: 'bottom top', scrub: true } },
    );
  });

  return (
    <section id="introduction" ref={root} className="relative bg-white pb-28 pt-28 sm:pt-40">
      <div className="mx-auto max-w-7xl px-4 sm:px-6">
        <Heading eyebrow="Meet BANANA ONE" lead="Hello," accent="future." />

        <p data-statement className="headline mx-auto mt-10 max-w-4xl text-center text-3xl leading-[1.12] text-ink sm:text-5xl">
          {STATEMENT.split(' ').map((word, i) => (
            <span key={i} data-word className="mr-[0.24em] inline-block">
              {word}
            </span>
          ))}
        </p>

        {/* Huge product moment */}
        <div data-stage className="relative mt-20 h-[78svh] max-h-[820px] min-h-[520px] overflow-hidden rounded-[2.5rem] bg-ink">
          <div className="absolute inset-0 bg-[radial-gradient(60%_60%_at_50%_40%,rgba(255,200,40,0.28),transparent_70%)]" />
          <p data-ghost className="headline pointer-events-none absolute left-0 top-[14%] w-full whitespace-nowrap text-center text-[24vw] leading-none text-white/[0.05]">
            CURVED
          </p>
          <div className="absolute left-1/2 top-[8%] w-[min(440px,76vw)] -translate-x-1/2">
            <div data-hero-product className="-rotate-[8deg]">
              <PhoneBack finish="gold" className="w-full drop-shadow-[0_60px_60px_rgba(0,0,0,0.6)]" />
            </div>
          </div>
          <div className="absolute inset-x-0 bottom-0 h-1/2 bg-gradient-to-t from-ink via-ink/70 to-transparent" />
          <div className="absolute inset-x-0 bottom-0 flex flex-col gap-4 p-7 sm:flex-row sm:items-end sm:justify-between sm:p-12">
            <h3 data-reveal className="headline text-4xl text-white sm:text-6xl">
              Meet the <span className="accent gold-text-bright pr-1 text-[1.15em]">curve.</span>
            </h3>
            <p data-reveal="0.1" className="max-w-sm text-sm leading-relaxed text-titanium/85 sm:text-base">
              A silhouette you can recognise from across the room, and a camera shaped like the name it carries.
            </p>
          </div>
        </div>

        {/* Four signatures */}
        <div className="mt-6 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          <Tile title="The Crescent" text="Three lenses on one banana-shaped deck that hugs the sweeping corner.">
            <PhoneBack finish="titanium" viewBox="-12 -16 330 320" className="h-full w-full transition-transform duration-700 group-hover:scale-110" label="Close-up of the Crescent camera" />
          </Tile>

          <Tile title="The Sweep" text="Two quiet corners, two sweeping ones. Unmistakable in any hand.">
            <svg viewBox="-70 -40 500 830" className="h-full w-full py-3 transition-transform duration-700 group-hover:scale-105" role="img" aria-label="Design drawing of the BANANA ONE silhouette with two sweeping corners">
              <path d={squircle(0, 0, 360, 748, BACK_RADII)} fill="#fff" fillOpacity=".75" stroke="#24272b" strokeWidth="3" />
              {/* construction geometry */}
              <g fill="none" stroke="#8d949c" strokeWidth="2" strokeDasharray="7 9">
                <circle cx="96" cy="96" r="96" />
                <circle cx="264" cy="652" r="96" />
                <circle cx="310" cy="50" r="50" />
                <circle cx="50" cy="698" r="50" />
                <path d="M-50 374H410M180 -35V783" />
              </g>
              <path d="M0 170V107.5C0 31 31 0 107.5 0H170M360 578V640.5C360 717 329 748 252.5 748H190" fill="none" stroke="#f2b000" strokeWidth="13" strokeLinecap="round" />
              <g fontFamily="Inter, sans-serif" fontSize="30" fontWeight="600" fill="#24272b">
                <text x="70" y="120">R86</text>
                <text x="278" y="76" fontSize="24" fill="#8d949c">R44</text>
              </g>
              <rect x="78" y="338" width="204" height="72" rx="36" fill="#ffd23f" />
              <text x="180" y="389" textAnchor="middle" fontFamily="Instrument Serif, serif" fontStyle="italic" fontSize="52" fill="#08090b">
                the sweep
              </text>
            </svg>
          </Tile>

          <Tile title="The Peel Key" text="One bright key, right under your thumb. Make it do your favourite thing.">
            <div className="absolute inset-0 grid place-items-center">
              <div className="w-[470%] max-w-none rotate-90 transition-transform duration-700 group-hover:translate-y-3">
                <PhoneSide finish="titanium" className="w-full translate-x-[24%]" />
              </div>
            </div>
          </Tile>

          <Tile title="Just a smile" text="No notch. No pill. A tiny crescent camera that smiles back at you.">
            <div className="absolute left-1/2 top-6 w-[230%] -translate-x-1/2 transition-transform duration-700 group-hover:translate-y-2">
              <PhoneFront finish="titanium">
                <div className="absolute inset-0 bg-gradient-to-b from-[#fff3bd] via-[#ffd84a] to-[#f2b000]">
                  <p className="pt-[17cqw] text-center font-serif text-[9cqw] italic text-ink">hello there</p>
                </div>
              </PhoneFront>
            </div>
          </Tile>
        </div>
      </div>
    </section>
  );
}
