import Link from "next/link";
import Section from "./Section";
import Reveal from "./Reveal";
import ProjectCard from "./ProjectCard";
import FeaturedProject from "./FeaturedProject";
import { featuredProject, supportingProjects } from "@/data/projects";
import { ArrowRight } from "./Icons";

export default function Projects() {
  return (
    <Section
      id="work"
      eyebrow="Selected Work"
      title="Products I've helped build"
      intro="Production applications, described by the problem they solve and the part I personally built. Every claim here is verifiable from the live product."
    >
      {featuredProject && (
        <Reveal>
          <FeaturedProject project={featuredProject} />
        </Reveal>
      )}

      {supportingProjects.length > 0 && (
        <div className="mt-6 grid gap-6 sm:mt-8 lg:grid-cols-2">
          {supportingProjects.map((project, i) => (
            <Reveal key={project.id} delay={(i % 2) * 90} className="h-full">
              <ProjectCard project={project} />
            </Reveal>
          ))}

          {/* Balances the grid and turns an empty slot into a conversion path
              rather than dead space. Drops out automatically once a third
              published project is added. */}
          {supportingProjects.length % 2 === 1 && (
            <Reveal delay={90}>
              <div className="flex h-full flex-col justify-center rounded-2xl border border-dashed border-ink-700 bg-ink-900/30 p-8 text-center sm:p-10">
                <p className="font-mono text-[11px] uppercase tracking-[0.18em] text-accent">
                  Next
                </p>
                <p className="mt-3 text-xl font-semibold tracking-tight text-white">
                  Your product could be the next one here.
                </p>
                <p className="mt-3 text-[15px] leading-relaxed text-neutral-400">
                  Tell me what you&apos;re building and I&apos;ll tell you how I&apos;d
                  approach it — architecture, scope and a realistic timeline.
                </p>
                <div className="mt-7">
                  <Link href="/#contact" className="btn-outline nudge">
                    Start a Conversation <ArrowRight className="h-4 w-4" />
                  </Link>
                </div>
              </div>
            </Reveal>
          )}
        </div>
      )}
    </Section>
  );
}
