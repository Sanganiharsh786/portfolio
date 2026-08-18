import Link from "next/link";
import { GitHubIcon, ExternalIcon, ArrowRight } from "./Icons";

// Renders a screenshot if provided, otherwise a clearly-labeled placeholder.
function ProjectThumb({ project }) {
  const hasImage = project.images && project.images.length > 0;
  if (hasImage) {
    return (
      // eslint-disable-next-line @next/next/no-img-element
      <img
        src={project.images[0]}
        alt={`${project.title} screenshot`}
        className="h-full w-full object-cover"
      />
    );
  }
  return (
    <div className="flex h-full w-full flex-col items-center justify-center gap-2 bg-grid text-center">
      <span className="font-mono text-xs uppercase tracking-widest text-neutral-600">
        Screenshot placeholder
      </span>
      <span className="text-[11px] text-neutral-700">Add an image in data/projects.js</span>
    </div>
  );
}

export default function ProjectCard({ project }) {
  const { id, title, category, description, role, technologies, github, liveDemo, isExample } = project;

  return (
    <article className="card group flex flex-col overflow-hidden transition-colors duration-300 hover:border-ink-600">
      {/* Thumb */}
      <div className="relative aspect-[16/10] overflow-hidden border-b border-ink-700/70 bg-ink-850">
        <ProjectThumb project={project} />
        {isExample && (
          <span className="absolute left-3 top-3 rounded-full border border-accent/30 bg-ink-950/80 px-2.5 py-1 font-mono text-[10px] uppercase tracking-wider text-accent backdrop-blur">
            Example Project
          </span>
        )}
      </div>

      {/* Body */}
      <div className="flex flex-1 flex-col p-5 sm:p-6">
        <div className="mb-2 flex flex-wrap items-center justify-between gap-x-3 gap-y-1">
          <span className="font-mono text-xs text-neutral-500">{category}</span>
          <span className="font-mono text-xs text-neutral-600">{role}</span>
        </div>

        <h3 className="text-lg font-semibold text-white">
          <Link href={`/projects/${id}`} className="transition-colors hover:text-accent">
            {title}
          </Link>
        </h3>

        <p className="mt-2 line-clamp-3 text-sm leading-relaxed text-neutral-400">{description}</p>

        {/* Tech */}
        <ul className="mt-4 flex flex-wrap gap-1.5">
          {technologies.slice(0, 6).map((t) => (
            <li key={t} className="tag">
              {t}
            </li>
          ))}
        </ul>

        {/* Actions */}
        <div className="mt-6 flex flex-wrap items-center gap-2 border-t border-ink-700/60 pt-5">
          <Link href={`/projects/${id}`} className="btn-outline text-sm">
            View Case Study <ArrowRight className="h-4 w-4" />
          </Link>

          {/* Buttons only render when a real link exists */}
          {liveDemo ? (
            <a
              href={liveDemo}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-ghost text-sm"
            >
              <ExternalIcon className="h-4 w-4" /> Live Project
            </a>
          ) : null}

          {github ? (
            <a href={github} target="_blank" rel="noopener noreferrer" className="btn-ghost text-sm">
              <GitHubIcon className="h-4 w-4" /> GitHub
            </a>
          ) : null}
        </div>
      </div>
    </article>
  );
}
