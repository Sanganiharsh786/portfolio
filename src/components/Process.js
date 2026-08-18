import Section from "./Section";
import Reveal from "./Reveal";
import { process } from "@/data/config";

export default function Process() {
  return (
    <Section
      id="process"
      eyebrow="Process"
      title="How I work"
      intro="A simple, reliable process for turning requirements into production-ready interfaces."
    >
      <div className="grid gap-5 sm:grid-cols-2 sm:gap-6 lg:grid-cols-3">
        {process.map((step, i) => (
          <Reveal key={step.no} delay={(i % 3) * 80}>
            <div className="card group relative h-full p-6 transition-colors duration-300 hover:border-accent/40">
              <span className="font-mono text-4xl font-semibold text-ink-700 transition-colors duration-300 group-hover:text-accent">
                {step.no}
              </span>
              <h3 className="mt-3 text-base font-semibold text-white">{step.title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-neutral-400">{step.desc}</p>
            </div>
          </Reveal>
        ))}
      </div>
    </Section>
  );
}
