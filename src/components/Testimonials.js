import Section from "./Section";
import Reveal from "./Reveal";
import { testimonials } from "@/data/config";
import { ArrowUpRight } from "./Icons";

/**
 * Renders nothing until at least one REAL testimonial exists in
 * `src/data/config.js`. The structure is ready; the content must be genuine.
 */
export default function Testimonials() {
  if (!testimonials.length) return null;

  return (
    <Section
      id="testimonials"
      eyebrow="Testimonials"
      title="What people I've worked with say"
    >
      <div className="grid gap-6 lg:grid-cols-3">
        {testimonials.map((item, i) => (
          <Reveal key={item.name} delay={i * 80}>
            <figure className="card card-lift flex h-full flex-col p-6 sm:p-7">
              <blockquote className="flex-1 text-[15px] leading-relaxed text-neutral-300">
                <p>&ldquo;{item.quote}&rdquo;</p>
              </blockquote>
              <figcaption className="mt-6 flex items-center justify-between gap-3 border-t border-ink-700/60 pt-5">
                <span>
                  <span className="block text-sm font-medium text-white">{item.name}</span>
                  <span className="block text-[13px] text-neutral-500">
                    {item.role}
                    {item.company ? ` · ${item.company}` : ""}
                  </span>
                </span>
                {item.link && (
                  <a
                    href={item.link}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={`View ${item.name}'s profile`}
                    className="shrink-0 text-neutral-500 transition-colors hover:text-accent"
                  >
                    <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                  </a>
                )}
              </figcaption>
            </figure>
          </Reveal>
        ))}
      </div>
    </Section>
  );
}
