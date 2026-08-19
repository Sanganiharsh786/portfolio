import Link from "next/link";
import ProjectPreview from "./ProjectPreview";
import { ArrowRight, ExternalIcon, GitHubIcon } from "./Icons";

/**
 * The one project that carries the section. Visual on top, story underneath —
 * the story splits into two columns so the line length stays readable at full
 * container width instead of running edge to edge.
 */
export default function FeaturedProject({ project }) {
  return (
    <article className="card overflow-hidden">
      {/* Visual */}
      <div className="relative aspect-[16/10] border-b border-ink-700/60 sm:aspect-[2/1] lg:aspect-[21/9]">
        <ProjectPreview project={project} priority />
        <span className="absolute left-4 top-4 rounded-full border border-accent/30 bg-ink-950/85 px-3 py-1 font-mono text-[10px] uppercase tracking-[0.18em] text-accent backdrop-blur sm:left-6 sm:top-6">
          Featured
        </span>
      </div>

      {/* Story */}
      <div className="p-6 sm:p-8 lg:p-10">
        <div className="flex flex-wrap items-center gap-x-3 gap-y-1 font-mono text-[11px] text-neutral-500">
          <span>{project.category}</span>
          <span aria-hidden="true" className="h-3 w-px bg-ink-600" />
          <span>{project.year}</span>
          <span aria-hidden="true" className="h-3 w-px bg-ink-600" />
          <span>{project.role}</span>
        </div>

        <h3 className="mt-3 text-2xl font-semibold tracking-tight text-white sm:text-3xl">
          <Link href={`/projects/${project.id}`} className="transition-colors hover:text-accent">
            {project.title}
          </Link>
        </h3>
        <p className="mt-1.5 text-[15px] text-neutral-400">{project.tagline}</p>

        <div className="mt-8 grid gap-8 border-t border-ink-700/60 pt-8 lg:grid-cols-2 lg:gap-12">
          <dl className="space-y-6">
            <div>
              <dt className="font-mono text-[11px] uppercase tracking-[0.18em] text-accent">
                Problem
              </dt>
              <dd className="mt-2 text-[15px] leading-relaxed text-neutral-400">
                {project.problem}
              </dd>
            </div>
            <div>
              <dt className="font-mono text-[11px] uppercase tracking-[0.18em] text-accent">
                Solution
              </dt>
              <dd className="mt-2 text-[15px] leading-relaxed text-neutral-400">
                {project.solution}
              </dd>
            </div>
          </dl>

          <div>
            <h4 className="font-mono text-[11px] uppercase tracking-[0.18em] text-accent">
              What I built
            </h4>
            <ul className="mt-2 space-y-2.5">
              {project.contribution.slice(0, 4).map((item) => (
                <li
                  key={item}
                  className="flex items-start gap-2.5 text-[15px] leading-relaxed text-neutral-400"
                >
                  <span
                    aria-hidden="true"
                    className="mt-2 h-1 w-1 shrink-0 rounded-full bg-accent"
                  />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <ul className="mt-8 flex flex-wrap gap-1.5">
          {project.technologies.map((tech) => (
            <li key={tech} className="tag">
              {tech}
            </li>
          ))}
        </ul>

        <div className="mt-8 flex flex-wrap items-center gap-2 border-t border-ink-700/60 pt-7">
          <Link href={`/projects/${project.id}`} className="btn-primary nudge">
            View Case Study <ArrowRight className="h-4 w-4" />
          </Link>
          {project.liveDemo && (
            <a
              href={project.liveDemo}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-outline"
            >
              <ExternalIcon className="h-4 w-4" aria-hidden="true" /> Live Site
            </a>
          )}
          {project.github && (
            <a
              href={project.github}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-ghost"
            >
              <GitHubIcon className="h-4 w-4" aria-hidden="true" /> Source
            </a>
          )}
        </div>
      </div>
    </article>
  );
}
