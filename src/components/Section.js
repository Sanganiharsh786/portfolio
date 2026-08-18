import Reveal from "./Reveal";

// Standard section shell with an optional eyebrow label + heading.
export default function Section({ id, eyebrow, title, intro, children, className = "" }) {
  return (
    <section id={id} className={`scroll-mt-20 py-16 sm:py-20 lg:py-28 ${className}`}>
      <div className="container-content">
        {(eyebrow || title) && (
          <Reveal className="mb-10 max-w-2xl sm:mb-12">
            {eyebrow && <span className="eyebrow">{eyebrow}</span>}
            {title && (
              <h2 className="text-2xl font-semibold tracking-tight text-white xs:text-3xl sm:text-4xl">
                {title}
              </h2>
            )}
            {intro && <p className="mt-4 text-base leading-relaxed text-neutral-400">{intro}</p>}
          </Reveal>
        )}
        {children}
      </div>
    </section>
  );
}
