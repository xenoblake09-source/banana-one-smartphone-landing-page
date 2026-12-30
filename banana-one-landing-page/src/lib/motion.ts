import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { useLayoutEffect, type DependencyList, type RefObject } from 'react';

gsap.registerPlugin(ScrollTrigger);
ScrollTrigger.config({ ignoreMobileResize: true });

export { gsap, ScrollTrigger };

export const MOTION_OK = '(prefers-reduced-motion: no-preference)';

export const prefersReducedMotion = () =>
  typeof window !== 'undefined' && window.matchMedia('(prefers-reduced-motion: reduce)').matches;

/**
 * GSAP setup scoped to one section. Skipped entirely for reduced motion, so the
 * markup itself must always describe the final, visible state.
 */
export function useMotion(
  scope: RefObject<HTMLElement | null>,
  setup: () => void,
  deps: DependencyList = [],
) {
  useLayoutEffect(() => {
    const mm = gsap.matchMedia(scope);
    mm.add(MOTION_OK, () => {
      setup();
    });
    return () => mm.revert();
  }, deps);
}

/** Mask reveals for [data-line] and fade-ups for [data-reveal] inside a section. */
export function reveal(root: HTMLElement | null) {
  if (!root) return;
  root.querySelectorAll<HTMLElement>('[data-line]').forEach((el) => {
    gsap.from(el, {
      yPercent: 135,
      duration: 1.15,
      ease: 'expo.out',
      delay: Number(el.dataset.line || 0),
      scrollTrigger: { trigger: el.parentElement, start: 'top 92%', once: true },
    });
  });
  root.querySelectorAll<HTMLElement>('[data-reveal]').forEach((el) => {
    // opacity (not visibility) keeps unrevealed content reachable by keyboard and screen readers
    gsap.from(el, {
      y: 48,
      opacity: 0,
      duration: 1.1,
      ease: 'power3.out',
      delay: Number(el.dataset.reveal || 0),
      scrollTrigger: { trigger: el, start: 'top 90%', once: true },
    });
  });
}
