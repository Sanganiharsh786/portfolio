import Section from "./Section";
import Reveal from "./Reveal";
import { experience } from "@/data/config";
import { BriefcaseIcon, CheckIcon } from "./Icons";

export default function Experience() {
  return (
    <Section id="experience" eyebrow="Experience" title="Where I've worked">
      <Reveal>
        <div className="card p-5 sm:p-8">
          <div className="flex flex-col gap-4 border-b border-ink-700/60 pb-6 sm:flex-row sm:items-start sm:justify-between">
            <div className="flex items-start gap-4">
              <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border border-ink-700 bg-ink-850 text-accent">
                <BriefcaseIcon className="h-5 w-5" />
              </div>
              <div>
                <h3 className="text-lg font-semibold text-white">{experience.position}</h3>
                <p className="text-sm text-neutral-400">{experience.company}</p>
              </div>
            </div>
            <span className="tag shrink-0">{experience.duration}</span>
          </div>

          <p className="mt-6 text-sm leading-relaxed text-neutral-300">{experience.description}</p>

          <ul className="mt-6 grid gap-3 sm:grid-cols-2">
            {experience.bullets.map((bullet) => (
              <li key={bullet} className="flex items-start gap-2.5 text-sm text-neutral-400">
                <CheckIcon className="mt-0.5 h-4 w-4 shrink-0 text-accent" />
                <span>{bullet}</span>
              </li>
            ))}
          </ul>
        </div>
      </Reveal>
    </Section>
  );
}
