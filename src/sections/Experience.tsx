import { experience } from '../data/content';
import Todo from '../components/Todo';
import Section from './Section';

export default function Experience() {
  return (
    <Section id="experience" eyebrow="02 · Experience" title="Internships">
      <ol className="relative space-y-6 border-l-2 border-cyan/40 pl-6 sm:pl-8">
        {experience.map((job) => (
          <li key={job.company} className="relative">
            <span
              aria-hidden="true"
              className="absolute -left-[2.15rem] top-7 h-3.5 w-3.5 rounded-full bg-gradient-to-br from-cyan to-violet shadow-[0_0_14px_#22d3ee] sm:-left-[2.65rem]"
            />
            <article className="panel p-6 sm:p-8">
              <div className="flex flex-wrap items-baseline justify-between gap-2">
                <h3 className="text-2xl font-semibold">{job.company}</h3>
                <p className="text-muted">
                  <time>{job.year}</time>
                  {job.location ? ` · ${job.location}` : ''}
                </p>
              </div>
              <p className="mt-1 font-medium text-violet">
                {job.role ?? (
                  <>
                    Role title <Todo>TODO: add role title</Todo>
                  </>
                )}
              </p>
              <ul className="mt-4 list-disc space-y-2 pl-5 marker:text-cyan">
                {job.points.map((p) => (
                  <li key={p}>{p}</li>
                ))}
              </ul>
            </article>
          </li>
        ))}
      </ol>
    </Section>
  );
}
