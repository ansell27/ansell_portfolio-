import { education } from '../data/content';
import Todo from '../components/Todo';
import Section from './Section';

export default function Education() {
  const { university: u, school, certifications } = education;
  return (
    <Section id="education" eyebrow="05 · Education" title="Education & certifications">
      <div className="grid gap-6 lg:grid-cols-2">
        <div className="space-y-6">
          <article className="panel p-6">
            <h3 className="text-xl font-semibold">{u.name}</h3>
            <p className="mt-1">{u.degree}</p>
            <p className="text-muted">
              <time>{u.when}</time> · GPA {u.gpa}
            </p>
            <h4 className="mt-4 text-sm font-semibold uppercase tracking-wider text-cyan">
              Relevant coursework
            </h4>
            <ul className="mt-2 flex flex-wrap gap-2">
              {u.coursework.map((c) => (
                <li key={c} className="chip">
                  {c}
                </li>
              ))}
            </ul>
          </article>
          <article className="panel p-6">
            <h3 className="text-xl font-semibold">{school.name}</h3>
            <p>{school.detail}</p>
            <p className="text-muted">
              {school.extra ?? (
                <>
                  Board and years <Todo>TODO: optional</Todo>
                </>
              )}
            </p>
          </article>
        </div>
        <div className="panel p-6">
          <h3 className="text-xl font-semibold">Certifications &amp; achievements</h3>
          <ul className="mt-4 divide-y divide-white/10">
            {certifications.map((c) => (
              <li key={c.title} className="flex flex-wrap justify-between gap-2 py-3">
                <span>{c.title}</span>
                <span className="text-muted">
                  {c.issuer} · {c.year}
                </span>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </Section>
  );
}
