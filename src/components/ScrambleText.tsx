import { useEffect, useRef } from 'react';
import { useEffects } from '../hooks/useEffects';

const GLYPHS = '01<>/\\{}[]#$%&*+=?ψφΩ∑';
const DURATION_MS = 900;

/**
 * Decodes the text letter by letter the first time it scrolls into view.
 * The real text always exists for screen readers and search engines.
 */
export default function ScrambleText({ text }: { text: string }) {
  const { motionOk } = useEffects();
  const visible = useRef<HTMLSpanElement>(null);
  const played = useRef(false);

  useEffect(() => {
    const el = visible.current;
    if (!el) return;
    el.textContent = text;
    if (!motionOk || played.current) return;

    let raf = 0;
    const run = () => {
      played.current = true;
      const start = performance.now();
      const step = (now: number) => {
        const p = Math.min(1, (now - start) / DURATION_MS);
        const revealed = Math.floor(p * text.length);
        el.textContent = text
          .split('')
          .map((ch, i) =>
            ch === ' ' || i < revealed ? ch : GLYPHS[Math.floor(Math.random() * GLYPHS.length)],
          )
          .join('');
        if (p < 1) raf = requestAnimationFrame(step);
      };
      raf = requestAnimationFrame(step);
    };

    const io = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting) return;
        io.disconnect();
        run();
      },
      { threshold: 0.6 },
    );
    io.observe(el);
    return () => {
      io.disconnect();
      cancelAnimationFrame(raf);
      el.textContent = text;
    };
  }, [text, motionOk]);

  return (
    <>
      <span className="sr-only">{text}</span>
      <span ref={visible} aria-hidden="true">
        {text}
      </span>
    </>
  );
}
