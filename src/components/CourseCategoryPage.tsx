import Link from "next/link";
import Image from "next/image";
import { CheckCircle2, ArrowRight } from "lucide-react";
import { PageHero } from "@/components/PageHero";
import { TrialCtaBand } from "@/components/TrialCtaBand";
import type { CourseItem } from "@/data/courses";
import { breadcrumbJsonLd, courseListJsonLd, webPageSpeakableJsonLd } from "@/lib/seo";

interface CourseCategoryPageProps {
  title: string;
  description: string;
  path: string;
  breadcrumbLabel: string;
  courses: CourseItem[];
}

export function CourseCategoryPage({
  title,
  description,
  path,
  breadcrumbLabel,
  courses,
}: CourseCategoryPageProps) {
  const breadcrumbsSchema = breadcrumbJsonLd([
    { name: "Home", path: "/" },
    { name: breadcrumbLabel, path },
  ]);
  const coursesSchema = courseListJsonLd(courses);
  const speakableSchema = webPageSpeakableJsonLd({
    name: title,
    description,
    path,
  });

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbsSchema) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(coursesSchema) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(speakableSchema) }}
      />

      <PageHero
        title={title}
        description={description}
        breadcrumbs={[{ label: "Home", href: "/" }, { label: breadcrumbLabel }]}
      />

      <section className="py-16 lg:py-24 bg-[var(--bg-limestone)]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
          <p className="aeo-summary text-base sm:text-lg text-[var(--ink-secondary)] max-w-3xl leading-relaxed">
            {description} Every {breadcrumbLabel.toLowerCase()} program at Ayat Online Quran Academy
            is taught live 1-on-1 by qualified male and female tutors, available 24/7 with a free
            trial class.
          </p>
          {courses.map((course, idx) => (
            <article
              key={course.id}
              id={course.id}
              className="scroll-mt-28 rounded-2xl bg-[var(--bg-alabaster)] border border-[var(--border-hairline)] overflow-hidden shadow-sm grid grid-cols-1 lg:grid-cols-12 items-stretch"
            >
              <div
                className={`lg:col-span-5 relative min-h-[260px] ${
                  idx % 2 === 1 ? "lg:order-2" : ""
                }`}
              >
                <Image
                  src={course.image}
                  alt={course.alt}
                  fill
                  sizes="(max-width: 1024px) 100vw, 42vw"
                  className="object-cover"
                />
              </div>

              <div className="lg:col-span-7 p-6 sm:p-10 flex flex-col justify-between gap-6">
                <div className="space-y-4">
                  <div className="flex flex-wrap items-center gap-3 text-xs font-semibold">
                    <span className="px-3 py-1 rounded-full bg-[var(--bg-emerald)]/10 text-[var(--bg-emerald)]">
                      {course.level}
                    </span>
                    <span className="px-3 py-1 rounded-full bg-[var(--bg-lapis)]/8 text-[var(--bg-lapis)]">
                      {course.format}
                    </span>
                  </div>

                  <h2 className="font-display font-bold text-2xl sm:text-3xl text-[var(--bg-lapis)]">
                    {course.title}
                  </h2>

                  <p className="text-[var(--ink-secondary)] text-base leading-relaxed">
                    {course.fullDescription}
                  </p>

                  <ul className="space-y-2 pt-2">
                    {course.outcomes.map((outcome) => (
                      <li key={outcome} className="flex items-start gap-2.5 text-sm text-[var(--ink-primary)]">
                        <CheckCircle2 className="w-4 h-4 text-[var(--bg-emerald)] shrink-0 mt-0.5" />
                        <span>{outcome}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="pt-4 border-t border-[var(--border-hairline)] flex flex-wrap items-center gap-3">
                  <Link
                    href={`/free-trial?course=${encodeURIComponent(course.title)}`}
                    className="inline-flex items-center gap-2 px-5 py-3 rounded-lg bg-[var(--bg-emerald)] text-white text-sm font-semibold hover:bg-[#0d3b2f] transition-colors"
                  >
                    <span>Book Free Trial</span>
                    <ArrowRight className="w-4 h-4" />
                  </Link>
                  <Link
                    href="/packages"
                    className="inline-flex items-center gap-2 px-5 py-3 rounded-lg border border-[var(--border-hairline)] text-[var(--bg-lapis)] text-sm font-semibold hover:border-[var(--bg-lapis)] transition-colors"
                  >
                    <span>View Fee Packages</span>
                  </Link>
                </div>
              </div>
            </article>
          ))}
        </div>
      </section>

      <TrialCtaBand />
    </>
  );
}
