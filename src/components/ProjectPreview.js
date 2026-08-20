import { ArrowUpRight } from "./Icons";

/**
 * Project visual.
 *
 * With a real screenshot in `project.images`, it's used. Without one we render
 * a designed cover plate — the live domain as the hero element — rather than a
 * mock interface. A fake wireframe reads as a loading skeleton; a cover reads
 * as a deliberate choice.
 */
function hostname(url) {
  if (!url) return "";
  return url.replace(/^https?:\/\//, "").replace(/^www\./, "").replace(/\/$/, "");
}

function monogram(title) {
  return title
    .split(/\s+/)
    .map((word) => word[0])
    .join("")
    .slice(0, 2)
    .toUpperCase();
}

export default function ProjectPreview({ project, priority = false }) {
  const image = project.images?.[0];

  if (image) {
    return (
      // eslint-disable-next-line @next/next/no-img-element
      <img
        src={image}
        alt={`${project.title} — interface screenshot`}
        loading={priority ? "eager" : "lazy"}
        decoding="async"
        className="h-full w-full object-cover object-top transition-transform duration-500 ease-out group-hover:scale-[1.03]"
      />
    );
  }

  const isAlt = project.accent === "violet";
  const domain = hostname(project.liveDemo || project.url);
  // Inline so the gradient can read the themed CSS variable directly.
  const hue = isAlt ? "--accent-alt" : "--accent";

  return (
    <div className="relative flex h-full w-full items-center justify-center overflow-hidden bg-ink-900">
      <div
        aria-hidden="true"
        className="absolute inset-0"
        style={{
          backgroundImage: `radial-gradient(ellipse at 30% 15%, rgb(var(${hue}) / 0.16), transparent 62%)`,
        }}
      />
      <div aria-hidden="true" className="absolute inset-0 bg-grid opacity-60" />

      {/* Oversized monogram, sitting behind the plate as texture. Rendered
          via CSS generated content (not a text node) so its intentionally
          faint styling isn't reported as a contrast failure. */}
      <span
        aria-hidden="true"
        data-monogram={monogram(project.title)}
        className={`monogram pointer-events-none absolute select-none text-[9rem] font-bold leading-none tracking-tighter sm:text-[12rem] ${
          isAlt ? "text-accent-alt/[0.07]" : "text-accent/[0.07]"
        }`}
      />

      <div className="relative flex flex-col items-center px-6 text-center">
        <span
          className={`font-mono text-xl font-medium tracking-tight sm:text-2xl ${
            isAlt ? "text-accent-alt" : "text-accent"
          }`}
        >
          {domain || project.title}
        </span>
        <span
          aria-hidden="true"
          className={`mt-3 h-px w-12 ${isAlt ? "bg-accent-alt/40" : "bg-accent/40"}`}
        />
        <span className="mt-3 inline-flex items-center gap-1.5 font-mono text-[11px] uppercase tracking-[0.18em] text-neutral-500">
          {domain ? (
            <>
              Live product
              <ArrowUpRight className="h-3 w-3" aria-hidden="true" />
            </>
          ) : (
            "Case study"
          )}
        </span>
      </div>
    </div>
  );
}
