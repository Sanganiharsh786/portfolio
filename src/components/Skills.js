import Reveal from "./Reveal";
import { skillGroups } from "@/data/config";

/**
 * Deliberately compact and unlabelled by a heading of its own — it sits inside
 * the Technical Craft section as supporting detail, not as a headline claim.
 */
export default function Skills() {
  return (
    <div className="grid gap-px overflow-hidden rounded-2xl border border-ink-700/70 bg-ink-700/50 sm:grid-cols-2 lg:grid-cols-4">
      {skillGroups.map((group, i) => (
        <Reveal key={group.title} delay={i * 60}>
          <div className="h-full bg-ink-900 p-6">
            <h3 className="mb-4 font-mono text-[11px] uppercase tracking-[0.18em] text-accent">
              {group.title}
            </h3>
            <ul className="flex flex-wrap gap-1.5">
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
  );
}
