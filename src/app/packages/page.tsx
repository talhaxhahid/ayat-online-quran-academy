import Link from "next/link";
import { CheckCircle2, ArrowRight, MessageCircle } from "lucide-react";
import { PageHero } from "@/components/PageHero";
import { TrialCtaBand } from "@/components/TrialCtaBand";
import { PACKAGE_CATEGORIES } from "@/data/packages";
import { SITE } from "@/data/site";
import {
  buildPageMetadata,
  breadcrumbJsonLd,
  packagesOfferCatalogJsonLd,
} from "@/lib/seo";

export const metadata = buildPageMetadata({
  title: "Monthly Fee Packages & Pricing | Online Quran Classes",
  description:
    "Affordable monthly packages for 1-on-1 online Quran, Tajweed, Hifz, Tafseer, Islamic Studies, Language Courses, and School Tutoring. Plans start at $35/month.",
  path: "/packages",
  keywords: [
    "online Quran classes fees",
    "Quran academy monthly packages",
    "affordable online Quran tutor",
    "Hifz classes cost",
  ],
});

export default function PackagesPage() {
  const breadcrumbsSchema = breadcrumbJsonLd([
    { name: "Home", path: "/" },
    { name: "Packages", path: "/packages" },
  ]);
  const offerSchema = packagesOfferCatalogJsonLd();

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbsSchema) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(offerSchema) }}
      />

      <PageHero
        title="Monthly Fee Packages"
        description="Transparent, flexible monthly plans for 1-on-1 live classes—with no hidden registration fees and a 100% free trial before you enroll."
        breadcrumbs={[{ label: "Home", href: "/" }, { label: "Packages" }]}
      />

      <section className="py-16 lg:py-24 bg-[var(--bg-limestone)]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
          {/* AEO Comparison Table for Search & AI Overview Extraction */}
          <div className="rounded-2xl bg-[var(--bg-alabaster)] border border-[var(--border-hairline)] p-6 sm:p-8 space-y-4 overflow-x-auto">
            <h2 className="font-display font-bold text-2xl text-[var(--bg-lapis)]">
              Monthly Tuition Fee Comparison
            </h2>
            <p className="aeo-summary text-sm sm:text-base text-[var(--ink-secondary)]">
              Ayat Online Quran Academy monthly packages start at $35/month for 1-on-1 live
              classes, with no registration fees and a 100% free trial before enrollment.
            </p>
            <table className="w-full text-left border-collapse text-sm">
              <thead>
                <tr className="border-b border-[var(--border-hairline)] text-[var(--bg-lapis)]">
                  <th className="py-3 pr-4 font-display font-bold">Program</th>
                  <th className="py-3 px-4 font-display font-bold">2–3 Days / Week</th>
                  <th className="py-3 px-4 font-display font-bold">4 Days / Week</th>
                  <th className="py-3 pl-4 font-display font-bold">5 Days / Week</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[var(--border-hairline)] tabular-nums">
                <tr>
                  <td className="py-3 pr-4 font-semibold text-[var(--bg-lapis)]">
                    Quran &amp; Basic Islamic Studies
                  </td>
                  <td className="py-3 px-4">$38 / month (3 days)</td>
                  <td className="py-3 px-4">$50 / month</td>
                  <td className="py-3 pl-4">$62 / month</td>
                </tr>
                <tr>
                  <td className="py-3 pr-4 font-semibold text-[var(--bg-lapis)]">
                    Quran Memorization (Hifz)
                  </td>
                  <td className="py-3 px-4">$35 (2 days) / $50 (3 days)</td>
                  <td className="py-3 px-4">—</td>
                  <td className="py-3 pl-4">$80 / month</td>
                </tr>
                <tr>
                  <td className="py-3 pr-4 font-semibold text-[var(--bg-lapis)]">
                    Quran Translation &amp; Tafseer
                  </td>
                  <td className="py-3 px-4">$55 / month (3 days)</td>
                  <td className="py-3 px-4">$70 / month</td>
                  <td className="py-3 pl-4">$85 / month</td>
                </tr>
                <tr>
                  <td className="py-3 pr-4 font-semibold text-[var(--bg-lapis)]">
                    Language Courses (Arabic &amp; Urdu)
                  </td>
                  <td className="py-3 px-4">$60 / month (3 days)</td>
                  <td className="py-3 px-4">$75 / month</td>
                  <td className="py-3 pl-4">$90 / month</td>
                </tr>
                <tr>
                  <td className="py-3 pr-4 font-semibold text-[var(--bg-lapis)]">
                    School Tutoring (Nursery–Class 8)
                  </td>
                  <td className="py-3 px-4">$70 / month (3 days)</td>
                  <td className="py-3 px-4">$90 / month</td>
                  <td className="py-3 pl-4">$110 / month</td>
                </tr>
              </tbody>
            </table>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
            {PACKAGE_CATEGORIES.map((cat) => (
              <div
                key={cat.id}
                className="rounded-2xl bg-[var(--bg-alabaster)] border border-[var(--border-hairline)] p-6 sm:p-8 flex flex-col justify-between gap-6 shadow-sm"
              >
                <div className="space-y-5">
                  <div className="space-y-2">
                    <h2 className="font-display font-bold text-2xl text-[var(--bg-lapis)]">
                      {cat.title}
                    </h2>
                    <p className="text-sm text-[var(--ink-secondary)]">{cat.subtitle}</p>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                    {cat.plans.map((plan) => (
                      <div
                        key={plan.days}
                        className={`rounded-xl p-4 border text-center space-y-1 ${
                          plan.popular
                            ? "bg-white border-[var(--bg-emerald)] shadow-sm"
                            : "bg-[var(--bg-limestone)] border-[var(--border-hairline)]"
                        }`}
                      >
                        <div className="text-xs font-semibold text-[var(--ink-secondary)]">
                          {plan.days}
                        </div>
                        <div className="font-display font-bold text-2xl text-[var(--bg-emerald)] tabular-nums">
                          ${plan.price}
                          <span className="text-xs font-normal text-[var(--ink-secondary)]">/mo</span>
                        </div>
                        {plan.note && (
                          <div className="text-[11px] text-[var(--ink-secondary)]">{plan.note}</div>
                        )}
                      </div>
                    ))}
                  </div>

                  <ul className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 pt-2">
                    {cat.features.map((feat) => (
                      <li
                        key={feat}
                        className="flex items-start gap-2 text-xs sm:text-sm text-[var(--ink-primary)]"
                      >
                        <CheckCircle2 className="w-4 h-4 text-[var(--bg-emerald)] shrink-0 mt-0.5" />
                        <span>{feat}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="pt-4 border-t border-[var(--border-hairline)] flex flex-wrap items-center justify-between gap-3">
                  <Link
                    href={`/free-trial?course=${encodeURIComponent(cat.title)}`}
                    className="inline-flex items-center gap-2 px-5 py-2.5 rounded-lg bg-[var(--bg-emerald)] text-white text-sm font-semibold hover:bg-[#0d3b2f] transition-colors"
                  >
                    <span>Book Free Trial</span>
                    <ArrowRight className="w-4 h-4" />
                  </Link>
                  <a
                    href={SITE.whatsappUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 text-sm font-semibold text-[var(--bg-lapis)] hover:text-[var(--bg-emerald)]"
                  >
                    <MessageCircle className="w-4 h-4" />
                    <span>Ask About Family Discounts</span>
                  </a>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <TrialCtaBand />
    </>
  );
}
