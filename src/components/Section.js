import Reveal from "./Reveal";

/** Standard section shell with an optional eyebrow label + heading. */
export default function Section({
  id,
  eyebrow,
  title,
  intro,
  children,
  className = "",
  headerClassName = "",
}) {
  return (
    <section id={id} className={`scroll-mt-20 py-16 sm:py-20 lg:py-24 ${className}`}>
      <div className="container-content">
        {(eyebrow || title) && (
          <Reveal className={`mb-10 max-w-2xl sm:mb-14 ${headerClassName}`}>
            {eyebrow && <span className="eyebrow">{eyebrow}</span>}
            {title && <h2 className="h-section">{title}</h2>}
            {intro && (
              <p className="mt-4 text-[15px] leading-relaxed text-neutral-400 sm:text-base">
                {intro}
              </p>
            )}
          </Reveal>
        )}
        {children}
      </div>
    </section>
  );
}
