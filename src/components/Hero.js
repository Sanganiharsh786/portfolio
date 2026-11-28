import Link from "next/link";
import { hero, site, stages } from "@/data/config";
import SocialLinks from "./SocialLinks";
import RotatingWord from "./RotatingWord";
import HeroScene from "./HeroScene";
import TiltCard from "./TiltCard";
import { ArrowRight, DownloadIcon, MapPinIcon } from "./Icons";

// The stack a client is actually hiring for. Deliberately short — a long list
// reads as "I've tried things", a short one reads as "this is what I do".
const STACK = ["React", "Next.js", "TypeScript", "Tailwind CSS", "Node.js"];

export default function Hero() {
  return (
    <section
      id="home"
      className="relative scroll-mt-20 overflow-hidden pt-28 pb-14 sm:pt-32 sm:pb-20 lg:pt-36 lg:pb-24"
    >
      {/* Background: subtle grid + soft glows (the no-WebGL fallback), with the
          three.js signal field / orb layered on top once the page is idle. */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-grid [mask-image:radial-gradient(ellipse_at_top,black,transparent_72%)]"
      />
      <HeroScene className="[mask-image:linear-gradient(to_bottom,black_72%,transparent)]" />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-40 left-1/3 h-[460px] w-[460px] -translate-x-1/2 rounded-full bg-accent/10 blur-[130px]"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -bottom-32 right-[6%] hidden h-[340px] w-[340px] rounded-full bg-accent-alt/[0.07] blur-[120px] lg:block"
      />

      <div className="container-content relative">
        <div className="grid items-center gap-12 lg:grid-cols-[1.08fr_0.92fr] lg:gap-14">
          {/* ---------- Left: the pitch ---------- */}
          <div className="text-center lg:text-left">
            <p className="mb-6 inline-flex animate-fade-in items-center gap-2.5 rounded-full border border-ink-700 bg-ink-900/70 px-3.5 py-1.5 text-[12px] text-neutral-300 sm:px-4 sm:text-[13px]">
              <span className="relative flex h-2 w-2 shrink-0" aria-hidden="true">
                <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-75" />
                <span className="relative inline-flex h-2 w-2 rounded-full bg-emerald-400" />
              </span>
              <span className="text-left">{hero.badge}</span>
            </p>

            <h1 className="animate-fade-up text-[2rem] font-semibold leading-[1.12] tracking-tight text-white xs:text-[2.35rem] sm:text-5xl sm:leading-[1.08] lg:text-[3.4rem]">
              {/* Name + role inside the h1: the strongest on-page signal for
                  "Harsh Sangani" / "React & Next.js developer" searches. */}
              <span className="mb-4 block font-mono text-[11px] font-medium uppercase leading-relaxed tracking-[0.2em] text-accent sm:text-[13px] sm:tracking-[0.22em]">
                {site.name}
                <span aria-hidden="true" className="hidden text-neutral-500 sm:inline"> · </span>
                <span className="sr-only sm:hidden">, </span>
                <span className="block sm:inline">{hero.kicker}</span>
              </span>
              {hero.headline.lead}{" "}
              <span className="block">
                <RotatingWord words={hero.headline.rotating} />
              </span>{" "}
              {hero.headline.accent}
            </h1>

            <p className="mx-auto mt-6 max-w-xl animate-fade-up text-[15px] leading-relaxed text-neutral-400 sm:text-lg lg:mx-0 [animation-delay:100ms]">
              {hero.supporting}
            </p>

            {/* CTAs */}
            <div className="mt-9 flex animate-fade-up flex-col items-center justify-center gap-3 sm:flex-row lg:justify-start [animation-delay:180ms]">
              <Link href={hero.primaryCta.href} className="btn-primary btn-lg nudge w-full sm:w-auto">
                {hero.primaryCta.label} <ArrowRight className="h-4 w-4" />
              </Link>
              <Link href={hero.secondaryCta.href} className="btn-outline btn-lg nudge w-full sm:w-auto">
                {hero.secondaryCta.label} <ArrowRight className="h-4 w-4" />
              </Link>
              {/* Appears only once site.resumeUrl points at a PDF in /public. */}
              {site.resumeUrl && (
                <a
                  href={site.resumeUrl}
                  download
                  className="btn-ghost btn-lg w-full sm:w-auto"
                >
                  <DownloadIcon className="h-4 w-4" aria-hidden="true" /> Résumé
                </a>
              )}
            </div>

            {/* Credibility row — three facts, no invented numbers. */}
            <ul className="mt-9 flex animate-fade-up flex-wrap items-center justify-center gap-x-3 gap-y-2 text-[13px] text-neutral-400 lg:justify-start [animation-delay:220ms]">
              {hero.meta.map((item, i) => (
                <li key={item} className="flex items-center gap-3">
                  {i > 0 && (
                    <span aria-hidden="true" className="h-3.5 w-px bg-ink-600" />
                  )}
                  <span>{item}</span>
                </li>
              ))}
            </ul>

            <div className="mt-7 flex animate-fade-up flex-col items-center gap-4 sm:flex-row sm:justify-center lg:justify-start [animation-delay:260ms]">
              <SocialLinks />
              <span aria-hidden="true" className="hidden h-5 w-px bg-ink-700 sm:block" />
              <p className="inline-flex items-center gap-1.5 text-[13px] text-neutral-500">
                <MapPinIcon className="h-4 w-4" aria-hidden="true" /> {site.locationShort}
              </p>
            </div>
          </div>

          {/* ---------- Right: idea → ship pipeline ---------- */}
          <div className="relative animate-fade-up [animation-delay:140ms]">
            <div
              aria-hidden="true"
              className="pointer-events-none absolute -inset-6 rounded-[2rem] bg-accent/[0.07] blur-3xl"
            />

            <TiltCard>
            <div className="card glass-edge relative overflow-hidden !bg-ink-900/75 !backdrop-blur-xl">
              {/* Panel header */}
              <div className="flex items-center gap-2 border-b border-ink-700/60 bg-ink-850/60 px-4 py-3 sm:px-5">
                <span aria-hidden="true" className="h-2.5 w-2.5 rounded-full bg-ink-600" />
                <span aria-hidden="true" className="h-2.5 w-2.5 rounded-full bg-ink-600" />
                <span aria-hidden="true" className="h-2.5 w-2.5 rounded-full bg-ink-600" />
                <span className="ml-2 font-mono text-[11px] tracking-wide text-neutral-500">
                  how-i-work.ts
                </span>
              </div>

              {/* The motif: idea → design → build → ship */}
              <div className="relative px-5 py-6 sm:px-7 sm:py-8">
                {/* Spine connecting the four stages */}
                <span
                  aria-hidden="true"
                  className="absolute bottom-9 left-[calc(1.25rem+5px)] top-9 w-px bg-gradient-to-b from-accent/40 via-ink-600 to-transparent sm:left-[calc(1.75rem+5px)]"
                />
                <ol>
                {stages.map((stage, i) => (
                  <li
                    key={stage.key}
                    className="relative flex items-start gap-4 py-2.5 sm:gap-5"
                    style={{ "--stage-delay": `${i * 1500}ms` }}
                  >
                    <span
                      aria-hidden="true"
                      className="stage-dot mt-2 h-2.5 w-2.5 shrink-0 rounded-full bg-ink-600"
                    />
                    <div className="min-w-0 flex-1">
                      <span className="stage-chip inline-flex rounded-md border border-ink-700 px-2.5 py-1 font-mono text-[11px] font-semibold tracking-[0.18em] text-neutral-500">
                        {stage.label}
                      </span>
                      <p className="mt-1.5 text-sm text-neutral-400">{stage.caption}</p>
                    </div>
                    <span
                      aria-hidden="true"
                      className="mt-2 shrink-0 font-mono text-[11px] text-neutral-700"
                    >
                      0{i + 1}
                    </span>
                  </li>
                ))}
                </ol>
              </div>

              {/* Stack strip */}
              <div className="flex flex-wrap gap-1.5 border-t border-ink-700/60 bg-ink-850/40 px-5 py-4 sm:px-7">
                {STACK.map((tech) => (
                  <span
                    key={tech}
                    className="rounded-full border border-ink-700 bg-ink-900/60 px-2.5 py-1 font-mono text-[11px] text-neutral-400"
                  >
                    {tech}
                  </span>
                ))}
              </div>
            </div>
            </TiltCard>
          </div>
        </div>
      </div>
    </section>
  );
}
