import { useState } from 'react';
import { projects } from '../data/content';
import type { Project } from '../data/content';
import ProjectCard from '../components/ProjectCard';
import ProjectModal from '../components/ProjectModal';
import Section from './Section';

export default function Projects() {
  const [selected, setSelected] = useState<Project | null>(null);
  return (
    <Section id="projects" eyebrow="03 · Projects" title="Featured work">
      <ul className="grid gap-6 md:grid-cols-2">
        {projects.map((p, i) => (
          <ProjectCard key={p.id} project={p} index={i} onOpen={setSelected} />
        ))}
      </ul>
      <ProjectModal project={selected} onClose={() => setSelected(null)} />
    </Section>
  );
}
