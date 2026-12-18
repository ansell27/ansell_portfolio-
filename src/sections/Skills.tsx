import { useState } from 'react';
import { skills } from '../data/content';
import { useEffects } from '../hooks/useEffects';
import SkillCloud from '../components/SkillCloud';
import Section from './Section';

export default function Skills() {
  const { motionOk, caps } = useEffects();
  const [cloudPref, setCloudPref] = useState(true);
  const [active, setActive] = useState<string | null>(null);
  const showCloud = cloudPref && motionOk && !caps.mobile;

  return (
    <Section id="skills" eyebrow="04 · Skills" title="Toolbox">
      {motionOk && !caps.mobile && (
        <div
          className="mb-6 flex flex-wrap items-center gap-3"
          role="group"
          aria-label="Skills view"
        >
          <button
            type="button"
            className="btn"
            aria-pressed={showCloud}
            onClick={() => setCloudPref(true)}
          >
            Cloud view
          </button>
          <button
            type="button"
            className="btn"
            aria-pressed={!showCloud}
            onClick={() => setCloudPref(false)}
          >
            List view
          </button>
        </div>
      )}

      {showCloud && (
        <div className="panel mb-8 p-4 sm:p-6">
          <SkillCloud activeCategory={active} />
          <div
            role="group"
            aria-label="Highlight a skill group"
            className="mt-4 flex flex-wrap gap-2"
          >
            {skills.map((g) => (
              <button
                key={g.category}
                type="button"
                aria-pressed={active === g.category}
                onClick={() => setActive((a) => (a === g.category ? null : g.category))}
                className="inline-flex min-h-11 items-center rounded-full border px-4 text-sm font-medium"
                style={{
                  color: g.color,
                  borderColor: g.color,
                  background: active === g.category ? 'rgb(255 255 255 / 0.12)' : 'transparent',
                }}
              >
                {g.category}
              </button>
            ))}
          </div>
        </div>
      )}

      <ul className={showCloud ? 'sr-only' : 'grid gap-5 sm:grid-cols-2 lg:grid-cols-3'}>
        {skills.map((g) => (
          <li key={g.category} className="panel p-5">
            <h3 className="text-lg font-semibold" style={{ color: g.color }}>
              {g.category}
            </h3>
            <ul className="mt-3 flex flex-wrap gap-2">
              {g.items.map((s) => (
                <li key={s} className="chip">
                  {s}
                </li>
              ))}
            </ul>
          </li>
        ))}
      </ul>
    </Section>
  );
}
