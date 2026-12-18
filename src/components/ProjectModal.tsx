import { useEffect, useRef } from 'react';
import type { Project } from '../data/content';
import Todo from './Todo';

function ProjectLink({ label, href }: { label: string; href: string | null }) {
  if (!href) {
    return (
      <li className="min-h-11 py-2">
        {label} <Todo>TODO: add link</Todo>
      </li>
    );
  }
  return (
    <li>
      <a className="btn" href={href} target="_blank" rel="noopener noreferrer">
        {label}
        <span className="sr-only"> (opens in a new tab)</span>
      </a>
    </li>
  );
}

/** Uses the native <dialog> element: built-in focus trap, Esc to close and focus restore. */
export default function ProjectModal({
  project,
  onClose,
}: {
  project: Project | null;
  onClose: () => void;
}) {
  const ref = useRef<HTMLDialogElement>(null);

  useEffect(() => {
    const d = ref.current;
    if (!d) return;
    if (project && !d.open) d.showModal();
    if (!project && d.open) d.close();
  }, [project]);

  // Clicking the dim backdrop (a click whose target is the dialog itself) closes it.
  useEffect(() => {
    const d = ref.current;
    if (!d) return;
    const onClick = (e: MouseEvent) => {
      if (e.target === d) d.close();
    };
    d.addEventListener('click', onClick);
    return () => d.removeEventListener('click', onClick);
  }, []);

  return (
    <dialog
      ref={ref}
      className="project-dialog"
      aria-labelledby="project-dialog-title"
      onClose={onClose}
    >
      {project && (
        <div className="p-6 sm:p-8">
          <div className="flex items-start justify-between gap-4">
            <h3 id="project-dialog-title" className="text-2xl font-bold sm:text-3xl">
              {project.title}
            </h3>
            <button type="button" className="btn !px-4" onClick={() => ref.current?.close()}>
              Close<span className="sr-only"> project details</span>
            </button>
          </div>
          <div className="mt-4 space-y-3">
            {project.details.map((d) => (
              <p key={d}>{d}</p>
            ))}
          </div>
          <ul className="mt-5 flex flex-wrap gap-2" aria-label="Technologies">
            {project.tech.map((t) => (
              <li key={t} className="chip">
                {t}
              </li>
            ))}
          </ul>
          <div className="mt-6">
            {project.video ? (
              <video controls preload="none" className="w-full rounded-xl" src={project.video}>
                <track kind="captions" />
              </video>
            ) : (
              <div className="grid min-h-32 place-items-center rounded-xl border border-dashed border-white/25 p-4 text-center text-muted">
                <p>
                  Demo video <Todo>TODO: add video</Todo>
                </p>
              </div>
            )}
          </div>
          <ul className="mt-6 flex flex-wrap items-center gap-3">
            <ProjectLink label="GitHub" href={project.github} />
            <ProjectLink label="Live demo" href={project.demo} />
          </ul>
        </div>
      )}
    </dialog>
  );
}
