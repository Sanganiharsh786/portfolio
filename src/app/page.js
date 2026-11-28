import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import About from "@/components/About";
import Projects from "@/components/Projects";
import Services from "@/components/Services";
import Process from "@/components/Process";
import Experience from "@/components/Experience";
import Craft from "@/components/Craft";
import Testimonials from "@/components/Testimonials";
import GlobalReach from "@/components/GlobalReach";
import Faq from "@/components/Faq";
import TimeCta from "@/components/TimeCta";
import Contact from "@/components/Contact";
import Footer from "@/components/Footer";
import ScrollProgress from "@/components/ScrollProgress";
import BackToTop from "@/components/BackToTop";
import { siteUrl } from "@/data/config";
import { publishedProjects } from "@/data/projects";

/**
 * The page follows one conversion journey:
 *   who → what he builds → has he done it before → can he solve my problem →
 *   how does he work → is he credible → how do I contact him.
 */
// The home page is the profile of the Person declared in the root layout.
const profilePageSchema = {
  "@context": "https://schema.org",
  "@type": "ProfilePage",
  "@id": `${siteUrl}/#profile`,
  url: siteUrl,
  name: "Harsh Sangani — Software Engineer | React, Next.js & TypeScript",
  inLanguage: "en",
  isPartOf: { "@id": `${siteUrl}/#website` },
  mainEntity: { "@id": `${siteUrl}/#person` },
  hasPart: publishedProjects.map((p) => ({
    "@type": "CreativeWork",
    "@id": `${siteUrl}/projects/${p.id}#work`,
    name: p.title,
    url: `${siteUrl}/projects/${p.id}`,
  })),
};

export default function HomePage() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(profilePageSchema) }}
      />
      <a href="#main" className="skip-link">
        Skip to content
      </a>
      <ScrollProgress />
      <Navbar />
      <main id="main">
        <Hero />
        <About />
        <Projects />
        <Services className="bg-ink-900/25" />
        <Process />
        <Experience />
        <Craft className="bg-ink-900/25" />
        <Testimonials />
        <GlobalReach />
        <Faq className="bg-ink-900/25" />
        <TimeCta />
        <Contact />
      </main>
      <Footer />
      <BackToTop />
    </>
  );
}
