import Reveal from "./Reveal";
import { site } from "@/data/config";
import { GitHubIcon, LinkedInIcon, MailIcon, ArrowUpRight } from "./Icons";

const channels = [
  { label: "Email", value: site.email, href: site.socials.email, Icon: MailIcon },
  { label: "LinkedIn", value: "harsh-sangani", href: site.socials.linkedin, Icon: LinkedInIcon },
  { label: "GitHub", value: "sanganiharsh786", href: site.socials.github, Icon: GitHubIcon },
];

export default function Contact() {
  return (
    <section id="contact" className="scroll-mt-20 py-16 sm:py-20 lg:py-28">
      <div className="container-content">
        <div className="grid gap-10 sm:gap-12 lg:grid-cols-2 lg:items-center">
          <Reveal>
            <span className="eyebrow">Contact</span>
            <h2 className="text-2xl font-semibold tracking-tight text-white xs:text-3xl sm:text-4xl">
              Have a project in mind?
            </h2>
            <p className="mt-4 max-w-md text-base leading-relaxed text-neutral-400">
              Let&apos;s discuss how I can help build, improve, or scale your web application.
            </p>
            <div className="mt-8 flex flex-col gap-3 sm:flex-row">
              <a href={site.socials.email} className="btn-primary">
                <MailIcon className="h-4 w-4" /> Contact Me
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
          </Reveal>

          <Reveal delay={120}>
            <ul className="card divide-y divide-ink-700/60">
              {channels.map(({ label, value, href, Icon }) => {
                const external = href.startsWith("http");
                const dead = href === "#";
                return (
                  <li key={label}>
                    <a
                      href={dead ? undefined : href}
                      {...(external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
                      className={`flex items-center justify-between gap-3 px-5 py-4 transition-colors sm:gap-4 sm:px-6 sm:py-5 ${
                        dead ? "cursor-default" : "hover:bg-ink-850"
                      }`}
                    >
                      <span className="flex min-w-0 items-center gap-3">
                        <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg border border-ink-700 bg-ink-850 text-neutral-400">
                          <Icon className="h-[18px] w-[18px]" />
                        </span>
                        <span className="flex min-w-0 flex-col">
                          <span className="text-xs text-neutral-500">{label}</span>
                          <span className="break-all text-sm text-neutral-200">{value}</span>
                        </span>
                      </span>
                      {!dead && <ArrowUpRight className="h-4 w-4 shrink-0 text-neutral-500" />}
                    </a>
                  </li>
                );
              })}
            </ul>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
