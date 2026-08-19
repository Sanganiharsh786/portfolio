import Section from "./Section";
import Reveal from "./Reveal";
import { services } from "@/data/config";
import { CheckIcon } from "./Icons";

export default function Services({ className = "" }) {
  return (
    <Section
      className={className}
      id="services"
      eyebrow="Services"
      title="What I can build"
      intro="Four kinds of work I take on — as a freelance engagement or as part of your team."
    >
      <div className="grid gap-px overflow-hidden rounded-2xl border border-ink-700/70 bg-ink-700/50 sm:grid-cols-2">
        {services.map((service, i) => (
          <Reveal key={service.no} delay={(i % 2) * 80}>
            <div className="group h-full bg-ink-900 p-6 transition-colors duration-300 hover:bg-ink-850 sm:p-8">
              <span className="font-mono text-sm text-accent">{service.no}</span>
              <h3 className="mt-3 text-lg font-semibold tracking-tight text-white">
                {service.title}
              </h3>
              <p className="mt-2.5 text-[15px] leading-relaxed text-neutral-400">
                {service.desc}
              </p>
              <ul className="mt-5 space-y-2">
                {service.points.map((point) => (
                  <li key={point} className="flex items-center gap-2.5 text-sm text-neutral-500">
                    <CheckIcon className="h-3.5 w-3.5 shrink-0 text-accent" aria-hidden="true" />
                    {point}
                  </li>
                ))}
              </ul>
            </div>
          </Reveal>
        ))}
      </div>

      <Reveal delay={120}>
        <p className="mt-6 text-center text-sm text-neutral-500 sm:text-left">
          I work with startups, businesses and product teams that need modern, reliable web
          experiences — from a single scoped feature to a full build.
        </p>
      </Reveal>
    </Section>
  );
}
