import Section from "./Section";
import Reveal from "./Reveal";
import ProjectCard from "./ProjectCard";
import { projects } from "@/data/projects";

export default function Projects() {
  const hasExamples = projects.some((p) => p.isExample);

  return (
    <Section
      id="work"
      eyebrow="Selected Work"
      title="Featured projects"
      intro="A selection of applications I've worked on, focused on what I personally built and contributed."
    >
      {hasExamples && (
        <Reveal className="mb-8">
          <p className="rounded-xl border border-ink-700/70 bg-ink-900/50 px-4 py-3 text-sm text-neutral-400">
            <span className="font-mono text-accent">Note:</span> The projects below are labeled
            example projects used to demonstrate the type of work I do — not client-attributed work.
            They are structured so real projects can be dropped in easily.
          </p>
        </Reveal>
      )}

      <div className="grid gap-5 sm:gap-6 lg:grid-cols-2">
        {projects.map((project, i) => (
          <Reveal key={project.id} delay={(i % 2) * 100}>
            <ProjectCard project={project} />
          </Reveal>
        ))}
      </div>
    </Section>
  );
}
