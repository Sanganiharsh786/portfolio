import Section from "./Section";
import Reveal from "./Reveal";
import Skills from "./Skills";
import { craft } from "@/data/config";

/**
 * Technical Craft — the engineering-quality argument, with the grouped tech
 * stack folded in underneath so the tools support the claims instead of
 * standing alone as a wall of logos.
 */
export default function Craft({ className = "" }) {
  return (
    <Section
      className={className}
      id="craft"
      eyebrow="Technical Craft"
      title="The parts that don't show up in a screenshot"
      intro="How the work is built matters as much as what it looks like."
    >
      <div className="grid gap-6 sm:grid-cols-2">
        {craft.map((item, i) => (
          <Reveal key={item.title} delay={(i % 2) * 80}>
            <div className="card card-lift h-full p-6 sm:p-7">
              <div className="flex items-baseline gap-3">
                <span className="font-mono text-[11px] text-neutral-600">
                  0{i + 1}
                </span>
                <h3 className="text-base font-semibold tracking-tight text-white">
                  {item.title}
                </h3>
              </div>
              <p className="mt-3 text-[15px] leading-relaxed text-neutral-400">{item.desc}</p>
            </div>
          </Reveal>
        ))}
      </div>

      <div className="mt-10 sm:mt-12">
        <Reveal className="mb-5">
          <h3 className="font-mono text-[11px] uppercase tracking-[0.22em] text-neutral-500">
            Tools I work with
          </h3>
        </Reveal>
        <Skills />
      </div>
    </Section>
  );
}
