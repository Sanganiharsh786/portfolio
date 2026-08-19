import Reveal from "./Reveal";
import { credibility } from "@/data/config";

/**
 * Compact proof strip directly under the hero. Four verifiable facts —
 * no invented client counts, ratings or revenue figures.
 */
export default function Credibility() {
  return (
    <section aria-label="At a glance" className="border-y border-ink-700/60 bg-ink-900/30">
      <div className="container-content">
        <dl className="grid grid-cols-2 divide-ink-700/60 sm:grid-cols-4 sm:divide-x">
          {credibility.map((item, i) => (
            <Reveal
              key={item.label}
              delay={i * 70}
              className={`py-6 pr-4 sm:px-6 sm:py-8 ${
                i < 2 ? "border-b border-ink-700/60 sm:border-b-0" : ""
              } ${i % 2 === 1 ? "border-l border-ink-700/60 pl-4 sm:pl-6" : ""}`}
            >
              <dt className="sr-only">{item.label}</dt>
              <dd>
                <span className="block text-lg font-semibold tracking-tight text-white sm:text-xl">
                  {item.value}
                </span>
                <span className="mt-1 block text-[13px] leading-snug text-neutral-500">
                  {item.label}
                </span>
              </dd>
            </Reveal>
          ))}
        </dl>
      </div>
    </section>
  );
}
