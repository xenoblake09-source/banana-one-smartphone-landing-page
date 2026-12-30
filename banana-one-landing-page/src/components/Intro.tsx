import { useEffect, useRef, useState } from 'react';
import { gsap } from '../lib/motion';
import { lockScroll } from '../lib/scroll';
import { BananaMark, Wordmark } from './brand/BananaLogo';

/** Short cinematic curtain: the mark spins in, then lifts with a banana-curved edge. */
export function Intro({ onReveal }: { onReveal: () => void }) {
  const root = useRef<HTMLDivElement>(null);
  const [gone, setGone] = useState(false);
  const timeline = useRef<gsap.core.Timeline | null>(null);

  useEffect(() => {
    const unlock = lockScroll();
    const ctx = gsap.context(() => {
      timeline.current = gsap
        .timeline({ onComplete: () => setGone(true) })
        .fromTo('[data-i="mark"]', { scale: 0.3, rotate: -120, autoAlpha: 0 }, { scale: 1, rotate: 0, autoAlpha: 1, duration: 0.9, ease: 'back.out(1.5)' })
        .fromTo('[data-i="word"]', { y: 30, autoAlpha: 0 }, { y: 0, autoAlpha: 1, duration: 0.6, ease: 'power3.out' }, '-=0.45')
        .fromTo('[data-i="tag"]', { autoAlpha: 0, letterSpacing: '0.05em' }, { autoAlpha: 1, letterSpacing: '0.01em', duration: 0.6 }, '-=0.3')
        .add(() => {
          unlock();
          onReveal();
        }, '+=0.15')
        .to(root.current, { yPercent: -125, duration: 1, ease: 'expo.inOut' }, '<');
    }, root);
    return () => {
      ctx.revert();
      unlock();
    };
  }, []);

  if (gone) return null;

  return (
    <div
      ref={root}
      onClick={() => timeline.current?.progress(1)}
      className="fixed inset-0 z-[100] flex flex-col items-center justify-center bg-ink text-white"
      aria-hidden="true"
    >
      <div data-i="mark">
        <BananaMark className="h-24 w-24 sm:h-28 sm:w-28" stem="#8B7A45" />
      </div>
      <div data-i="word" className="mt-7">
        <Wordmark className="h-5" />
      </div>
      <p data-i="tag" className="accent mt-4 text-2xl text-titanium">
        Think differently.
      </p>
      <svg viewBox="0 0 100 20" preserveAspectRatio="none" className="absolute left-0 top-full h-[22vh] w-full -translate-y-px">
        <path d="M0 0H100Q50 38 0 0Z" fill="#08090b" />
      </svg>
    </div>
  );
}
