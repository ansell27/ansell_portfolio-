import { useState } from 'react';
import { education } from '../data/content';

/** Collapsible frosted-glass tab docked to the right edge. The GPA is also in the Education section. */
export default function GpaTab() {
  const [open, setOpen] = useState(false);
  const u = education.university;
  return (
    <aside
      aria-label="Academic snapshot"
      className="fixed right-0 top-1/2 z-30 hidden -translate-y-1/2 md:block"
    >
      <div className="gpa-tab rounded-l-2xl" data-open={open}>
        <button
          type="button"
          aria-expanded={open}
          aria-controls="gpa-panel"
          onClick={() => setOpen((v) => !v)}
          className="flex min-h-11 w-full items-center gap-2 rounded-l-2xl px-4 py-3 text-sm font-semibold"
        >
          <span>GPA</span>
          <span
            aria-hidden="true"
            className={`transition-transform ${open ? 'rotate-90' : '-rotate-90'}`}
          >
            ▾
          </span>
        </button>
        <div id="gpa-panel" hidden={!open} className="w-64 px-4 pb-4 text-sm">
          <p className="font-display text-3xl font-bold text-gradient">{u.gpa}</p>
          <p className="mt-1 text-muted">{u.degree}</p>
          <p className="mt-1 text-muted">{u.name}</p>
          <p className="mt-1 text-muted">{u.when}</p>
        </div>
      </div>
    </aside>
  );
}
