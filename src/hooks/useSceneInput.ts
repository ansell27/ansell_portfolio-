import { useEffect } from 'react';
import { store } from '../scene/store';

export const SECTION_IDS = [
  'hero',
  'about',
  'experience',
  'projects',
  'skills',
  'education',
  'contact',
] as const;

/**
 * Feeds the shared scene store with scroll position (as a fractional section index)
 * and pointer position. Passive listeners only; nothing here triggers React renders.
 */
export function useSceneInput(enabled: boolean, finePointer: boolean): void {
  useEffect(() => {
    if (!enabled) return;
    let tops: number[] = [];

    const measure = () => {
      tops = SECTION_IDS.map((id) => {
        const el = document.getElementById(id);
        return el ? el.getBoundingClientRect().top + window.scrollY : 0;
      });
    };

    const onScroll = () => {
      const y = window.scrollY + window.innerHeight * 0.4;
      let i = 0;
      for (let k = 0; k < tops.length; k++) if (tops[k] <= y) i = k;
      const next = tops[i + 1];
      const frac = next === undefined ? 0 : Math.min(1, (y - tops[i]) / (next - tops[i]));
      store.section = i + frac;
    };

    const onMove = (e: PointerEvent) => {
      store.px = (e.clientX / window.innerWidth) * 2 - 1;
      store.py = -((e.clientY / window.innerHeight) * 2 - 1);
    };

    const onDown = (e: PointerEvent) => {
      if (window.scrollY > window.innerHeight) return;
      store.rippleX = (e.clientX / window.innerWidth) * 2 - 1;
      store.rippleY = -((e.clientY / window.innerHeight) * 2 - 1);
      store.rippleAt = performance.now() / 1000;
    };

    const onResize = () => {
      measure();
      onScroll();
    };

    measure();
    onScroll();
    const ro = new ResizeObserver(onResize);
    ro.observe(document.body);
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('pointerdown', onDown, { passive: true });
    if (finePointer) window.addEventListener('pointermove', onMove, { passive: true });
    return () => {
      ro.disconnect();
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('pointerdown', onDown);
      window.removeEventListener('pointermove', onMove);
      store.px = 0;
      store.py = 0;
    };
  }, [enabled, finePointer]);
}
