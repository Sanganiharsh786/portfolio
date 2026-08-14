import Link from "next/link";
import { site } from "@/data/config";
import SocialLinks from "./SocialLinks";
import { ArrowRight, UpworkIcon, MapPinIcon, CheckIcon } from "./Icons";

// Front-of-house credibility: the stack a client is hiring for, at a glance.
const TECH = ["Next.js", "React", "TypeScript", "Tailwind CSS", "SEO", "AI-Assisted"];

// What a client actually buys — shown as chips on the code window.
const CAPS = ["SSR · SSG · ISR", "Core Web Vitals", "Figma → Code"];

export default function Hero() {
  return (
    <section className="relative overflow-hidden pt-32 pb-20 sm:pt-40 sm:pb-28">
      {/* Background: subtle grid + radial glow */}
      <div className="pointer-events-none absolute inset-0 bg-grid [mask-image:radial-gradient(ellipse_at_top,black,transparent_70%)]" />
      <div className="pointer-events-none absolute -top-40 left-1/4 h-[500px] w-[500px] -translate-x-1/2 rounded-full bg-accent/10 blur-[120px]" />

      <div className="container-content relative">
        <div className="grid items-center gap-12 lg:grid-cols-[1.05fr_0.95fr] lg:gap-16">
          {/* ---------- Left: pitch ---------- */}
          <div className="text-center lg:text-left">
            <div className="mb-6 inline-flex animate-fade-in items-center gap-2 rounded-full border border-ink-700 bg-ink-900/70 px-4 py-1.5 text-xs text-neutral-400">
              <span className="relative flex h-2 w-2">
                <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-green-400 opacity-75" />
                <span className="relative inline-flex h-2 w-2 rounded-full bg-green-400" />
              </span>
              Available for freelance projects
            </div>

            <h1 className="animate-fade-up text-4xl font-semibold leading-[1.08] tracking-tight text-white sm:text-5xl lg:text-6xl">
              I build fast,
              <span className="block bg-gradient-to-r from-accent to-accent-soft bg-clip-text text-transparent">
                SEO-friendly web apps
              </span>
              with Next.js &amp; React.
            </h1>

            <p className="mx-auto mt-6 max-w-xl animate-fade-up text-base leading-relaxed text-neutral-400 sm:text-lg lg:mx-0 [animation-delay:100ms]">
              I&apos;m <span className="text-neutral-200">Sangani Harsh</span> — a Frontend
              Web Developer helping teams ship reliable, production-ready products that load
              fast and scale well.
            </p>

            {/* Tech stack — instant credibility for scanning clients */}
            <div className="mt-8 flex animate-fade-up flex-wrap items-center justify-center gap-2 lg:justify-start [animation-delay:120ms]">
              {TECH.map((tech) => (
                <span
                  key={tech}
                  className="rounded-full border border-ink-700 bg-ink-900/60 px-3 py-1 font-mono text-xs text-neutral-300"
                >
                  {tech}
                </span>
              ))}
            </div>

            {/* CTAs */}
            <div className="mt-10 flex animate-fade-up flex-col items-center justify-center gap-3 sm:flex-row lg:justify-start [animation-delay:200ms]">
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

            {/* Meta + socials */}
            <div className="mt-8 flex animate-fade-up flex-col items-center gap-5 sm:flex-row sm:justify-center lg:justify-start [animation-delay:230ms]">
              <div className="flex flex-wrap items-center justify-center gap-x-5 gap-y-2 text-sm text-neutral-400">
                <span className="inline-flex items-center gap-1.5 font-mono text-accent">
                  <CheckIcon className="h-3.5 w-3.5" /> {site.experience}
                </span>
                <span className="hidden h-4 w-px bg-ink-700 sm:block" />
                <span className="inline-flex items-center gap-1.5">
                  <MapPinIcon className="h-4 w-4" /> {site.locationShort}
                </span>
              </div>
              <span className="hidden h-5 w-px bg-ink-700 sm:block" />
              <SocialLinks />
            </div>
          </div>

          {/* ---------- Right: code editor window ---------- */}
          <div className="relative animate-fade-up [animation-delay:150ms]">
            {/* Glow behind the window */}
            <div className="pointer-events-none absolute -inset-6 rounded-[2rem] bg-accent/10 blur-3xl" />

            <div className="relative overflow-hidden rounded-2xl border border-ink-700/70 bg-[#0d1117] shadow-2xl shadow-black/40">
              {/* Title bar */}
              <div className="flex items-center gap-2 border-b border-white/5 bg-white/[0.02] px-4 py-3">
                <span className="h-3 w-3 rounded-full bg-[#ff5f57]" />
                <span className="h-3 w-3 rounded-full bg-[#febc2e]" />
                <span className="h-3 w-3 rounded-full bg-[#28c840]" />
                <span className="ml-3 font-mono text-xs text-neutral-500">app/page.tsx</span>
              </div>

              {/* Code body */}
              <pre className="overflow-x-auto p-5 font-mono text-[13px] leading-relaxed">
                <code className="grid">
                  <Line n="1">
                    <T c="#6b7280">// Fast by default — SSR + smart caching</T>
                  </Line>
                  <Line n="2">
                    <T c="#f472b6">export const</T>
                    <T c="#e6edf3"> metadata </T>
                    <T c="#f472b6">= </T>
                    <T c="#e6edf3">{"{"}</T>
                  </Line>
                  <Line n="3">
                    <T c="#7dd3fc">{"  title"}</T>
                    <T c="#e6edf3">: </T>
                    <T c="#34d399">&quot;Fast. SEO-ready. Shipped.&quot;</T>
                    <T c="#e6edf3">,</T>
                  </Line>
                  <Line n="4">
                    <T c="#e6edf3">{"};"}</T>
                  </Line>
                  <Line n="5">{" "}</Line>
                  <Line n="6">
                    <T c="#f472b6">export default async function</T>
                    <T c="#d2a8ff"> Page</T>
                    <T c="#e6edf3">() {"{"}</T>
                  </Line>
                  <Line n="7">
                    <T c="#f472b6">{"  const"}</T>
                    <T c="#e6edf3"> data </T>
                    <T c="#f472b6">= </T>
                    <T c="#f472b6">await</T>
                    <T c="#d2a8ff"> getProjects</T>
                    <T c="#e6edf3">();</T>
                  </Line>
                  <Line n="8">
                    <T c="#f472b6">{"  return "}</T>
                    <T c="#e6edf3">&lt;</T>
                    <T c="#7ee787">Portfolio</T>
                    <T c="#79c0ff"> data</T>
                    <T c="#e6edf3">={"{"}data{"}"} /&gt;;</T>
                  </Line>
                  <Line n="9">
                    <T c="#e6edf3">{"}"}</T>
                  </Line>
                </code>
              </pre>

              {/* Capability chips */}
              <div className="flex flex-wrap gap-2 border-t border-white/5 bg-white/[0.02] px-5 py-4">
                {CAPS.map((cap) => (
                  <span
                    key={cap}
                    className="inline-flex items-center gap-1.5 rounded-full px-2.5 py-1 font-mono text-[11px]"
                    style={{
                      color: "#fdda1e",
                      backgroundColor: "rgba(253,218,30,0.1)",
                      border: "1px solid rgba(253,218,30,0.25)",
                    }}
                  >
                    <span className="h-1.5 w-1.5 rounded-full" style={{ backgroundColor: "#fdda1e" }} />
                    {cap}
                  </span>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

// One line of the fake editor, with a muted line number.
function Line({ n, children }) {
  return (
    <span className="grid grid-cols-[1.5rem_1fr] gap-4">
      <span className="select-none text-right text-neutral-600">{n}</span>
      <span className="whitespace-pre">{children}</span>
    </span>
  );
}

// A coloured syntax token.
function T({ c, children }) {
  return <span style={{ color: c }}>{children}</span>;
}
