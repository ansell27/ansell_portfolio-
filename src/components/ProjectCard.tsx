import { useRef } from 'react';
import type { PointerEvent } from 'react';
import type { Project } from '../data/content';
import { useEffects } from '../hooks/useEffects';

export default function ProjectCard({
  project,
  index,
  onOpen,
}: {
  project: Project;
  index: number;
  onOpen: (p: Project) => void;
}) {
  const { motionOk } = useEffects();
  const ref = useRef<HTMLElement>(null);

  const onMove = (e: PointerEvent<HTMLElement>) => {
    const el = ref.current;
    if (!el || !motionOk || e.pointerType !== 'mouse') return;
    const r = el.getBoundingClientRect();
    const x = (e.clientX - r.left) / r.width;
    const y = (e.clientY - r.top) / r.height;
    el.classList.add('is-tilting');
    el.style.setProperty('--ry', `${((x - 0.5) * 14).toFixed(2)}deg`);
    el.style.setProperty('--rx', `${((0.5 - y) * 14).toFixed(2)}deg`);
    el.style.setProperty('--mx', `${(x * 100).toFixed(1)}%`);
    el.style.setProperty('--my', `${(y * 100).toFixed(1)}%`);
    el.style.setProperty('--glow', '1');
  };

  const onLeave = () => {
    const el = ref.current;
    if (!el) return;
    el.classList.remove('is-tilting');
    el.style.setProperty('--rx', '0deg');
    el.style.setProperty('--ry', '0deg');
    el.style.setProperty('--glow', '0');
  };

  return (
    <li className="[perspective:1000px]">
      <article
        ref={ref}
        className="tilt-card panel flex h-full flex-col p-6 sm:p-7"
        onPointerMove={onMove}
        onPointerLeave={onLeave}
      >
        <div className="tilt-inner flex h-full flex-col">
          <p className="font-display text-sm font-semibold text-cyan">
            Project {String(index + 1).padStart(2, '0')}
          </p>
          <h3 className="mt-1 text-2xl font-semibold">{project.title}</h3>
          <p className="mt-3 text-muted">{project.summary}</p>
          <ul className="mt-4 flex flex-wrap gap-2" aria-label="Technologies">
            {project.tech.map((t) => (
              <li key={t} className="chip">
                {t}
              </li>
            ))}
          </ul>
          <div className="mt-auto pt-6">
            <button
              type="button"
              aria-haspopup="dialog"
              onClick={() => onOpen(project)}
              className="btn after:absolute after:inset-0 after:rounded-[1.25rem] after:content-['']"
            >
              View details<span className="sr-only"> of {project.title}</span>
            </button>
          </div>
        </div>
      </article>
    </li>
  );
}
