import Reveal from "./Reveal";
import FaqExplorer from "./FaqExplorer";
import { faq } from "@/data/config";

/**
 * FAQ — answers the questions a client asks before emailing, placed right
 * before the closing call-to-action so objections are handled at the moment
 * of decision. Renders nothing if `faq` is emptied.
 */
export default function Faq({ className = "" }) {
  if (!faq.length) return null;

  // FAQPage structured data — lets search engines show these Q&As directly.
  const faqSchema = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: faq.map((item) => ({
      "@type": "Question",
      name: item.q,
      acceptedAnswer: { "@type": "Answer", text: item.a },
    })),
  };

  return (
    <section id="faq" className={`scroll-mt-20 py-16 sm:py-20 lg:py-24 ${className}`}>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }}
      />
      <div className="container-content">
        <Reveal>
          <FaqExplorer items={faq} />
        </Reveal>
      </div>
    </section>
  );
}
