import Lenis from 'lenis';
import { gsap, prefersReducedMotion, ScrollTrigger } from './motion';

let lenis: Lenis | null = null;
let locks = 0;

/** Lenis smooth scrolling driven by GSAP's ticker so ScrollTrigger stays in sync. */
export function startSmoothScroll(): () => void {
  if (prefersReducedMotion()) return () => {};
  const instance = new Lenis({ lerp: 0.1, smoothWheel: true });
  lenis = instance;
  if (locks > 0) instance.stop();

  instance.on('scroll', ScrollTrigger.update);
  const tick = (time: number) => instance.raf(time * 1000);
  gsap.ticker.add(tick);
  gsap.ticker.lagSmoothing(0);

  return () => {
    gsap.ticker.remove(tick);
    instance.destroy();
    if (lenis === instance) lenis = null;
  };
}

export function scrollToSection(id: string) {
  const el = id === 'top' ? null : document.getElementById(id);
  if (id !== 'top' && !el) return;
  const top = el ? el.getBoundingClientRect().top + window.scrollY : 0;

  if (lenis) {
    lenis.scrollTo(top, { duration: 1.6, easing: (t) => 1 - Math.pow(1 - t, 4), force: true });
  } else {
    window.scrollTo({ top, behavior: prefersReducedMotion() ? 'auto' : 'smooth' });
  }
}

/** Stops page scrolling while an overlay is open. Returns the matching unlock. */
export function lockScroll(): () => void {
  locks += 1;
  lenis?.stop();
  document.documentElement.style.overflow = 'hidden';
  let released = false;
  return () => {
    if (released) return;
    released = true;
    locks = Math.max(0, locks - 1);
    if (locks === 0) {
      lenis?.start();
      document.documentElement.style.overflow = '';
    }
  };
}
