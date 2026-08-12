import Reveal from "./Reveal";
import { freelanceCapabilities, site } from "@/data/config";
import { UpworkIcon, CheckIcon, ArrowRight } from "./Icons";

export default function UpworkCTA() {
  return (
    <section id="freelance" className="scroll-mt-24 py-20 sm:py-28">
      <div className="container-content">
        <Reveal>
          <div className="relative overflow-hidden rounded-3xl border border-ink-700/70 bg-ink-900 p-8 sm:p-12">
            <div className="pointer-events-none absolute -right-20 -top-20 h-64 w-64 rounded-full bg-accent/10 blur-[100px]" />

            <div className="relative grid gap-10 lg:grid-cols-2 lg:items-center">
              <div>
                <span className="eyebrow">Freelance</span>
                <h2 className="text-3xl font-semibold tracking-tight text-white sm:text-4xl">
                  Available for freelance projects
                </h2>
                <p className="mt-4 max-w-lg text-base leading-relaxed text-neutral-400">
                  I&apos;m available for freelance frontend development projects, UI implementation,
                  API integration, bug fixing, and ongoing web application development.
                </p>
                <a
                  href={site.socials.upwork}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-primary mt-8"
                >
                  <UpworkIcon className="h-4 w-4" /> Hire Me on Upwork <ArrowRight className="h-4 w-4" />
                </a>
              </div>

              <ul className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                {freelanceCapabilities.map((cap) => (
                  <li key={cap} className="flex items-center gap-2.5 text-sm text-neutral-300">
                    <span className="flex h-5 w-5 items-center justify-center rounded-full bg-accent/15 text-accent">
                      <CheckIcon className="h-3 w-3" />
                    </span>
                    {cap}
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
