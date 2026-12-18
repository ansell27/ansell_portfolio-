import { useEffect, useRef } from 'react';
import { useEffects } from '../hooks/useEffects';

/**
 * Build a displacement map as a data URI: red encodes horizontal offset, green vertical.
 * Combined with a negative `scale` it makes the area under the lens look slightly magnified.
 */
const MAP =
  'data:image/svg+xml;utf8,' +
  encodeURIComponent(
    `<svg xmlns='http://www.w3.org/2000/svg' width='150' height='150'>
      <defs>
        <linearGradient id='r' x1='0' x2='1' y1='0' y2='0'><stop offset='0' stop-color='#000'/><stop offset='1' stop-color='#f00'/></linearGradient>
        <linearGradient id='g' x1='0' x2='0' y1='0' y2='1'><stop offset='0' stop-color='#000'/><stop offset='1' stop-color='#0f0'/></linearGradient>
      </defs>
      <rect width='150' height='150' fill='#808080'/>
      <rect width='150' height='150' fill='url(#r)'/>
      <rect width='150' height='150' fill='url(#g)' style='mix-blend-mode:screen'/>
    </svg>`,
  );

/**
 * A small glass bubble that follows the cursor over the hero (desktop only).
 * Refraction uses an SVG displacement filter via backdrop-filter, which Chromium browsers render;
 * other browsers still show the glass edge and highlight.
 */
export default function LiquidLens() {
  const { motionOk, caps } = useEffects();
  const lens = useRef<HTMLDivElement>(null);
  const active = motionOk && caps.finePointer && !caps.mobile;

  useEffect(() => {
    const el = lens.current;
    if (!el || !active) return;
    let x = 0;
    let y = 0;
    let cx = 0;
    let cy = 0;
    let raf = 0;
    const tick = () => {
      cx += (x - cx) * 0.2;
      cy += (y - cy) * 0.2;
      el.style.transform = `translate3d(${cx}px, ${cy}px, 0)`;
      raf = Math.abs(x - cx) + Math.abs(y - cy) > 0.3 ? requestAnimationFrame(tick) : 0;
    };
    const onMove = (e: PointerEvent) => {
      x = e.clientX;
      y = e.clientY;
      // only over the first screen (the hero)
      el.dataset.active = String(window.scrollY < window.innerHeight * 0.8);
      if (!raf) raf = requestAnimationFrame(tick);
    };
    const onLeave = () => {
      el.dataset.active = 'false';
    };
    window.addEventListener('pointermove', onMove, { passive: true });
    document.documentElement.addEventListener('pointerleave', onLeave);
    return () => {
      window.removeEventListener('pointermove', onMove);
      document.documentElement.removeEventListener('pointerleave', onLeave);
      cancelAnimationFrame(raf);
    };
  }, [active]);

  if (!active) return null;
  return (
    <>
      <svg width="0" height="0" className="absolute" aria-hidden="true" focusable="false">
        <filter
          id="lens-refraction"
          colorInterpolationFilters="sRGB"
          x="0"
          y="0"
          width="1"
          height="1"
        >
          <feImage href={MAP} x="0" y="0" width="150" height="150" result="map" />
          <feDisplacementMap
            in="SourceGraphic"
            in2="map"
            scale="-34"
            xChannelSelector="R"
            yChannelSelector="G"
          />
        </filter>
      </svg>
      <div ref={lens} className="lens" data-active="false" aria-hidden="true" />
    </>
  );
}
