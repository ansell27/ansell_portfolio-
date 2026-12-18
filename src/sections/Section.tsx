import type { ReactNode } from 'react';
import Reveal from '../components/Reveal';
import SectionHeading from '../components/SectionHeading';

/** Shared wrapper so every content section has the same width, spacing and labelled landmark. */
export default function Section({
  id,
  eyebrow,
  title,
  children,
}: {
  id: string;
  eyebrow: string;
  title: string;
  children: ReactNode;
}) {
  return (
    <section id={id} aria-labelledby={`${id}-title`} className="px-4 py-16 sm:py-24">
      <div className="mx-auto max-w-6xl">
        <SectionHeading id={`${id}-title`} eyebrow={eyebrow} title={title} />
        <Reveal>{children}</Reveal>
      </div>
    </section>
  );
}
