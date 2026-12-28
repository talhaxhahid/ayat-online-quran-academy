import { ShieldCheck, Globe, Users, CalendarCheck, Landmark } from "lucide-react";
import { PageHero } from "@/components/PageHero";
import { FreeTrialForm } from "@/components/FreeTrialForm";
import { SITE } from "@/data/site";
import { buildPageMetadata, breadcrumbJsonLd } from "@/lib/seo";

export const metadata = buildPageMetadata({
  title: "Book a Free Trial Class | Ayat Online Quran Academy",
  description:
    "Schedule your 100% free 1-on-1 online Quran trial class with a qualified male or female tutor. No credit card required, available 24/7 across all time zones.",
  path: "/free-trial",
  keywords: [
    "free online Quran trial",
    "free Quran class demo",
    "book Quran tutor online",
  ],
});

export default async function FreeTrialPage({
  searchParams,
}: {
  searchParams: Promise<{ course?: string }>;
}) {
  const params = await searchParams;
  const defaultCourse = params?.course ?? "";
  const breadcrumbsSchema = breadcrumbJsonLd([
    { name: "Home", path: "/" },
    { name: "Free Trial", path: "/free-trial" },
  ]);

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbsSchema) }}
      />

      <PageHero
        title="Book Your Free Trial Class"
        description="Meet your qualified Quran teacher in a live 1-on-1 demo session—100% free with no credit card and no obligation."
        breadcrumbs={[{ label: "Home", href: "/" }, { label: "Free Trial" }]}
      />

      <section className="py-16 lg:py-24 bg-[var(--bg-limestone)]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
          <div className="lg:col-span-7">
            <FreeTrialForm defaultCourse={defaultCourse} />
          </div>

          <div className="lg:col-span-5 space-y-6">
            <div className="rounded-2xl bg-[var(--bg-alabaster)] border border-[var(--border-hairline)] p-6 space-y-4">
              <h2 className="font-display font-bold text-xl text-[var(--bg-lapis)]">
                What Happens in Your Free Trial?
              </h2>
              <ul className="space-y-3.5 text-sm text-[var(--ink-secondary)]">
                <li className="flex items-start gap-3">
                  <ShieldCheck className="w-5 h-5 text-[var(--bg-emerald)] shrink-0 mt-0.5" />
                  <span>
                    <strong className="text-[var(--ink-primary)]">100% Free &amp; Risk-Free:</strong>{" "}
                    No payment details or obligations required.
                  </span>
                </li>
                <li className="flex items-start gap-3">
                  <Globe className="w-5 h-5 text-[var(--bg-emerald)] shrink-0 mt-0.5" />
                  <span>
                    <strong className="text-[var(--ink-primary)]">Any Timezone, 24/7:</strong>{" "}
                    Available across UK, USA, Canada, Australia, Europe, and Gulf timings.
                  </span>
                </li>
                <li className="flex items-start gap-3">
                  <Users className="w-5 h-5 text-[var(--bg-emerald)] shrink-0 mt-0.5" />
                  <span>
                    <strong className="text-[var(--ink-primary)]">Male or Female Tutor:</strong>{" "}
                    Choose the teacher preference that suits your family best.
                  </span>
                </li>
                <li className="flex items-start gap-3">
                  <CalendarCheck className="w-5 h-5 text-[var(--bg-emerald)] shrink-0 mt-0.5" />
                  <span>
                    <strong className="text-[var(--ink-primary)]">Level Assessment:</strong>{" "}
                    Your teacher evaluates your current level and recommends a tailored plan.
                  </span>
                </li>
              </ul>
            </div>

            <div className="rounded-2xl bg-[var(--bg-lapis)] text-[var(--ink-on-dark)] p-6 space-y-4">
              <div className="flex items-center gap-2.5">
                <Landmark className="w-5 h-5 text-[var(--accent-brass-light)]" />
                <h2 className="font-display font-bold text-lg text-white">
                  Official Bank Transfer Details
                </h2>
              </div>
              <p className="text-xs text-[var(--ink-muted-dark)]">
                For enrolled students confirming their monthly plan after the free trial:
              </p>
              <dl className="space-y-2 text-xs sm:text-sm">
                <div className="flex justify-between gap-2 border-b border-[var(--border-hairline-dark)] pb-1.5">
                  <dt className="text-[var(--ink-muted-dark)]">Account Title</dt>
                  <dd className="font-semibold text-white">{SITE.bankDetails.accountTitle}</dd>
                </div>
                <div className="flex justify-between gap-2 border-b border-[var(--border-hairline-dark)] pb-1.5">
                  <dt className="text-[var(--ink-muted-dark)]">Bank Name</dt>
                  <dd className="font-semibold text-white">{SITE.bankDetails.bankName}</dd>
                </div>
                <div className="flex justify-between gap-2 border-b border-[var(--border-hairline-dark)] pb-1.5">
                  <dt className="text-[var(--ink-muted-dark)]">Account Number</dt>
                  <dd className="font-semibold text-white tabular-nums">
                    {SITE.bankDetails.accountNumber}
                  </dd>
                </div>
                <div className="flex justify-between gap-2 border-b border-[var(--border-hairline-dark)] pb-1.5">
                  <dt className="text-[var(--ink-muted-dark)]">IBAN</dt>
                  <dd className="font-semibold text-white tabular-nums">{SITE.bankDetails.iban}</dd>
                </div>
                <div className="flex justify-between gap-2">
                  <dt className="text-[var(--ink-muted-dark)]">Branch Code</dt>
                  <dd className="font-semibold text-white tabular-nums">
                    {SITE.bankDetails.branchCode}
                  </dd>
                </div>
              </dl>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
