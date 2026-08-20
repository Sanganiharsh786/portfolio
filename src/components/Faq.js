import Section from "./Section";
import Reveal from "./Reveal";
import { faq } from "@/data/config";
import { PlusIcon } from "./Icons";

/**
 * FAQ — answers the questions a client asks before emailing, placed right
 * before the contact section so objections are handled at the moment of
 * decision. Built on native <details>/<summary>: keyboard-accessible and
 * functional with no JavaScript. Renders nothing if `faq` is emptied.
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
    <Section
      className={className}
      id="faq"
      eyebrow="FAQ"
      title="Questions clients usually ask"
      intro="The practical answers — so you know what working together looks like before you reach out."
    >
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }}
      />

      <div className="mx-auto max-w-3xl">
        <div className="card divide-y divide-ink-700/60 overflow-hidden">
          {faq.map((item, i) => (
            <Reveal key={item.q} delay={i * 60}>
              <details className="group">
                <summary className="flex cursor-pointer list-none items-center justify-between gap-4 px-5 py-4 text-[15px] font-medium text-white transition-colors hover:bg-ink-850/60 sm:px-6 sm:py-5 [&::-webkit-details-marker]:hidden">
                  {item.q}
                  <span
                    aria-hidden="true"
                    className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full border border-ink-700 text-neutral-500 transition-all duration-200 group-open:rotate-45 group-open:border-accent/40 group-open:text-accent"
                  >
                    <PlusIcon className="h-3.5 w-3.5" />
                  </span>
                </summary>
                <p className="px-5 pb-5 text-[15px] leading-relaxed text-neutral-400 sm:px-6 sm:pb-6">
                  {item.a}
                </p>
              </details>
            </Reveal>
          ))}
        </div>
      </div>
    </Section>
  );
}
