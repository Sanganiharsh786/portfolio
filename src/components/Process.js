import Section from "./Section";
import Reveal from "./Reveal";
import { process } from "@/data/config";

/**
 * How I Work — the idea → design → build → ship motif from the hero,
 * expanded. The connecting rule is the same visual device.
 */
export default function Process({ className = "" }) {
  return (
    <Section
      className={className}
      id="process"
      eyebrow="How I Work"
      title="Idea → interface → product"
      intro="The same four steps on every project, whether it's a one-week feature or a full build."
    >
      <div className="relative">
        {/* The rule that ties the four steps together on wide screens. */}
        <span
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-0 top-[3.85rem] hidden h-px bg-gradient-to-r from-accent/50 via-ink-700 to-transparent lg:block"
        />
        <ol className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4 lg:gap-5">
          {process.map((step, i) => (
            <Reveal key={step.no} delay={i * 80} as="li" className="relative">
              <div className="card card-lift group h-full p-6">
                <div className="flex items-center justify-between gap-3">
                  <span className="font-mono text-[11px] font-semibold tracking-[0.18em] text-accent">
                    {step.stage}
                  </span>
                  <span className="font-mono text-sm text-neutral-700 transition-colors duration-300 group-hover:text-accent">
                    {step.no}
                  </span>
                </div>
                <span
                  aria-hidden="true"
                  className="mt-4 block h-2.5 w-2.5 rounded-full bg-accent/70 ring-4 ring-ink-950 transition-[background-color,box-shadow] duration-300 group-hover:bg-accent group-hover:shadow-[0_0_0_6px_rgb(var(--accent)/0.15)]"
                />
                <h3 className="mt-4 text-base font-semibold tracking-tight text-white">
                  {step.title}
                </h3>
                <p className="mt-2 text-[15px] leading-relaxed text-neutral-400">{step.desc}</p>
              </div>
            </Reveal>
          ))}
        </ol>
      </div>
    </Section>
  );
}
