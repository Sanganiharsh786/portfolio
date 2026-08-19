import Section from "./Section";
import Reveal from "./Reveal";
import { about } from "@/data/config";

export default function About() {
  return (
    <Section id="about" eyebrow="About" title="Engineering with product sense">
      <div className="grid gap-10 lg:grid-cols-[1.35fr_0.65fr] lg:gap-14">
        <Reveal>
          <p className="text-lg font-medium leading-relaxed text-white sm:text-xl sm:leading-relaxed">
            {about.lead}
          </p>
          <div className="mt-6 space-y-5 text-[15px] leading-relaxed text-neutral-400 sm:text-base">
            {about.paragraphs.map((para, i) => (
              <p key={i}>{para}</p>
            ))}
          </div>
        </Reveal>

        <Reveal delay={120}>
          <dl className="card divide-y divide-ink-700/60 p-5 sm:p-6">
            {about.facts.map((fact) => (
              <div
                key={fact.label}
                className="flex items-start justify-between gap-4 py-3 first:pt-0 last:pb-0"
              >
                <dt className="shrink-0 text-sm text-neutral-500">{fact.label}</dt>
                <dd className="min-w-0 break-words text-right text-sm font-medium text-white">
                  {fact.value}
                </dd>
              </div>
            ))}
          </dl>
        </Reveal>
      </div>
    </Section>
  );
}
