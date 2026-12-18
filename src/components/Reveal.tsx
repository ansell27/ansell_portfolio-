import { useEffect, useRef, useState } from 'react';
import type { ReactNode } from 'react';
import { useEffects } from '../hooks/useEffects';

/** Fades and lifts content in once when it scrolls into view (CSS transition, no animation library). */
export default function Reveal({
  children,
  className = '',
}: {
  children: ReactNode;
  className?: string;
}) {
  const { motionOk } = useEffects();
  const ref = useRef<HTMLDivElement>(null);
  const [shown, setShown] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el || !motionOk) return;
    const io = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting) return;
        setShown(true);
        io.disconnect();
      },
      { rootMargin: '0px 0px -60px 0px' },
    );
    io.observe(el);
    return () => io.disconnect();
  }, [motionOk]);

  const hidden = motionOk && !shown;
  return (
    <div ref={ref} className={`${className} ${hidden ? 'reveal-hidden' : 'reveal-shown'}`}>
      {children}
    </div>
  );
}
