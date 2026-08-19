import Section from "./Section";
import Reveal from "./Reveal";
import { whyWorkWithMe } from "@/data/config";

export default function WhyWorkWithMe() {
  return (
    <Section
      id="why"
      eyebrow="Why Work With Me"
      title="What you actually get"
      intro="Not a list of frameworks — the four things that decide whether a project ships well."
    >
      <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
        {whyWorkWithMe.map((item, i) => (
          <Reveal key={item.title} delay={i * 70}>
            <div className="card h-full p-6 transition-colors duration-300 hover:border-accent/40">
              <span
                aria-hidden="true"
                className="block h-px w-8 bg-accent"
              />
              <h3 className="mt-5 text-base font-semibold tracking-tight text-white">
                {item.title}
              </h3>
              <p className="mt-2.5 text-[15px] leading-relaxed text-neutral-400">{item.desc}</p>
            </div>
          </Reveal>
        ))}
      </div>
    </Section>
  );
}
