import Link from "next/link";
import Reveal from "./Reveal";
import TimeClock from "./TimeClock";
import TimeZoneCompare from "./TimeZoneCompare";
import { site } from "@/data/config";
import { ArrowRight, MailIcon } from "./Icons";

const LINES = [
  { text: "Good products", accent: false },
  { text: "take time.", accent: false },
  { text: "Let's make", accent: true },
  { text: "yours count.", accent: true },
];

/**
 * The closing statement before the contact form: a big line-by-line headline
 * next to a live clock on Harsh's local time, plus a "my time vs yours" strip
 * so a remote client immediately knows when he's around.
 */
export default function TimeCta() {
  return (
    <section id="time" aria-labelledby="time-title" className="scroll-mt-20 py-16 sm:py-20 lg:py-24">
      <div className="container-content">
        <div className="time-panel relative overflow-hidden rounded-[1.75rem] border border-ink-700/70 p-6 sm:rounded-[2.25rem] sm:p-10 lg:p-14">
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 bg-grid opacity-60 [mask-image:radial-gradient(ellipse_at_70%_50%,black,transparent_70%)]"
          />
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -left-32 -top-32 h-80 w-80 rounded-full bg-accent-alt/10 blur-[120px]"
          />

          <div className="relative grid items-center gap-12 lg:grid-cols-[1.05fr_0.95fr] lg:gap-10">
            {/* Pitch */}
            <div className="text-center lg:text-left">
              <Reveal>
                <span className="eyebrow">Right now in {site.timeZone.city}</span>
              </Reveal>

              <Reveal as="h2" className="reveal-lines" id="time-title">
                {LINES.map(({ text, accent }, i) => (
                  <span key={text} className="line" style={{ "--i": i }}>
                    <span
                      className={`text-[2.4rem] font-semibold leading-[1.04] tracking-[-0.03em] xs:text-5xl sm:text-6xl lg:text-[4.1rem] ${
                        accent
                          ? "bg-gradient-to-br from-accent to-accent-soft bg-clip-text text-transparent"
                          : "text-white"
                      }`}
                    >
                      {text}
                    </span>
                  </span>
                ))}
              </Reveal>

              <Reveal delay={200}>
                <p className="mx-auto mt-7 max-w-md text-[15px] leading-relaxed text-neutral-400 sm:text-base lg:mx-0">
                  Every project starts with a conversation. Tell me what you&apos;re building
                  and I&apos;ll come back with an approach, scope and a realistic timeline —
                  before you commit to anything.
                </p>

                <div className="mt-9 flex flex-col items-center justify-center gap-3 sm:flex-row lg:justify-start">
                  <Link href="/#contact" className="btn-primary btn-lg nudge w-full sm:w-auto">
                    Start a project <ArrowRight className="h-4 w-4" />
                  </Link>
                  <a href={site.socials.email} className="btn-outline btn-lg w-full sm:w-auto">
                    <MailIcon className="h-4 w-4" aria-hidden="true" /> Email me
                  </a>
                </div>
              </Reveal>
            </div>

            {/* Clock */}
            <Reveal delay={120} className="mx-auto flex w-full max-w-[26rem] flex-col items-center gap-6">
              <TimeClock className="w-full max-w-[22rem] sm:max-w-[24rem]" />
              <TimeZoneCompare />
            </Reveal>
          </div>
        </div>
      </div>
    </section>
  );
}
