import Link from "next/link";
import { notFound } from "next/navigation";
import { publishedProjects, getProjectById } from "@/data/projects";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import Reveal from "@/components/Reveal";
import ProjectPreview from "@/components/ProjectPreview";
import BackToTop from "@/components/BackToTop";
import { GitHubIcon, ExternalIcon, ArrowRight } from "@/components/Icons";
import { site, siteUrl } from "@/data/config";

// Pre-generate a static page for every published project.
export function generateStaticParams() {
  return publishedProjects.map((p) => ({ id: p.id }));
}

export function generateMetadata({ params }) {
  const project = getProjectById(params.id);
  if (!project) return { title: "Project not found" };
  const url = `/projects/${project.id}`;
  return {
    title: `${project.title} — ${project.tagline}`,
    description: project.summary,
    keywords: [project.title, project.category, ...project.technologies, "case study", "Harsh Sangani"],
    alternates: { canonical: url },
    openGraph: {
      title: `${project.title} — Case Study`,
      description: project.summary,
      type: "article",
      url,
      siteName: "Harsh Sangani — Portfolio",
      authors: [siteUrl],
      tags: project.technologies,
    },
    twitter: {
      card: "summary_large_image",
      title: `${project.title} — Case Study`,
      description: project.summary,
    },
  };
}

// Case-study structured data: the project as a CreativeWork authored by the
// same Person entity declared in the root layout, plus a breadcrumb trail.
function projectSchema(project) {
  const url = `${siteUrl}/projects/${project.id}`;
  return {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "CreativeWork",
        "@id": `${url}#work`,
        name: project.title,
        headline: `${project.title} — ${project.tagline}`,
        description: project.summary,
        url,
        image: `${url}/opengraph-image`,
        genre: project.category,
        dateCreated: project.year,
        keywords: project.technologies.join(", "),
        inLanguage: "en",
        author: { "@type": "Person", "@id": `${siteUrl}/#person`, name: site.name },
        isPartOf: { "@id": `${siteUrl}/#website` },
        ...(project.liveDemo && { sameAs: project.liveDemo }),
      },
      {
        "@type": "BreadcrumbList",
        itemListElement: [
          { "@type": "ListItem", position: 1, name: "Home", item: siteUrl },
          { "@type": "ListItem", position: 2, name: "Work", item: `${siteUrl}/#work` },
          { "@type": "ListItem", position: 3, name: project.title, item: url },
        ],
      },
    ],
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
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(projectSchema(project)) }}
      />
      <a href="#case-study" className="skip-link">
        Skip to content
      </a>
      <Navbar />
      <main id="case-study" className="pt-24 sm:pt-28">
        <article className="container-content max-w-4xl pb-20">
          <Reveal>
            {/* Visible breadcrumb — mirrors the BreadcrumbList structured data. */}
            <nav aria-label="Breadcrumb" className="mb-8">
              <ol className="flex flex-wrap items-center gap-2 text-sm text-neutral-400">
                <li>
                  <Link
                    href="/#work"
                    className="nudge inline-flex items-center gap-2 transition-colors hover:text-white"
                  >
                    <ArrowRight className="h-4 w-4 rotate-180" aria-hidden="true" /> Work
                  </Link>
                </li>
                <li aria-hidden="true" className="text-neutral-600">/</li>
                <li aria-current="page" className="text-neutral-300">
                  {project.title}
                </li>
              </ol>
            </nav>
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
            <div className="group aspect-[4/3] overflow-hidden rounded-2xl border border-ink-700/70 xs:aspect-[16/10] sm:aspect-[16/9]">
              <ProjectPreview project={project} priority size="lg" showTitle={false} />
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
