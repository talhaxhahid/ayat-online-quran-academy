import { PhoneCall, Mail, MapPin, Clock, MessageCircle } from "lucide-react";
import { PageHero } from "@/components/PageHero";
import { ContactForm } from "@/components/ContactForm";
import { SITE } from "@/data/site";
import { buildPageMetadata, breadcrumbJsonLd } from "@/lib/seo";

export const metadata = buildPageMetadata({
  title: "Contact Us | Ayat Online Quran Academy",
  description:
    "Get in touch with Ayat Online Quran Academy via WhatsApp (+92 300 9109924), email (info@ayatonlinequranacademy.com), or our online contact form.",
  path: "/contact-us",
});

export default function ContactUsPage() {
  const breadcrumbsSchema = breadcrumbJsonLd([
    { name: "Home", path: "/" },
    { name: "Contact Us", path: "/contact-us" },
  ]);
  const contactPageSchema = {
    "@context": "https://schema.org",
    "@type": "ContactPage",
    name: "Contact Ayat Online Quran Academy",
    url: `${SITE.url}/contact-us`,
    mainEntity: {
      "@type": "EducationalOrganization",
      name: SITE.name,
      telephone: `+${SITE.whatsappNumber}`,
      email: SITE.email,
    },
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbsSchema) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(contactPageSchema) }}
      />

      <PageHero
        title="Get in Touch With Us"
        description="Have questions about courses, male or female tutors, schedules, or monthly packages? Our team is available 24/7 to help."
        breadcrumbs={[{ label: "Home", href: "/" }, { label: "Contact Us" }]}
      />

      <section className="py-16 lg:py-24 bg-[var(--bg-limestone)]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
          <div className="lg:col-span-5 space-y-6">
            <div className="rounded-2xl bg-[var(--bg-alabaster)] border border-[var(--border-hairline)] p-6 sm:p-8 space-y-6">
              <h2 className="font-display font-bold text-2xl text-[var(--bg-lapis)]">
                Direct Contact Details
              </h2>

              <div className="space-y-4 text-sm">
                <a
                  href={SITE.whatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-start gap-3.5 p-3.5 rounded-xl bg-[var(--bg-limestone)] border border-[var(--border-hairline)] hover:border-[var(--bg-emerald)] transition-colors"
                >
                  <PhoneCall className="w-5 h-5 text-[var(--bg-emerald)] shrink-0 mt-0.5" />
                  <div>
                    <div className="font-semibold text-[var(--bg-lapis)]">WhatsApp &amp; Phone</div>
                    <div className="text-[var(--ink-secondary)] tabular-nums">
                      {SITE.whatsappDisplay}
                    </div>
                  </div>
                </a>

                <a
                  href={`mailto:${SITE.email}`}
                  className="flex items-start gap-3.5 p-3.5 rounded-xl bg-[var(--bg-limestone)] border border-[var(--border-hairline)] hover:border-[var(--bg-emerald)] transition-colors"
                >
                  <Mail className="w-5 h-5 text-[var(--bg-emerald)] shrink-0 mt-0.5" />
                  <div>
                    <div className="font-semibold text-[var(--bg-lapis)]">Email</div>
                    <div className="text-[var(--ink-secondary)]">{SITE.email}</div>
                  </div>
                </a>

                <div className="flex items-start gap-3.5 p-3.5 rounded-xl bg-[var(--bg-limestone)] border border-[var(--border-hairline)]">
                  <MapPin className="w-5 h-5 text-[var(--bg-emerald)] shrink-0 mt-0.5" />
                  <div>
                    <div className="font-semibold text-[var(--bg-lapis)]">Head Office</div>
                    <div className="text-[var(--ink-secondary)]">{SITE.location}</div>
                  </div>
                </div>

                <div className="flex items-start gap-3.5 p-3.5 rounded-xl bg-[var(--bg-limestone)] border border-[var(--border-hairline)]">
                  <Clock className="w-5 h-5 text-[var(--bg-emerald)] shrink-0 mt-0.5" />
                  <div>
                    <div className="font-semibold text-[var(--bg-lapis)]">Class Hours</div>
                    <div className="text-[var(--ink-secondary)]">{SITE.availability}</div>
                  </div>
                </div>
              </div>

              <a
                href={SITE.whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full inline-flex items-center justify-center gap-2 px-5 py-3 rounded-lg bg-[#15803d] text-white font-semibold text-sm hover:bg-[#166534] transition-colors"
              >
                <MessageCircle className="w-4 h-4" />
                <span>Message Instantly on WhatsApp</span>
              </a>
            </div>
          </div>

          <div className="lg:col-span-7">
            <ContactForm />
          </div>
        </div>
      </section>
    </>
  );
}
