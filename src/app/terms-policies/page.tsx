import { PageHero } from "@/components/PageHero";
import { buildPageMetadata, breadcrumbJsonLd } from "@/lib/seo";

export const metadata = buildPageMetadata({
  title: "Terms & Policies | Ayat Online Quran Academy",
  description:
    "Read Ayat Online Quran Academy's Terms & Conditions, Privacy Policy, Scheduling Policy, Cancellation & Makeup Class Policy, and Fee Policy.",
  path: "/terms-policies",
});

export default function TermsPoliciesPage() {
  const breadcrumbsSchema = breadcrumbJsonLd([
    { name: "Home", path: "/" },
    { name: "Terms & Policies", path: "/terms-policies" },
  ]);

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbsSchema) }}
      />

      <PageHero
        title="Terms & Policies"
        description="Clear guidelines covering enrollment, privacy, class scheduling, makeup sessions, and monthly fee payments."
        breadcrumbs={[{ label: "Home", href: "/" }, { label: "Terms & Policies" }]}
      />

      <section className="py-16 lg:py-20 bg-[var(--bg-limestone)]">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 space-y-8 rounded-2xl bg-[var(--bg-alabaster)] border border-[var(--border-hairline)] p-6 sm:p-10">
          <div className="space-y-2">
            <h2 className="font-display font-bold text-xl text-[var(--bg-lapis)]">
              1. Terms &amp; Conditions
            </h2>
            <p className="text-sm sm:text-base text-[var(--ink-secondary)] leading-relaxed">
              By accessing our website and enrolling in our online classes, you agree to follow our
              academy guidelines. Ayat Online Quran Academy provides live 1-on-1 Quran, Islamic
              Studies, Language, and School Tutoring services and reserves the right to update
              courses, schedules, and policies when necessary.
            </p>
          </div>

          <div className="space-y-2">
            <h2 className="font-display font-bold text-xl text-[var(--bg-lapis)]">
              2. Privacy Policy
            </h2>
            <p className="text-sm sm:text-base text-[var(--ink-secondary)] leading-relaxed">
              We respect your privacy and protect your personal information. Contact details
              collected through our Free Trial or Contact forms (name, email, phone/WhatsApp,
              country, and learning preferences) are used solely to schedule classes, communicate
              with parents or students, and deliver educational services. We never sell personal
              information to third parties.
            </p>
          </div>

          <div className="space-y-2">
            <h2 className="font-display font-bold text-xl text-[var(--bg-lapis)]">
              3. Classes &amp; Scheduling Policy
            </h2>
            <p className="text-sm sm:text-base text-[var(--ink-secondary)] leading-relaxed">
              Classes are conducted live online at the agreed schedule. Students are expected to
              join on time and maintain regular attendance. Class timings may be adjusted by mutual
              agreement to accommodate school terms, daylight saving shifts, or family needs.
            </p>
          </div>

          <div className="space-y-2">
            <h2 className="font-display font-bold text-xl text-[var(--bg-lapis)]">
              4. Cancellation &amp; Makeup Class Policy
            </h2>
            <p className="text-sm sm:text-base text-[var(--ink-secondary)] leading-relaxed">
              If a student cannot attend a scheduled class, parents or students should inform the
              academy in advance so a makeup class can be arranged subject to teacher availability.
            </p>
          </div>

          <div className="space-y-2">
            <h2 className="font-display font-bold text-xl text-[var(--bg-lapis)]">
              5. Fees &amp; Payment Policy
            </h2>
            <p className="text-sm sm:text-base text-[var(--ink-secondary)] leading-relaxed">
              Monthly tuition fees are payable according to the agreed schedule after completing your
              free trial. All plan changes or pauses can be coordinated directly with our team via
              email or WhatsApp.
            </p>
          </div>
        </div>
      </section>
    </>
  );
}
