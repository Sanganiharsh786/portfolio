import Section from "./Section";
import Reveal from "./Reveal";
import { experience } from "@/data/config";
import { CheckIcon } from "./Icons";

export default function Experience() {
  return (
    <Section
      id="experience"
      eyebrow="Experience"
      title="Where I've built"
      intro="Professional experience, described by what I shipped rather than by job-description boilerplate."
    >
      <ol className="space-y-6">
        {experience.map((role, i) => (
          <Reveal key={`${role.company}-${role.position}`} delay={i * 90} as="li">
            <div className="card p-6 sm:p-8">
              <div className="flex flex-col gap-4 border-b border-ink-700/60 pb-6 sm:flex-row sm:items-start sm:justify-between">
                <div>
                  <h3 className="text-lg font-semibold tracking-tight text-white sm:text-xl">
                    {role.position}
                  </h3>
                  <p className="mt-1 text-sm text-neutral-400">
                    {role.company} · {role.location}
                  </p>
                </div>
                <div className="flex shrink-0 items-center gap-2">
                  {role.current && (
                    <span className="inline-flex items-center gap-1.5 rounded-full border border-emerald-500/30 bg-emerald-500/10 px-2.5 py-1 font-mono text-[11px] text-emerald-400">
                      <span aria-hidden="true" className="h-1.5 w-1.5 rounded-full bg-emerald-400" />
                      Current
                    </span>
                  )}
                  <span className="tag">{role.duration}</span>
                </div>
              </div>

              <p className="mt-6 text-[15px] leading-relaxed text-neutral-300">
                {role.description}
              </p>

              <ul className="mt-6 grid gap-3 lg:grid-cols-2">
                {role.bullets.map((bullet) => (
                  <li
                    key={bullet}
                    className="flex items-start gap-2.5 text-[15px] leading-relaxed text-neutral-400"
                  >
                    <CheckIcon
                      className="mt-1 h-4 w-4 shrink-0 text-accent"
                      aria-hidden="true"
                    />
                    <span>{bullet}</span>
                  </li>
                ))}
              </ul>

              <ul className="mt-7 flex flex-wrap gap-1.5 border-t border-ink-700/60 pt-6">
                {role.stack.map((tech) => (
                  <li key={tech} className="tag">
                    {tech}
                  </li>
                ))}
              </ul>
            </div>
          </Reveal>
        ))}
      </ol>
    </Section>
  );
}
