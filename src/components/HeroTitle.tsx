import { useEffect, useRef } from 'react';
import { useEffects } from '../hooks/useEffects';
import { profile } from '../data/content';

const WORDS = profile.name.split(' ');
/** Index (in the first word) of the letter that wears the eyes. */
const EYE_WORD = 0;
const EYE_LETTER = 3;

const clamp = (v: number, lo: number, hi: number) => Math.min(hi, Math.max(lo, v));

type Orientation = DeviceOrientationEvent & { requestPermission?: () => Promise<string> };

/**
 * The name as chunky 3D letters that tilt toward the cursor. One letter has eyes that follow it.
 * On touch devices the letters react to taps and (where available) device tilt.
 */
export default function HeroTitle() {
  const { motionOk } = useEffects();
  const root = useRef<HTMLHeadingElement>(null);

  useEffect(() => {
    const h = root.current;
    if (!h || !motionOk) return;
    const letters = Array.from(h.querySelectorAll<HTMLElement>('.hero-letter'));
    const eyes = Array.from(h.querySelectorAll<HTMLElement>('.eye'));
    let target: { x: number; y: number } | null = null;
    let tilt: { x: number; y: number } | null = null;
    let raf = 0;

    const render = () => {
      raf = 0;
      for (const letter of letters) {
        let rx = 0;
        let ry = 0;
        if (tilt) {
          ry = tilt.x * 24;
          rx = -tilt.y * 24;
        } else if (target) {
          const r = letter.getBoundingClientRect();
          ry = clamp((target.x - (r.left + r.width / 2)) / 420, -1, 1) * 30;
          rx = -clamp((target.y - (r.top + r.height / 2)) / 420, -1, 1) * 30;
        }
        letter.style.transform = `rotateX(${rx.toFixed(1)}deg) rotateY(${ry.toFixed(1)}deg)`;
      }
      for (const eye of eyes) {
        const pupil = eye.firstElementChild as HTMLElement | null;
        if (!pupil) continue;
        const r = eye.getBoundingClientRect();
        let ox = 0;
        let oy = 0;
        const max = r.width * 0.22;
        if (tilt) {
          ox = tilt.x * max;
          oy = -tilt.y * max;
        } else if (target) {
          const dx = target.x - (r.left + r.width / 2);
          const dy = target.y - (r.top + r.height / 2);
          const len = Math.hypot(dx, dy) || 1;
          const k = Math.min(1, len / 60) * max;
          ox = (dx / len) * k;
          oy = (dy / len) * k;
        }
        pupil.style.transform = `translate(${ox.toFixed(1)}px, ${oy.toFixed(1)}px)`;
      }
    };
    const schedule = () => {
      if (!raf) raf = requestAnimationFrame(render);
    };

    const onPointer = (e: PointerEvent) => {
      target = { x: e.clientX, y: e.clientY };
      tilt = null;
      schedule();
    };
    const onLeave = () => {
      target = null;
      schedule();
    };
    const onOrientation = (e: Event) => {
      const o = e as DeviceOrientationEvent;
      if (o.gamma === null || o.beta === null) return;
      tilt = { x: clamp(o.gamma / 30, -1, 1), y: clamp((o.beta - 50) / 30, -1, 1) };
      schedule();
    };

    let orientationOn = false;
    const enableOrientation = async () => {
      if (orientationOn || !('DeviceOrientationEvent' in window)) return;
      const ctor = DeviceOrientationEvent as unknown as Orientation;
      if (typeof ctor.requestPermission === 'function') {
        try {
          if ((await ctor.requestPermission()) !== 'granted') return;
        } catch {
          return;
        }
      }
      orientationOn = true;
      window.addEventListener('deviceorientation', onOrientation);
    };
    const onDown = (e: PointerEvent) => {
      onPointer(e);
      if (e.pointerType === 'touch') void enableOrientation();
    };

    window.addEventListener('pointermove', onPointer, { passive: true });
    window.addEventListener('pointerdown', onDown, { passive: true });
    document.documentElement.addEventListener('pointerleave', onLeave);
    return () => {
      window.removeEventListener('pointermove', onPointer);
      window.removeEventListener('pointerdown', onDown);
      window.removeEventListener('deviceorientation', onOrientation);
      document.documentElement.removeEventListener('pointerleave', onLeave);
      cancelAnimationFrame(raf);
      for (const l of letters) l.style.transform = '';
    };
  }, [motionOk]);

  return (
    <h1
      ref={root}
      className="hero-title font-display text-[clamp(3.4rem,13vw,8rem)] font-bold leading-[0.98]"
    >
      <span className="sr-only">{profile.name}</span>
      <span aria-hidden="true">
        {WORDS.map((word, w) => (
          <span key={word} className="block whitespace-nowrap">
            {word.split('').map((ch, i) => (
              <span key={i} className="hero-letter">
                {ch}
                {w === EYE_WORD && i === EYE_LETTER && (
                  <span className="eyes">
                    <span className="eye">
                      <span className="pupil" />
                    </span>
                    <span className="eye">
                      <span className="pupil" />
                    </span>
                  </span>
                )}
              </span>
            ))}
          </span>
        ))}
      </span>
    </h1>
  );
}
