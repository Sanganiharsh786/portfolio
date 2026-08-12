import Reveal from "./Reveal";
import { site } from "@/data/config";
import { GitHubIcon, LinkedInIcon, UpworkIcon, MailIcon, ArrowUpRight } from "./Icons";

const channels = [
  { label: "Email", value: site.email, href: site.socials.email, Icon: MailIcon },
  { label: "GitHub", value: "sanganiharsh786", href: site.socials.github, Icon: GitHubIcon },
  { label: "LinkedIn", value: site.socials.linkedin === "#" ? "[ADD LINK]" : "LinkedIn", href: site.socials.linkedin, Icon: LinkedInIcon },
  { label: "Upwork", value: site.socials.upwork === "#" ? "[ADD LINK]" : "Upwork", href: site.socials.upwork, Icon: UpworkIcon },
];

export default function Contact() {
  return (
    <section id="contact" className="scroll-mt-24 py-20 sm:py-28">
      <div className="container-content">
        <div className="grid gap-12 lg:grid-cols-2 lg:items-center">
          <Reveal>
            <span className="eyebrow">Contact</span>
            <h2 className="text-3xl font-semibold tracking-tight text-white sm:text-4xl">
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
                href={site.socials.upwork}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-outline"
              >
                <UpworkIcon className="h-4 w-4" /> Hire Me on Upwork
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
                      className={`flex items-center justify-between gap-4 px-6 py-5 transition-colors ${
                        dead ? "cursor-default" : "hover:bg-ink-850"
                      }`}
                    >
                      <span className="flex items-center gap-3">
                        <span className="flex h-9 w-9 items-center justify-center rounded-lg border border-ink-700 bg-ink-850 text-neutral-400">
                          <Icon className="h-[18px] w-[18px]" />
                        </span>
                        <span className="flex flex-col">
                          <span className="text-xs text-neutral-500">{label}</span>
                          <span className="text-sm text-neutral-200">{value}</span>
                        </span>
                      </span>
                      {!dead && <ArrowUpRight className="h-4 w-4 text-neutral-500" />}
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
