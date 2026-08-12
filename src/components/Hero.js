import Link from "next/link";
import { site } from "@/data/config";
import SocialLinks from "./SocialLinks";
import { ArrowRight, UpworkIcon, MapPinIcon } from "./Icons";

export default function Hero() {
  return (
    <section className="relative overflow-hidden pt-32 pb-20 sm:pt-40 sm:pb-28">
      {/* Background: subtle grid + radial glow */}
      <div className="pointer-events-none absolute inset-0 bg-grid [mask-image:radial-gradient(ellipse_at_top,black,transparent_70%)]" />
      <div className="pointer-events-none absolute -top-40 left-1/2 h-[500px] w-[500px] -translate-x-1/2 rounded-full bg-accent/10 blur-[120px]" />

      <div className="container-content relative">
        <div className="mx-auto max-w-3xl text-center">
          <div className="mb-6 inline-flex animate-fade-in items-center gap-2 rounded-full border border-ink-700 bg-ink-900/70 px-4 py-1.5 text-xs text-neutral-400">
            <span className="relative flex h-2 w-2">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-green-400 opacity-75" />
              <span className="relative inline-flex h-2 w-2 rounded-full bg-green-400" />
            </span>
            Available for freelance projects
          </div>

          <h1 className="animate-fade-up text-4xl font-semibold leading-[1.1] tracking-tight text-white sm:text-6xl">
            Hi, I&apos;m Sangani Harsh.
            <span className="mt-2 block bg-gradient-to-r from-accent to-accent-soft bg-clip-text text-transparent">
              Frontend Web Developer.
            </span>
          </h1>

          <p className="mx-auto mt-6 max-w-2xl animate-fade-up text-base leading-relaxed text-neutral-400 sm:text-lg [animation-delay:100ms]">
            {site.tagline}
          </p>

          {/* Meta info */}
          <div className="mt-8 flex animate-fade-up flex-wrap items-center justify-center gap-x-6 gap-y-2 text-sm text-neutral-400 [animation-delay:150ms]">
            <span className="font-mono text-accent">{site.experience}</span>
            <span className="hidden h-4 w-px bg-ink-700 sm:block" />
            <span className="inline-flex items-center gap-1.5">
              <MapPinIcon className="h-4 w-4" /> {site.locationShort}
            </span>
            <span className="hidden h-4 w-px bg-ink-700 sm:block" />
            <span>{site.title}</span>
          </div>

          {/* CTAs */}
          <div className="mt-10 flex animate-fade-up flex-col items-center justify-center gap-3 sm:flex-row [animation-delay:200ms]">
            <Link href="/#work" className="btn-primary w-full sm:w-auto">
              View My Work <ArrowRight className="h-4 w-4" />
            </Link>
            <a
              href={site.socials.upwork}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-outline w-full sm:w-auto"
            >
              <UpworkIcon className="h-4 w-4" /> Hire Me on Upwork
            </a>
          </div>

          <div className="mt-10 flex animate-fade-up justify-center [animation-delay:250ms]">
            <SocialLinks />
          </div>
        </div>
      </div>
    </section>
  );
}
