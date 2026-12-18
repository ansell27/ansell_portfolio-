import { useEffect, useMemo, useRef } from 'react';
import { skills } from '../data/content';

interface Tag {
  label: string;
  color: string;
  category: string;
  x: number;
  y: number;
  z: number;
}

/** Spread every skill over a sphere with a Fibonacci spiral. */
function buildTags(): Tag[] {
  const all = skills.flatMap((g) =>
    g.items.map((label) => ({ label, color: g.color, category: g.category })),
  );
  const n = all.length;
  return all.map((t, i) => {
    const y = 1 - (2 * (i + 0.5)) / n;
    const r = Math.sqrt(1 - y * y);
    const phi = i * Math.PI * (3 - Math.sqrt(5));
    return { ...t, x: Math.cos(phi) * r, y, z: Math.sin(phi) * r };
  });
}

const TILT = 0.35;

/**
 * Decorative orbiting tag cloud (aria-hidden). The same skills exist as a real list next to it.
 * The cloud rotates, speeds up toward the pointer side and dims groups that are not selected.
 */
export default function SkillCloud({ activeCategory }: { activeCategory: string | null }) {
  const stage = useRef<HTMLDivElement>(null);
  const tagEls = useRef<Array<HTMLSpanElement | null>>([]);
  const tags = useMemo(buildTags, []);
  const active = useRef(activeCategory);

  useEffect(() => {
    active.current = activeCategory;
  }, [activeCategory]);

  useEffect(() => {
    const el = stage.current;
    if (!el) return;
    let angle = 0;
    let speed = 0.12;
    let targetSpeed = 0.12;
    let raf = 0;
    let last = performance.now();
    let radius = 200;
    let radiusX = 260;
    let inView = false;

    const measure = () => {
      radius = Math.max(110, Math.min(el.clientWidth / 2 - 70, el.clientHeight / 2 - 30, 230));
      radiusX = Math.max(radius, Math.min(el.clientWidth / 2 - 110, 480));
    };

    const frame = (now: number) => {
      const dt = Math.min(0.05, (now - last) / 1000);
      last = now;
      speed += (targetSpeed - speed) * Math.min(1, dt * 3);
      angle += speed * dt;
      const ca = Math.cos(angle);
      const sa = Math.sin(angle);
      const ct = Math.cos(TILT);
      const st = Math.sin(TILT);
      tags.forEach((t, i) => {
        const node = tagEls.current[i];
        if (!node) return;
        const x1 = t.x * ca + t.z * sa;
        const z1 = -t.x * sa + t.z * ca;
        const y2 = t.y * ct - z1 * st;
        const z2 = t.y * st + z1 * ct;
        const d = (z2 + 1) / 2;
        const dim = active.current && active.current !== t.category ? 0.18 : 1;
        node.style.transform = `translate(-50%, -50%) translate(${(x1 * radiusX).toFixed(1)}px, ${(y2 * radius).toFixed(1)}px) scale(${(0.72 + 0.4 * d).toFixed(3)})`;
        node.style.opacity = String((0.4 + 0.6 * d) * dim);
        node.style.zIndex = String(Math.round(d * 100));
      });
      raf = inView && !document.hidden ? requestAnimationFrame(frame) : 0;
    };

    const start = () => {
      if (!raf) {
        last = performance.now();
        raf = requestAnimationFrame(frame);
      }
    };
    const io = new IntersectionObserver(([e]) => {
      inView = e.isIntersecting;
      if (inView) start();
    });
    io.observe(el);
    const onVisibility = () => {
      if (!document.hidden && inView) start();
    };
    const onMove = (e: PointerEvent) => {
      if (e.pointerType !== 'mouse') return;
      const r = el.getBoundingClientRect();
      targetSpeed = 0.12 + ((e.clientX - r.left) / r.width - 0.5) * 1.2;
    };
    const onLeave = () => {
      targetSpeed = 0.12;
    };
    measure();
    const ro = new ResizeObserver(measure);
    ro.observe(el);
    document.addEventListener('visibilitychange', onVisibility);
    el.addEventListener('pointermove', onMove);
    el.addEventListener('pointerleave', onLeave);
    return () => {
      cancelAnimationFrame(raf);
      io.disconnect();
      ro.disconnect();
      document.removeEventListener('visibilitychange', onVisibility);
      el.removeEventListener('pointermove', onMove);
      el.removeEventListener('pointerleave', onLeave);
    };
  }, [tags]);

  return (
    <div
      ref={stage}
      aria-hidden="true"
      className="relative h-[28rem] w-full overflow-hidden sm:h-[32rem]"
    >
      {tags.map((t, i) => (
        <span
          key={`${t.category}-${t.label}`}
          ref={(n) => {
            tagEls.current[i] = n;
          }}
          className="cloud-tag"
          style={{ color: t.color }}
        >
          {t.label}
        </span>
      ))}
    </div>
  );
}
