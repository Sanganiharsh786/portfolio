import Link from "next/link";
import { ArrowUpRight } from "./Icons";

/**
 * Project visual.
 *
 * With a real screenshot in `project.images`, it's used. Without one we render
 * a designed cover — a typographic poster for the project — rather than a
 * mock interface. A fake wireframe reads as a loading skeleton; a poster
 * reads as a deliberate choice.
 *
 * `size="lg"` is the featured / case-study treatment; the default is the
 * smaller supporting-card version. Pass `heading="h3"` to make the cover's
 * title the card's real (linked) heading instead of repeating it below, or
 * `showTitle={false}` where the page already has the title (case study).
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

export default function ProjectPreview({
  project,
  priority = false,
  size = "md",
  heading = null,
  showTitle = true,
  className = "",
}) {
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
  const lg = size === "lg";
  const domain = hostname(project.liveDemo || project.url);
  // Primary/secondary hue swap per project so neighbouring covers differ.
  const hue = isAlt ? "--accent-alt" : "--accent";
  const other = isAlt ? "--accent" : "--accent-alt";
  const TitleTag = heading || "span";

  return (
    <div
      className={`project-cover relative flex h-full w-full overflow-hidden bg-ink-900 ${className}`}
      style={{ "--cover-hue": `var(${hue})` }}
    >
      {/* Layered glow: primary hue top-left, the other hue bottom-right. */}
      <div
        aria-hidden="true"
        className="absolute inset-0 transition-transform duration-700 ease-out group-hover:scale-105"
        style={{
          backgroundImage: [
            `radial-gradient(60% 80% at 12% 0%, rgb(var(${hue}) / 0.26), transparent 70%)`,
            `radial-gradient(50% 70% at 100% 100%, rgb(var(${other}) / 0.14), transparent 70%)`,
          ].join(","),
        }}
      />
      <div
        aria-hidden="true"
        className="absolute inset-0 bg-grid [mask-image:radial-gradient(ellipse_at_30%_20%,black,transparent_75%)]"
      />
      {/* Diagonal light streak. */}
      <div
        aria-hidden="true"
        className="absolute -inset-x-1/4 top-0 h-px rotate-[-12deg] translate-y-24 opacity-60"
        style={{ background: `linear-gradient(90deg, transparent, rgb(var(${hue}) / 0.5), transparent)` }}
      />

      {/* Outlined monogram, cropped off the right edge. Generated content so
          the decorative stroke isn't treated as body text by contrast tools. */}
      <span
        aria-hidden="true"
        data-monogram={monogram(project.title)}
        className={`monogram monogram-outline pointer-events-none absolute -right-[0.06em] top-1/2 -translate-y-1/2 select-none font-bold leading-none tracking-tighter transition-transform duration-700 ease-out group-hover:-translate-x-2 ${
          lg ? "text-[11rem] sm:text-[16rem] lg:text-[20rem]" : "text-[9rem] sm:text-[11rem]"
        }`}
      />

      <div
        className={`relative mt-auto flex w-full flex-col ${
          lg ? "p-5 pt-14 sm:p-8 lg:p-10" : "p-5 sm:p-6"
        }`}
      >
        <span
          className={`font-mono uppercase tracking-[0.2em] ${lg ? "text-[11px]" : "text-[10px]"} ${
            isAlt ? "text-accent-alt" : "text-accent"
          }`}
        >
          {project.category}
          {lg && heading && (
            <span className="text-neutral-500">
              {" · "}
              {project.year} · {project.role}
            </span>
          )}
          {!lg && heading && <span className="text-neutral-500"> · {project.year}</span>}
        </span>
        {showTitle && (
          <TitleTag
            className={`mt-2 font-semibold tracking-tight text-white ${
              lg ? "text-3xl sm:text-5xl lg:text-6xl" : "text-2xl sm:text-3xl"
            }`}
          >
            {heading ? (
              <Link
                href={`/projects/${project.id}`}
                className="transition-colors hover:text-accent focus-visible:text-accent"
              >
                {project.title}
              </Link>
            ) : (
              project.title
            )}
          </TitleTag>
        )}
        {lg && showTitle && (
          <span className="mt-2 max-w-xl text-sm text-neutral-400 sm:text-base">{project.tagline}</span>
        )}

        <div className={`flex items-end justify-between gap-4 ${lg ? "mt-6 sm:mt-8" : "mt-4"}`}>
          {/* Stack chips only where the cover stands alone (case-study page);
              on cards the tag list below already shows the stack. */}
          {lg && !showTitle ? (
            <ul className="flex flex-wrap gap-1.5" aria-label="Built with">
              {project.technologies.slice(0, 5).map((t) => (
                <li
                  key={t}
                  className="rounded-full border border-ink-600/80 bg-ink-950/60 px-2.5 py-0.5 font-mono text-[10px] text-neutral-400 backdrop-blur-sm sm:text-[11px]"
                >
                  {t}
                </li>
              ))}
            </ul>
          ) : (
            <span />
          )}
          <span className="hidden shrink-0 items-center gap-1.5 font-mono text-[11px] uppercase tracking-[0.18em] text-neutral-500 xs:inline-flex">
            {domain ? (
              <>
                {domain}
                <ArrowUpRight className="h-3 w-3" aria-hidden="true" />
              </>
            ) : (
              "Case study"
            )}
          </span>
        </div>
      </div>
    </div>
  );
}
