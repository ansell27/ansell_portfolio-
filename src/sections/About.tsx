import { about } from '../data/content';
import Section from './Section';

export default function About() {
  return (
    <Section id="about" eyebrow="01 · About" title="Who I am">
      <div className="grid gap-6 lg:grid-cols-[2fr_1fr]">
        <div className="panel space-y-4 p-6 sm:p-8 text-lg">
          {about.bio.map((p) => (
            <p key={p}>{p}</p>
          ))}
        </div>
        <div className="space-y-6">
          <div className="panel p-6">
            <h3 className="mb-3 text-xl font-semibold">Languages</h3>
            <ul className="space-y-2">
              {about.languages.map((l) => (
                <li key={l.name} className="flex justify-between gap-4">
                  <span>{l.name}</span>
                  <span className="text-muted">{l.level}</span>
                </li>
              ))}
            </ul>
          </div>
          <div className="panel p-6">
            <h3 className="mb-3 text-xl font-semibold">What I&apos;m looking for</h3>
            <p>{about.lookingFor}</p>
          </div>
        </div>
      </div>
    </Section>
  );
}
