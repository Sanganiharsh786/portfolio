import Reveal from "./Reveal";
import Globe3D from "./Globe3D";
import { freelanceCapabilities, site } from "@/data/config";
import { LinkedInIcon, MailIcon, CheckIcon, ArrowRight } from "./Icons";

export default function UpworkCTA() {
  return (
    <section id="freelance" className="scroll-mt-20 py-16 sm:py-20 lg:py-28">
      <div className="container-content">
        <Reveal>
          <div className="relative overflow-hidden rounded-2xl border border-ink-700/70 bg-ink-900 p-6 sm:rounded-3xl sm:p-10 lg:p-12">
            <div className="pointer-events-none absolute -right-20 -top-20 h-64 w-64 rounded-full bg-accent/10 blur-[100px]" />
            <div className="pointer-events-none absolute inset-0 bg-grid opacity-40 [mask-image:radial-gradient(ellipse_at_center,black,transparent_75%)]" />

            <div className="relative grid gap-10 sm:gap-12 lg:grid-cols-2 lg:items-center">
              {/* Left — pitch */}
              <div>
                <span className="eyebrow">Freelance · Worldwide</span>
                <h2 className="text-2xl font-semibold tracking-tight text-white xs:text-3xl sm:text-4xl">
                  Available to work with clients{" "}
                  <span className="bg-gradient-to-r from-accent to-accent-soft bg-clip-text text-transparent">
                    across the globe
                  </span>
                </h2>
                <p className="mt-4 max-w-lg text-base leading-relaxed text-neutral-400">
                  I build fast, SEO-friendly Next.js &amp; React applications — remote-friendly and
                  working across time zones. From new features to performance tuning and rescue
                  work, I help teams ship reliable, production-ready products.
                </p>

                <ul className="mt-8 grid grid-cols-1 gap-3 sm:grid-cols-2">
                  {freelanceCapabilities.map((cap) => (
                    <li key={cap} className="flex items-center gap-2.5 text-sm text-neutral-300">
                      <span className="flex h-5 w-5 items-center justify-center rounded-full bg-accent/15 text-accent">
                        <CheckIcon className="h-3 w-3" />
                      </span>
                      {cap}
                    </li>
                  ))}
                </ul>

                <div className="mt-9 flex flex-col gap-3 sm:flex-row sm:items-center">
                  <a href={site.socials.email} className="btn-primary">
                    <MailIcon className="h-4 w-4" /> Start a conversation{" "}
                    <ArrowRight className="h-4 w-4" />
                  </a>
                  <a
                    href={site.socials.linkedin}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="btn-outline"
                  >
                    <LinkedInIcon className="h-4 w-4" /> Connect on LinkedIn
                  </a>
                </div>
              </div>

              {/* Right — auto-rotating 3D globe */}
              <div className="flex flex-col items-center">
                <Globe3D />
                <p className="mt-4 flex flex-wrap items-center justify-center gap-2 text-center font-mono text-[11px] text-neutral-500 sm:text-xs">
                  <span className="relative flex h-2 w-2">
                    <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-green-400 opacity-75" />
                    <span className="relative inline-flex h-2 w-2 rounded-full bg-green-400" />
                  </span>
                  Open to remote projects · Any time zone
                </p>

                {/* Honest positioning cues — no fabricated metrics. */}
                <div className="mt-4 flex flex-wrap justify-center gap-2">
                  {["Remote-first", "Async-friendly", "Fast to reply"].map((badge) => (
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
