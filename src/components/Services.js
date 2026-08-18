import Section from "./Section";
import Reveal from "./Reveal";
import { services } from "@/data/config";

export default function Services() {
  return (
    <Section
      id="services"
      eyebrow="Services"
      title="How I can help"
      intro="Ways I can support your product — from building features to fixing and improving existing apps."
    >
      <div className="grid gap-px overflow-hidden rounded-2xl border border-ink-700/70 bg-ink-700/40 sm:grid-cols-2 lg:grid-cols-4">
        {services.map((service, i) => (
          <Reveal key={service.no} delay={(i % 4) * 60}>
            <div className="group h-full bg-ink-900 p-5 transition-colors duration-300 hover:bg-ink-850 sm:p-6">
              <span className="font-mono text-sm text-accent">{service.no}</span>
              <h3 className="mt-3 text-base font-semibold text-white">{service.title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-neutral-400">{service.desc}</p>
            </div>
          </Reveal>
        ))}
      </div>
    </Section>
  );
}
