import Reveal from "./Reveal";
import ContactForm from "./ContactForm";
import { site } from "@/data/config";
import { GitHubIcon, LinkedInIcon, MailIcon, WhatsAppIcon, ArrowUpRight } from "./Icons";

const channels = [
  { label: "Email", value: site.email, href: site.socials.email, Icon: MailIcon },
  {
    label: "LinkedIn",
    value: "Harsh Sangani",
    href: site.socials.linkedin,
    Icon: LinkedInIcon,
  },
  { label: "GitHub", value: "sanganiharsh786", href: site.socials.github, Icon: GitHubIcon },
  // WhatsApp appears only once a number is set in config.
  ...(site.socials.whatsapp
    ? [
        {
          label: "WhatsApp",
          value: "Chat directly",
          href: `https://wa.me/${site.socials.whatsapp}`,
          Icon: WhatsAppIcon,
        },
      ]
    : []),
];

export default function Contact() {
  return (
    <section
      id="contact"
      className="relative scroll-mt-20 overflow-hidden border-t border-ink-700/60 py-16 sm:py-20 lg:py-28"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-grid [mask-image:radial-gradient(ellipse_at_bottom,black,transparent_70%)]"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -bottom-40 left-1/2 h-[420px] w-[420px] -translate-x-1/2 rounded-full bg-accent/10 blur-[130px]"
      />

      <div className="container-content relative">
        <div className="grid gap-12 lg:grid-cols-[0.95fr_1.05fr] lg:gap-16">
          {/* Pitch */}
          <div>
            <Reveal>
              <span className="eyebrow">Contact</span>
              <h2 className="h-section">
                Have an idea?{" "}
                <span className="block bg-gradient-to-br from-accent to-accent-soft bg-clip-text text-transparent">
                  Let&apos;s turn it into a product.
                </span>
              </h2>
              <p className="mt-5 max-w-md text-[15px] leading-relaxed text-neutral-400 sm:text-base">
                Have a website, SaaS idea or web application you want to build? Tell me what
                you&apos;re building and I&apos;ll come back with how I&apos;d approach it —
                architecture, scope and a realistic timeline.
              </p>
            </Reveal>

            <Reveal delay={100}>
              <ul className="mt-9 space-y-2">
                {channels.map(({ label, value, href, Icon }) => {
                  const external = href.startsWith("http");
                  return (
                    <li key={label}>
                      <a
                        href={href}
                        {...(external
                          ? { target: "_blank", rel: "noopener noreferrer" }
                          : {})}
                        className="group flex items-center justify-between gap-4 rounded-xl border border-ink-700/70 bg-ink-900/40 px-4 py-3.5 transition-colors hover:border-accent/40 hover:bg-ink-850"
                      >
                        <span className="flex min-w-0 items-center gap-3">
                          <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg border border-ink-700 bg-ink-850 text-neutral-400 transition-colors group-hover:text-accent">
                            <Icon className="h-[18px] w-[18px]" aria-hidden="true" />
                          </span>
                          <span className="flex min-w-0 flex-col">
                            <span className="text-[11px] uppercase tracking-wider text-neutral-500">
                              {label}
                            </span>
                            <span className="break-all text-sm text-neutral-200">{value}</span>
                          </span>
                        </span>
                        <ArrowUpRight
                          className="h-4 w-4 shrink-0 text-neutral-600 transition-all duration-200 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-accent"
                          aria-hidden="true"
                        />
                      </a>
                    </li>
                  );
                })}
              </ul>

              <p className="mt-6 flex items-center gap-2.5 text-[13px] text-neutral-500">
                <span className="relative flex h-2 w-2 shrink-0" aria-hidden="true">
                  <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-75" />
                  <span className="relative inline-flex h-2 w-2 rounded-full bg-emerald-400" />
                </span>
                {site.availability} · Based in {site.locationShort}, working remotely
              </p>
            </Reveal>
          </div>

          {/* Form */}
          <Reveal delay={140}>
            <h3 className="sr-only">Send a message</h3>
            <ContactForm />
          </Reveal>
        </div>
      </div>
    </section>
  );
}
