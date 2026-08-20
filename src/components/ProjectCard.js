import Link from "next/link";
import ProjectPreview from "./ProjectPreview";
import { ArrowRight, ExternalIcon, GitHubIcon } from "./Icons";

/** Supporting project — condensed to the summary plus the top contributions. */
export default function ProjectCard({ project }) {
  return (
    <article className="card group flex h-full flex-col overflow-hidden transition-colors duration-300 hover:border-ink-600">
      <div className="relative aspect-[16/10] overflow-hidden border-b border-ink-700/60">
        <ProjectPreview project={project} />
      </div>

      <div className="flex flex-1 flex-col p-5 sm:p-6">
        <div className="flex flex-wrap items-center gap-x-3 gap-y-1 font-mono text-[11px] text-neutral-500">
          <span>{project.category}</span>
          <span aria-hidden="true" className="h-3 w-px bg-ink-600" />
          <span>{project.year}</span>
        </div>

        <h3 className="mt-2.5 text-xl font-semibold tracking-tight text-white">
          <Link href={`/projects/${project.id}`} className="transition-colors hover:text-accent">
            {project.title}
          </Link>
        </h3>
        <p className="mt-1 text-sm text-neutral-500">{project.tagline}</p>

        <p className="mt-4 text-[15px] leading-relaxed text-neutral-400">{project.summary}</p>

        <ul className="mt-5 space-y-2">
          {project.contribution.slice(0, 3).map((item) => (
            <li key={item} className="flex items-start gap-2.5 text-sm leading-relaxed text-neutral-400">
              <span aria-hidden="true" className="mt-1.5 h-1 w-1 shrink-0 rounded-full bg-accent" />
              <span>{item}</span>
            </li>
          ))}
        </ul>

        {/* Meta block: pinned to the bottom as one unit so the flexible
            space lands above the tags — the tag→divider→button spacing
            stays identical on every card regardless of content length. */}
        <div className="mt-auto pt-6">
          <ul className="flex flex-wrap gap-1.5">
            {project.technologies.map((tech) => (
              <li key={tech} className="tag">
                {tech}
              </li>
            ))}
          </ul>

          <div className="mt-6 flex flex-wrap items-center gap-2 border-t border-ink-700/60 pt-5">
            <Link href={`/projects/${project.id}`} className="btn-outline nudge text-sm">
              View Case Study <ArrowRight className="h-4 w-4" />
            </Link>
            {project.liveDemo && (
              <a
                href={project.liveDemo}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-ghost text-sm"
              >
                <ExternalIcon className="h-4 w-4" aria-hidden="true" /> Live Site
              </a>
            )}
            {project.github && (
              <a
                href={project.github}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-ghost text-sm"
              >
                <GitHubIcon className="h-4 w-4" aria-hidden="true" /> Source
              </a>
            )}
          </div>
        </div>
      </div>
    </article>
  );
}
