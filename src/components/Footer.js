import Link from "next/link";
import { navItems, site } from "@/data/config";
import SocialLinks from "./SocialLinks";
import LiveTime from "./LiveTime";

const connect = [
  { label: "LinkedIn", href: site.socials.linkedin },
  { label: "GitHub", href: site.socials.github },
  { label: "Email", href: site.socials.email },
];

const utcLabel = (minutes) => {
  const abs = Math.abs(minutes);
  const mm = abs % 60;
  return `UTC${minutes < 0 ? "−" : "+"}${Math.floor(abs / 60)}${mm ? `:${String(mm).padStart(2, "0")}` : ""}`;
};

const linkClass =
  "text-sm text-neutral-400 transition-colors duration-200 hover:text-accent";

/** One footer column, hung from a dot on the shared timeline rail. */
function Column({ title, last = false, children }) {
  return (
    <div className="relative sm:pt-10">
      <span
        aria-hidden="true"
        className={`absolute left-0 top-0 hidden h-2.5 w-2.5 -translate-y-1/2 rounded-full sm:block ${
          last ? "bg-accent shadow-[0_0_0_5px_rgb(var(--accent)/0.15)]" : "border border-ink-600 bg-ink-950"
        }`}
      />
      <p className="mb-4 font-mono text-[11px] uppercase tracking-[0.18em] text-neutral-500">
        {title}
      </p>
      {children}
    </div>
  );
}

export default function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="relative overflow-hidden border-t border-ink-700/60 pt-14 sm:pt-20">
      <div className="container-content">
        <div className="flex flex-col gap-8 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <Link
              href="/#home"
              className="inline-flex items-center gap-2.5 text-base font-semibold tracking-tight text-white"
            >
              <span className="flex h-9 w-9 items-center justify-center rounded-lg border border-accent/30 bg-accent/10 font-mono text-[13px] text-accent">
                HS
              </span>
              {site.name}
            </Link>
            <p className="mt-4 max-w-sm text-[15px] leading-relaxed text-neutral-400">
              Software Engineer building fast, production-ready web applications with React,
              Next.js and TypeScript.
            </p>
          </div>
          <SocialLinks />
        </div>

        {/* Timeline rail + columns */}
        <div className="relative mt-12 sm:mt-14">
          <span
            aria-hidden="true"
            className="absolute inset-x-0 top-0 hidden h-px bg-gradient-to-r from-ink-700 via-ink-700 to-accent/60 sm:block"
          />
          <div className="grid grid-cols-2 gap-x-6 gap-y-10 sm:grid-cols-4">
            <Column title="Explore">
              <ul className="space-y-2.5">
                {navItems.map((item) => (
                  <li key={item.href}>
                    <Link href={item.href} className={linkClass}>
                      {item.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </Column>

            <Column title="Connect">
              <ul className="space-y-2.5">
                {connect.map(({ label, href }) => {
                  const external = href.startsWith("http");
                  return (
                    <li key={label}>
                      <a
                        href={href}
                        className={linkClass}
                        {...(external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
                      >
                        {label}
                      </a>
                    </li>
                  );
                })}
              </ul>
            </Column>

            <Column title="Based in">
              <p className="text-sm leading-relaxed text-neutral-400">
                {site.location}
                <br />
                Working remotely, worldwide
              </p>
            </Column>

            <Column title="My local time" last>
              <LiveTime className="block font-mono text-3xl font-semibold tracking-tight text-white sm:text-[2rem]" />
              <p className="mt-1.5 font-mono text-xs text-neutral-500">
                {site.timeZone.label} · {utcLabel(site.timeZone.offsetMinutes)}
              </p>
            </Column>
          </div>
        </div>

        <div className="mt-14 flex flex-col items-center justify-between gap-3 border-t border-ink-700/60 py-6 text-xs text-neutral-600 sm:flex-row">
          <p>
            © {year} {site.name}. All rights reserved.
          </p>
          <p>Designed &amp; built with Next.js</p>
        </div>
      </div>

      {/* Oversized wordmark — decoration only. */}
      <div
        aria-hidden="true"
        data-monogram={site.name}
        className="monogram footer-wordmark pointer-events-none -mb-[0.22em] select-none whitespace-nowrap text-center font-semibold leading-none tracking-[-0.05em]"
      />
    </footer>
  );
}
