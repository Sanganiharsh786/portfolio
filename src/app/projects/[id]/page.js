import Link from "next/link";
import { notFound } from "next/navigation";
import { projects, getProjectById } from "@/data/projects";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import Reveal from "@/components/Reveal";
import { GitHubIcon, ExternalIcon, ArrowRight } from "@/components/Icons";

// Pre-generate a static page for every project.
export function generateStaticParams() {
  return projects.map((p) => ({ id: p.id }));
}

export function generateMetadata({ params }) {
  const project = getProjectById(params.id);
  if (!project) return { title: "Project not found" };
  return {
    title: `${project.title} — Case Study | Sangani Harsh`,
    description: project.description,
  };
}

function Prose({ title, children }) {
  if (!children) return null;
  return (
    <Reveal className="border-t border-ink-700/60 py-8 first:border-t-0">
      <h2 className="mb-3 text-sm font-mono uppercase tracking-[0.2em] text-accent">{title}</h2>
      <div className="text-[15px] leading-relaxed text-neutral-300 sm:text-base">{children}</div>
    </Reveal>
  );
}

function BulletList({ items }) {
  return (
    <ul className="space-y-2">
      {items.map((item) => (
        <li key={item} className="flex items-start gap-2.5 text-neutral-300">
          <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-accent" />
          <span>{item}</span>
        </li>
      ))}
    </ul>
  );
}

export default function CaseStudyPage({ params }) {
  const project = getProjectById(params.id);
  if (!project) notFound();

  const cs = project.caseStudy || {};
  const hasImages = project.images && project.images.length > 0;

  return (
    <>
      <Navbar />
      <main className="pt-24 sm:pt-28">
        <article className="container-content max-w-4xl pb-20">
          {/* Back */}
          <Reveal>
            <Link
              href="/#work"
              className="mb-8 inline-flex items-center gap-2 text-sm text-neutral-400 transition-colors hover:text-white"
            >
              <ArrowRight className="h-4 w-4 rotate-180" /> Back to projects
            </Link>
          </Reveal>

          {/* Header */}
          <Reveal>
            <div className="flex flex-wrap items-center gap-3">
              <span className="font-mono text-xs text-neutral-500">{project.category}</span>
              {project.isExample && (
                <span className="rounded-full border border-accent/30 px-2.5 py-1 font-mono text-[10px] uppercase tracking-wider text-accent">
                  Example Project
                </span>
              )}
            </div>
            <h1 className="mt-3 text-[1.75rem] font-semibold leading-tight tracking-tight text-white xs:text-3xl sm:text-4xl lg:text-5xl">
              {project.title}
            </h1>
            <p className="mt-4 max-w-2xl text-base leading-relaxed text-neutral-400 sm:text-lg">
              {project.description}
            </p>

            {/* Meta + links */}
            <div className="mt-6 flex flex-wrap items-center gap-3">
              <span className="tag">Role: {project.role}</span>
              {project.liveDemo ? (
                <a
                  href={project.liveDemo}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-outline text-sm"
                >
                  <ExternalIcon className="h-4 w-4" /> Live Project
                </a>
              ) : null}
              {project.github ? (
                <a
                  href={project.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-ghost text-sm"
                >
                  <GitHubIcon className="h-4 w-4" /> GitHub
                </a>
              ) : null}
            </div>
          </Reveal>

          {/* Hero image / placeholder */}
          <Reveal className="mt-10" delay={80}>
            <div className="aspect-[16/10] overflow-hidden sm:aspect-[16/9] rounded-2xl border border-ink-700/70 bg-ink-850">
              {hasImages ? (
                // eslint-disable-next-line @next/next/no-img-element
                <img
                  src={project.images[0]}
                  alt={`${project.title} main screenshot`}
                  className="h-full w-full object-cover"
                />
              ) : (
                <div className="flex h-full w-full flex-col items-center justify-center gap-2 bg-grid">
                  <span className="font-mono text-xs uppercase tracking-widest text-neutral-600">
                    Screenshot placeholder
                  </span>
                  <span className="text-[11px] text-neutral-700">
                    Add images in data/projects.js
                  </span>
                </div>
              )}
            </div>
          </Reveal>

          {/* Sections */}
          <div className="mt-12">
            <Prose title="Overview">{cs.overview && <p>{cs.overview}</p>}</Prose>
            <Prose title="My Role">{cs.myRole && <p>{cs.myRole}</p>}</Prose>

            <Prose title="Technology">
              {cs.technology && (
                <ul className="flex flex-wrap gap-2">
                  {cs.technology.map((t) => (
                    <li key={t} className="tag">
                      {t}
                    </li>
                  ))}
                </ul>
              )}
            </Prose>

            <Prose title="My Contribution">
              {project.contribution && <BulletList items={project.contribution} />}
            </Prose>
            <Prose title="Key Features">
              {cs.keyFeatures && <BulletList items={cs.keyFeatures} />}
            </Prose>
            <Prose title="The Challenge">
              {cs.challenge && <p>{cs.challenge}</p>}
              {cs.challenges && <BulletList items={cs.challenges} />}
            </Prose>
            <Prose title="The Solution">{cs.solution && <p>{cs.solution}</p>}</Prose>
            <Prose title="Responsive Design">
              {cs.responsiveDesign && <p>{cs.responsiveDesign}</p>}
            </Prose>
            <Prose title="API Integration">{cs.apiIntegration && <p>{cs.apiIntegration}</p>}</Prose>
            <Prose title="What I Learned">
              {cs.whatILearned && <p>{cs.whatILearned}</p>}
            </Prose>

            {/* Screenshots gallery */}
            <Prose title="Screenshots">
              <div className="grid gap-4 sm:grid-cols-2">
                {hasImages ? (
                  project.images.map((src, i) => (
                    <div
                      key={i}
                      className="aspect-[16/10] overflow-hidden rounded-xl border border-ink-700/70 bg-ink-850"
                    >
                      {/* eslint-disable-next-line @next/next/no-img-element */}
                      <img
                        src={src}
                        alt={`${project.title} screenshot ${i + 1}`}
                        className="h-full w-full object-cover"
                      />
                    </div>
                  ))
                ) : (
                  <>
                    {[0, 1].map((i) => (
                      <div
                        key={i}
                        className="flex aspect-[16/10] items-center justify-center rounded-xl border border-ink-700/70 bg-grid"
                      >
                        <span className="font-mono text-xs uppercase tracking-widest text-neutral-600">
                          Placeholder
                        </span>
                      </div>
                    ))}
                  </>
                )}
              </div>
            </Prose>
          </div>

          {/* Footer CTA */}
          <Reveal className="mt-12 border-t border-ink-700/60 pt-10">
            <div className="flex flex-col items-start justify-between gap-4 sm:flex-row sm:items-center">
              <p className="text-neutral-400">Want something similar built?</p>
              <Link href="/#contact" className="btn-primary">
                Get in touch <ArrowRight className="h-4 w-4" />
              </Link>
            </div>
          </Reveal>
        </article>
      </main>
      <Footer />
    </>
  );
}
