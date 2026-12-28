import { PageHero } from "@/components/PageHero";
import { FaqAccordion } from "@/components/FaqAccordion";
import { TrialCtaBand } from "@/components/TrialCtaBand";
import { FAQS } from "@/data/faqs";
import { buildPageMetadata, breadcrumbJsonLd, faqJsonLd } from "@/lib/seo";

export const metadata = buildPageMetadata({
  title: "Frequently Asked Questions (FAQs) | Ayat Online Quran Academy",
  description:
    "Find answers to common questions about online Quran classes for kids and adults, Noorani Qaida, Tajweed, male & female tutors, class timings, and free trials.",
  path: "/faqs",
});

export default function FaqsPage() {
  const breadcrumbsSchema = breadcrumbJsonLd([
    { name: "Home", path: "/" },
    { name: "FAQs", path: "/faqs" },
  ]);
  const faqSchema = faqJsonLd(FAQS);

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbsSchema) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }}
      />

      <PageHero
        title="Frequently Asked Questions"
        description="Everything parents and adult learners ask before starting their free trial class at Ayat Online Quran Academy."
        breadcrumbs={[{ label: "Home", href: "/" }, { label: "FAQs" }]}
      />

      <section className="py-16 lg:py-24 bg-[var(--bg-limestone)]">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <FaqAccordion items={FAQS} />
        </div>
      </section>

      <TrialCtaBand />
    </>
  );
}
