import Image from "next/image";
import Link from "next/link";
import { CheckCircle2, ArrowRight } from "lucide-react";
import { PageHero } from "@/components/PageHero";
import { TrialCtaBand } from "@/components/TrialCtaBand";
import { SITE } from "@/data/site";
import { buildPageMetadata, breadcrumbJsonLd } from "@/lib/seo";

export const metadata = buildPageMetadata({
  title: "About Us | Ayat Online Quran Academy",
  description:
    "Learn about Ayat Online Quran Academy—our qualified male & female Quran teachers, 1-on-1 teaching methodology, and commitment to accessible Islamic education worldwide.",
  path: "/about-us",
  image: "/images/about-quran.webp",
});

const PILLARS = [
  {
    title: "Qualified & Certified Quran Teachers",
    body: "Learn from experienced teachers who guide children and adults with patience, Tajweed mastery, and genuine care.",
  },
  {
    title: "One-on-One Live Quran Classes",
    body: "Every student receives undivided teacher attention, immediate pronunciation correction, and lessons matched to their pace.",
  },
  {
    title: "Flexible Quran Class Scheduling",
    body: "Choose class timings around school, university, and family routines across UK, US, Canadian, Australian, and Gulf time zones.",
  },
  {
    title: "Male & Female Quran Tutors",
    body: "Families, sisters, and children can learn comfortably with their preferred male or female instructor.",
  },
  {
    title: "Regular Parent Progress Reports",
    body: "Parents receive structured updates on recitation fluency, Hifz retention, and Islamic Studies milestones.",
  },
  {
    title: "Comprehensive Curriculum Under One Roof",
    body: "Combine Quran recitation, Islamic Studies, Quranic Arabic, Urdu, and School Tutoring for the whole family.",
  },
];

export default function AboutUsPage() {
  const breadcrumbsSchema = breadcrumbJsonLd([
    { name: "Home", path: "/" },
    { name: "About Us", path: "/about-us" },
  ]);
  const aboutPageSchema = {
    "@context": "https://schema.org",
    "@type": "AboutPage",
    name: "About Ayat Online Quran Academy",
    url: `${SITE.url}/about-us`,
    mainEntity: {
      "@type": "EducationalOrganization",
      name: SITE.name,
      url: SITE.url,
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
        dangerouslySetInnerHTML={{ __html: JSON.stringify(aboutPageSchema) }}
      />

      <PageHero
        title="About Ayat Online Quran Academy"
        description="Dedicated to making authentic Quran recitation, Tajweed, Hifz, and Islamic education accessible to Muslim families worldwide."
        breadcrumbs={[{ label: "Home", href: "/" }, { label: "About Us" }]}
      />

      <section className="py-16 lg:py-24 bg-[var(--bg-alabaster)] border-b border-[var(--border-hairline)]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          <div className="lg:col-span-6 relative aspect-[4/3] rounded-2xl overflow-hidden border border-[var(--border-hairline)] shadow-md">
            <Image
              src="/images/about-quran.webp"
              alt="Ayat Online Quran Academy 1-on-1 live learning"
              fill
              sizes="(max-width: 1024px) 100vw, 50vw"
              className="object-cover"
            />
          </div>

          <div className="lg:col-span-6 space-y-5">
            <h2 className="font-display font-bold text-3xl text-[var(--bg-lapis)]">
              Making Quran Learning Easy for Everyone
            </h2>
            <p className="text-[var(--ink-secondary)] leading-relaxed">
              Ayat Online Quran Academy teaches Quran and Islamic knowledge online. Our teachers are
              qualified and patient, and every class is structured around the student&apos;s level.
            </p>
            <p className="text-[var(--ink-secondary)] leading-relaxed">
              We focus on correct recitation first, then understanding of meaning, then steady
              memorization. Parents receive regular feedback, and students can adjust their weekly
              plans anytime as their needs evolve.
            </p>
            <ul className="space-y-2.5 text-sm text-[var(--ink-primary)] pt-1">
              <li className="flex items-start gap-2.5">
                <CheckCircle2 className="w-4 h-4 text-[var(--bg-emerald)] shrink-0 mt-1" />
                <span>
                  <strong>Expert Quran Tutors:</strong> Qualified teachers who guide you step by
                  step.
                </span>
              </li>
              <li className="flex items-start gap-2.5">
                <CheckCircle2 className="w-4 h-4 text-[var(--bg-emerald)] shrink-0 mt-1" />
                <span>
                  <strong>Flexible Online Classes:</strong> Schedules designed around your daily
                  routine.
                </span>
              </li>
              <li className="flex items-start gap-2.5">
                <CheckCircle2 className="w-4 h-4 text-[var(--bg-emerald)] shrink-0 mt-1" />
                <span>
                  <strong>Regular Feedback:</strong> Parents receive progress updates and students
                  can switch plans anytime.
                </span>
              </li>
            </ul>
            <div className="pt-2">
              <Link
                href="/free-trial"
                className="inline-flex items-center gap-2 px-5 py-3 rounded-lg bg-[var(--bg-emerald)] text-white text-sm font-semibold hover:bg-[#0d3b2f] transition-colors"
              >
                <span>Book a Free Trial Class</span>
                <ArrowRight className="w-4 h-4" />
              </Link>
            </div>
          </div>
        </div>
      </section>

      <section className="py-16 lg:py-24 bg-[var(--bg-limestone)]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10">
          <div className="max-w-2xl space-y-2">
            <h2 className="font-display font-bold text-3xl text-[var(--bg-lapis)]">
              Everything You Need to Learn the Quran Online
            </h2>
            <p className="text-[var(--ink-secondary)]">
              A supportive, structured environment built for children, teenagers, and adults.
            </p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {PILLARS.map((item, idx) => (
              <div
                key={item.title}
                className="p-6 rounded-2xl bg-[var(--bg-alabaster)] border border-[var(--border-hairline)] space-y-3"
              >
                <span className="inline-flex items-center justify-center w-8 h-8 rounded-lg bg-[var(--bg-lapis)] text-[var(--accent-brass-light)] font-display font-bold text-sm tabular-nums">
                  {idx + 1}
                </span>
                <h3 className="font-display font-bold text-lg text-[var(--bg-lapis)]">
                  {item.title}
                </h3>
                <p className="text-sm text-[var(--ink-secondary)] leading-relaxed">{item.body}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <TrialCtaBand />
    </>
  );
}
