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
import Contact from "@/components/Contact";
import Footer from "@/components/Footer";
import ScrollProgress from "@/components/ScrollProgress";
import BackToTop from "@/components/BackToTop";

/**
 * The page follows one conversion journey:
 *   who → what he builds → has he done it before → can he solve my problem →
 *   how does he work → is he credible → how do I contact him.
 */
export default function HomePage() {
  return (
    <>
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
        <Contact />
      </main>
      <Footer />
      <BackToTop />
    </>
  );
}
