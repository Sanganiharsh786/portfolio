import Section from "./Section";
import Reveal from "./Reveal";
import { skillGroups } from "@/data/config";

export default function Skills() {
  return (
    <Section
      id="skills"
      eyebrow="Skills"
      title="Technologies I work with"
      intro="The tools I use day to day to build and ship production-ready frontends."
    >
      <div className="grid gap-5 sm:grid-cols-2 sm:gap-6 lg:grid-cols-3">
        {skillGroups.map((group, i) => (
          <Reveal key={group.title} delay={i * 100}>
            <div className="card h-full p-6">
              <h3 className="mb-5 flex items-center gap-2 text-sm font-semibold text-white">
                <span className="font-mono text-xs text-accent">0{i + 1}</span>
                {group.title}
              </h3>
              <ul className="flex flex-wrap gap-2">
                {group.items.map((item) => (
                  <li key={item} className="tag">
                    {item}
                  </li>
                ))}
              </ul>
            </div>
          </Reveal>
        ))}
      </div>
    </Section>
  );
}
