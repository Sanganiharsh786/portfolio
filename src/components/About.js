import Section from "./Section";
import Reveal from "./Reveal";
import { site } from "@/data/config";

export default function About() {
  return (
    <Section id="about" eyebrow="About" title="A bit about me">
      <div className="grid gap-10 lg:grid-cols-3">
        <Reveal className="lg:col-span-2">
          <div className="space-y-5 text-base leading-relaxed text-neutral-300 sm:text-lg">
            {site.bio.map((para, i) => (
              <p key={i}>{para}</p>
            ))}
          </div>
        </Reveal>

        <Reveal delay={120}>
          <dl className="card divide-y divide-ink-700/60 p-6">
            <div className="flex items-center justify-between gap-4 py-3 first:pt-0">
              <dt className="shrink-0 text-sm text-neutral-500">Role</dt>
              <dd className="min-w-0 break-words text-right text-sm font-medium text-white">{site.title}</dd>
            </div>
            <div className="flex items-center justify-between gap-4 py-3">
              <dt className="shrink-0 text-sm text-neutral-500">Experience</dt>
              <dd className="text-sm font-medium text-white">2.5+ Years</dd>
            </div>
            <div className="flex items-center justify-between gap-4 py-3">
              <dt className="shrink-0 text-sm text-neutral-500">Company</dt>
              <dd className="min-w-0 break-words text-right text-sm font-medium text-white">{site.company}</dd>
            </div>
            <div className="flex items-center justify-between gap-4 py-3 last:pb-0">
              <dt className="shrink-0 text-sm text-neutral-500">Location</dt>
              <dd className="min-w-0 break-words text-right text-sm font-medium text-white">{site.locationShort}</dd>
            </div>
          </dl>
        </Reveal>
      </div>
    </Section>
  );
}
