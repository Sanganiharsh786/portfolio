import Link from "next/link";
import Reveal from "./Reveal";
import Globe3D from "./Globe3D";
import { globalReach, site } from "@/data/config";
import { ArrowRight, CheckIcon, LinkedInIcon } from "./Icons";

export default function GlobalReach() {
  return (
    <section id="remote" className="scroll-mt-20 py-16 sm:py-20 lg:py-24">
      <div className="container-content">
        <Reveal>
          <div className="relative overflow-hidden rounded-2xl border border-ink-700/70 bg-ink-900/60 p-6 sm:rounded-3xl sm:p-10 lg:p-12">
            <div
              aria-hidden="true"
              className="pointer-events-none absolute -right-24 -top-24 h-64 w-64 rounded-full bg-accent/10 blur-[110px]"
            />
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-0 bg-grid opacity-40 [mask-image:radial-gradient(ellipse_at_center,black,transparent_75%)]"
            />

            <div className="relative grid items-center gap-10 lg:grid-cols-[1.05fr_0.95fr] lg:gap-14">
              {/* Pitch */}
              <div>
                <span className="eyebrow">{globalReach.eyebrow}</span>
                <h2 className="h-section">{globalReach.title}</h2>
                <p className="mt-4 max-w-lg text-[15px] leading-relaxed text-neutral-400 sm:text-base">
                  {globalReach.body}
                </p>

                <ul className="mt-8 grid gap-3 sm:grid-cols-2">
                  {globalReach.points.map((point) => (
                    <li
                      key={point}
                      className="flex items-start gap-2.5 text-sm leading-relaxed text-neutral-300"
                    >
                      <span className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-accent/15 text-accent">
                        <CheckIcon className="h-3 w-3" aria-hidden="true" />
                      </span>
                      {point}
                    </li>
                  ))}
                </ul>

                <div className="mt-9 flex flex-col gap-3 sm:flex-row sm:items-center">
                  <Link href="/#contact" className="btn-primary nudge">
                    Start a Conversation <ArrowRight className="h-4 w-4" aria-hidden="true" />
                  </Link>
                  <a
                    href={site.socials.linkedin}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="btn-outline"
                  >
                    <LinkedInIcon className="h-4 w-4" aria-hidden="true" /> Connect on LinkedIn
                  </a>
                </div>
              </div>

              {/* Globe */}
              <div className="flex flex-col items-center">
                <Globe3D />

                <p className="mt-5 flex flex-wrap items-center justify-center gap-2 text-center font-mono text-[11px] text-neutral-500 sm:text-xs">
                  <span className="relative flex h-2 w-2 shrink-0" aria-hidden="true">
                    <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-75" />
                    <span className="relative inline-flex h-2 w-2 rounded-full bg-emerald-400" />
                  </span>
                  Open to remote work · Any time zone
                </p>

                <div className="mt-4 flex flex-wrap justify-center gap-2">
                  {globalReach.badges.map((badge) => (
                    <span
                      key={badge}
                      className="rounded-full border border-accent/30 bg-accent/10 px-3 py-1 font-mono text-[11px] text-accent"
                    >
                      {badge}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
