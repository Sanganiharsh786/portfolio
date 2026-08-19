import Link from "next/link";
import { notFound } from "next/navigation";
import { publishedProjects, getProjectById } from "@/data/projects";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import Reveal from "@/components/Reveal";
import ProjectPreview from "@/components/ProjectPreview";
import BackToTop from "@/components/BackToTop";
import { GitHubIcon, ExternalIcon, ArrowRight } from "@/components/Icons";

// Pre-generate a static page for every published project.
export function generateStaticParams() {
  return publishedProjects.map((p) => ({ id: p.id }));
}

export function generateMetadata({ params }) {
  const project = getProjectById(params.id);
  if (!project) return { title: "Project not found" };
  return {
    title: `${project.title} — ${project.tagline}`,
    description: project.summary,
    alternates: { canonical: `/projects/${project.id}` },
    openGraph: {
      title: `${project.title} — Case Study`,
      description: project.summary,
      type: "article",
    },
  };
}

function Block({ title, children }) {
  if (!children) return null;
  return (
    <Reveal className="border-t border-ink-700/60 py-8 first:border-t-0 first:pt-0 sm:py-10">
      <h2 className="mb-4 font-mono text-[11px] uppercase tracking-[0.22em] text-accent">
        {title}
      </h2>
      <div className="text-[15px] leading-relaxed text-neutral-400 sm:text-base">{children}</div>
    </Reveal>
  );
}

function BulletList({ items }) {
  if (!items?.length) return null;
  return (
    <ul className="space-y-2.5">
      {items.map((item) => (
        <li key={item} className="flex items-start gap-3">
          <span aria-hidden="true" className="mt-2.5 h-1 w-1 shrink-0 rounded-full bg-accent" />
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

  return (
    <>
      <a href="#case-study" className="skip-link">
        Skip to content
      </a>
      <Navbar />
      <main id="case-study" className="pt-24 sm:pt-28">
        <article className="container-content max-w-4xl pb-20">
          <Reveal>
            <Link
              href="/#work"
              className="nudge mb-8 inline-flex items-center gap-2 text-sm text-neutral-400 transition-colors hover:text-white"
            >
              <ArrowRight className="h-4 w-4 rotate-180" aria-hidden="true" /> Back to work
            </Link>
          </Reveal>

          {/* Header */}
          <Reveal>
            <div className="flex flex-wrap items-center gap-x-3 gap-y-1 font-mono text-[11px] text-neutral-500">
              <span>{project.category}</span>
              <span aria-hidden="true" className="h-3 w-px bg-ink-600" />
              <span>{project.year}</span>
              <span aria-hidden="true" className="h-3 w-px bg-ink-600" />
              <span>{project.role}</span>
            </div>

            <h1 className="mt-4 text-[2rem] font-semibold leading-[1.12] tracking-tight text-white xs:text-4xl sm:text-5xl">
              {project.title}
            </h1>
            <p className="mt-3 text-lg text-neutral-400 sm:text-xl">{project.tagline}</p>
            <p className="mt-6 max-w-2xl text-[15px] leading-relaxed text-neutral-400 sm:text-base">
              {project.summary}
            </p>

            <div className="mt-8 flex flex-wrap items-center gap-2">
              {project.liveDemo && (
                <a
                  href={project.liveDemo}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-primary"
                >
                  <ExternalIcon className="h-4 w-4" aria-hidden="true" /> Visit Live Site
                </a>
              )}
              {project.github && (
                <a
                  href={project.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-outline"
                >
                  <GitHubIcon className="h-4 w-4" aria-hidden="true" /> Source Code
                </a>
              )}
            </div>
          </Reveal>

          {/* Visual */}
          <Reveal className="mt-10" delay={80}>
            <div className="aspect-[16/10] overflow-hidden rounded-2xl border border-ink-700/70 sm:aspect-[16/9]">
              <ProjectPreview project={project} priority />
            </div>
          </Reveal>

          {/* Story */}
          <div className="mt-12">
            <Block title="The Challenge">{cs.challenge && <p>{cs.challenge}</p>}</Block>
            <Block title="The Approach">{cs.approach && <p>{cs.approach}</p>}</Block>
            <Block title="What I Built">
              <BulletList items={cs.built} />
            </Block>
            <Block title="My Role">{cs.myRole && <p>{cs.myRole}</p>}</Block>
            <Block title="Key Features">
              <BulletList items={project.keyFeatures} />
            </Block>
            <Block title="My Contribution">
              <BulletList items={project.contribution} />
            </Block>
            <Block title="Technology">
              <ul className="flex flex-wrap gap-2">
                {project.technologies.map((t) => (
                  <li key={t} className="tag">
                    {t}
                  </li>
                ))}
              </ul>
            </Block>
            <Block title="Outcome">{cs.outcome && <p>{cs.outcome}</p>}</Block>
          </div>

          {/* CTA */}
          <Reveal className="mt-8 rounded-2xl border border-ink-700/70 bg-ink-900/40 p-6 sm:p-8">
            <div className="flex flex-col items-start justify-between gap-5 sm:flex-row sm:items-center">
              <div>
                <p className="text-lg font-semibold tracking-tight text-white">
                  Building something similar?
                </p>
                <p className="mt-1.5 text-[15px] text-neutral-400">
                  Tell me about it and I&apos;ll share how I&apos;d approach it.
                </p>
              </div>
              <Link href="/#contact" className="btn-primary nudge shrink-0">
                Start a Conversation <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>
            </div>
          </Reveal>
        </article>
      </main>
      <Footer />
      <BackToTop />
    </>
  );
}
