import Link from "next/link";
import Image from "next/image";
import {
  ArrowRight,
  CheckCircle2,
  BookOpen,
  Users,
  Clock,
  BarChart3,
  Globe,
  HeartHandshake,
} from "lucide-react";
import { HeroCarousel } from "@/components/HeroCarousel";
import { MarqueeBand } from "@/components/MarqueeBand";
import { CourseShowcase } from "@/components/CourseShowcase";
import { TestimonialsCarousel } from "@/components/TestimonialsCarousel";
import { FaqAccordion } from "@/components/FaqAccordion";
import { TrialCtaBand } from "@/components/TrialCtaBand";
import { CurvyHighlight } from "@/components/CurvyHighlight";
import { COURSES } from "@/data/courses";
import { PACKAGE_CATEGORIES } from "@/data/packages";
import { FAQS } from "@/data/faqs";
import { BLOG_POSTS } from "@/data/blogs";
import {
  buildPageMetadata,
  courseListJsonLd,
  faqJsonLd,
  webPageSpeakableJsonLd,
} from "@/lib/seo";

export const metadata = buildPageMetadata({
  title: "Online Quran Classes | Learn Quran Online | Ayat Online Quran Academy",
  description:
    "Live 1-on-1 online Quran classes with qualified male & female tutors. Learn Noorani Qaida, Tajweed, Hifz, Tafseer, Islamic Studies & Arabic from home. Book your free trial today!",
  path: "/",
  keywords: [
    "online Quran academy",
    "1 on 1 Quran classes",
    "female Quran teacher online",
    "online Quran classes for kids",
    "learn Tajweed online",
    "online Hifz program",
  ],
});

const WHY_CHOOSE_ITEMS = [
  {
    icon: BookOpen,
    title: "Personalized 1-on-1 Lessons",
    description:
      "Every lesson is tailored to the student's reading level, age, and learning pace with undivided teacher focus.",
  },
  {
    icon: Users,
    title: "Qualified Male & Female Tutors",
    description:
      "Experienced, certified Quran teachers who guide children, sisters, and adult learners with patience and care.",
  },
  {
    icon: Clock,
    title: "24/7 Flexible Timings",
    description:
      "Schedule classes around school, university, or work across UK, US, Canadian, Australian, and Gulf time zones.",
  },
  {
    icon: BarChart3,
    title: "Monthly Progress Reports",
    description:
      "Parents receive regular feedback on recitation accuracy, memorization retention, and attendance.",
  },
  {
    icon: Globe,
    title: "Learn From Anywhere",
    description:
      "Attend live interactive classes from home on any laptop, tablet, or smartphone with zero commute.",
  },
  {
    icon: HeartHandshake,
    title: "Risk-Free Trial & Easy Plans",
    description:
      "Start with a 100% free trial class—no card required—and adjust your weekly schedule anytime.",
  },
];

const STEPS = [
  {
    step: "1",
    title: "Book a Free Trial",
    description:
      "Schedule a free 1-on-1 demo class at your preferred time and meet your assigned tutor with no obligation.",
  },
  {
    step: "2",
    title: "Choose Your Plan",
    description:
      "Select 2, 3, 4, or 5 days per week from our transparent monthly family packages.",
  },
  {
    step: "3",
    title: "Start Regular Learning",
    description:
      "Begin live classes at your agreed schedule with structured milestones and regular parent feedback.",
  },
];

export default function HomePage() {
  const courseSchema = courseListJsonLd(COURSES);
  const faqSchema = faqJsonLd(FAQS.slice(0, 6));
  const speakableSchema = webPageSpeakableJsonLd({
    name: "Ayat Online Quran Academy — Online Quran Classes with Qualified Tutors",
    description:
      "Ayat Online Quran Academy provides live 1-on-1 online Quran classes with qualified male and female tutors, covering Noorani Qaida, Tajweed, Hifz, Tafseer, Islamic Studies, Arabic, and School Tutoring 24/7.",
    path: "/",
  });

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(courseSchema) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(speakableSchema) }}
      />

      <HeroCarousel />
      <MarqueeBand />

      {/* About & Philosophy */}
      <section className="py-16 lg:py-24 bg-[var(--bg-alabaster)] border-b border-[var(--border-hairline)]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          <div className="lg:col-span-6 relative">
            <div className="relative aspect-[4/3] rounded-2xl overflow-hidden border border-[var(--border-hairline)] shadow-lg">
              <Image
                src="/images/about-quran.webp"
                alt="Student reciting the Holy Quran with an online teacher at Ayat Academy"
                fill
                sizes="(max-width: 1024px) 100vw, 50vw"
                className="object-cover"
              />
            </div>
          </div>

          <div className="lg:col-span-6 space-y-6">
            <h2 className="font-display font-bold text-3xl sm:text-4xl text-[var(--bg-lapis)] leading-tight">
              Making Quran Learning Clear, Structured, and{" "}
              <CurvyHighlight variant="emerald">Accessible</CurvyHighlight> for Every Home
            </h2>
            <p className="aeo-summary text-[var(--ink-secondary)] text-base sm:text-lg leading-relaxed">
              Ayat Online Quran Academy is a global 1-on-1 online Quran school offering live classes
              in Noorani Qaida, Tajweed, Hifz, Tafseer, and Islamic Studies with qualified male and
              female tutors. We focus on accurate recitation first, then understanding of meaning,
              and steady memorization—with regular feedback for parents.
            </p>
            <ul className="space-y-3 text-sm sm:text-base text-[var(--ink-primary)]">
              <li className="flex items-start gap-2.5">
                <CheckCircle2 className="w-5 h-5 text-[var(--bg-emerald)] shrink-0 mt-0.5" />
                <span>
                  <strong>Expert Quran Tutors:</strong> Qualified male and female teachers guiding
                  each student step by step.
                </span>
              </li>
              <li className="flex items-start gap-2.5">
                <CheckCircle2 className="w-5 h-5 text-[var(--bg-emerald)] shrink-0 mt-0.5" />
                <span>
                  <strong>Flexible Online Classes:</strong> 24/7 schedules built around school and
                  family routines.
                </span>
              </li>
              <li className="flex items-start gap-2.5">
                <CheckCircle2 className="w-5 h-5 text-[var(--bg-emerald)] shrink-0 mt-0.5" />
                <span>
                  <strong>Regular Feedback:</strong> Parents receive progress updates and can adjust
                  plans anytime.
                </span>
              </li>
            </ul>

            <blockquote className="rounded-xl bg-[var(--bg-limestone)] border border-[var(--border-hairline)] p-5 space-y-2">
              <p className="font-arabic text-xl sm:text-2xl text-[var(--bg-lapis)] text-right" dir="rtl">
                خَيْرُكُمْ مَنْ تَعَلَّمَ الْقُرْآنَ وَعَلَّمَهُ
              </p>
              <p className="text-sm text-[var(--ink-primary)] font-medium">
                &ldquo;The best of you are those who learn the Qur&apos;an and teach it.&rdquo;
                <span className="text-[var(--ink-secondary)]"> — Sahih al-Bukhari, 5027</span>
              </p>
            </blockquote>

            <div className="flex flex-wrap gap-3 pt-1">
              <Link
                href="/about-us"
                className="inline-flex items-center gap-2 px-5 py-3 rounded-lg bg-[var(--bg-lapis)] text-white text-sm font-semibold hover:bg-[var(--bg-lapis-deep)] transition-colors"
              >
                <span>About Ayat Academy</span>
                <ArrowRight className="w-4 h-4" />
              </Link>
              <Link
                href="/free-trial"
                className="inline-flex items-center gap-2 px-5 py-3 rounded-lg border border-[var(--bg-lapis)] text-[var(--bg-lapis)] text-sm font-semibold hover:bg-[var(--bg-lapis)] hover:text-white transition-colors"
              >
                <span>Book Free Trial</span>
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Interactive Courses Carousel & Tabs */}
      <CourseShowcase />

      {/* Why Choose Us */}
      <section className="py-16 lg:py-24 bg-[var(--bg-alabaster)] border-b border-[var(--border-hairline)]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-2xl space-y-3 mb-12">
            <h2 className="font-display font-bold text-3xl sm:text-4xl text-[var(--bg-lapis)]">
              Built for Learners of Every Age and Level
            </h2>
            <p className="text-[var(--ink-secondary)] text-base sm:text-lg">
              From a child&apos;s first Arabic letters to advanced Ijazah preparation, every detail
              of our academy is designed for steady progress.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {WHY_CHOOSE_ITEMS.map((item) => {
              const Icon = item.icon;
              return (
                <div
                  key={item.title}
                  className="p-6 rounded-2xl bg-[var(--bg-limestone)] border border-[var(--border-hairline)] space-y-3"
                >
                  <div className="w-11 h-11 rounded-xl bg-[var(--bg-lapis)] text-[var(--accent-brass-light)] flex items-center justify-center">
                    <Icon className="w-5 h-5" />
                  </div>
                  <h3 className="font-display font-bold text-xl text-[var(--bg-lapis)]">
                    {item.title}
                  </h3>
                  <p className="text-sm text-[var(--ink-secondary)] leading-relaxed">
                    {item.description}
                  </p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* How It Works */}
      <section className="py-16 lg:py-20 bg-[var(--bg-limestone)] border-b border-[var(--border-hairline)]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-12">
            <div className="max-w-2xl space-y-2">
              <h2 className="font-display font-bold text-3xl sm:text-4xl text-[var(--bg-lapis)]">
                Start Learning in{" "}
                <CurvyHighlight variant="emerald">3 Simple Steps</CurvyHighlight>
              </h2>
              <p className="text-[var(--ink-secondary)] text-base sm:text-lg">
                Go from your first free trial class to consistent weekly learning in minutes.
              </p>
            </div>
            <Link
              href="/free-trial"
              className="inline-flex items-center gap-2 text-sm font-semibold text-[var(--bg-emerald)] hover:underline underline-offset-4"
            >
              <span>Schedule Your Demo Class</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {STEPS.map((s) => (
              <div
                key={s.step}
                className="p-7 rounded-2xl bg-[var(--bg-alabaster)] border border-[var(--border-hairline)] space-y-4"
              >
                <span className="inline-flex items-center justify-center w-10 h-10 rounded-full bg-[var(--bg-emerald)] text-white font-display font-bold text-lg tabular-nums">
                  {s.step}
                </span>
                <h3 className="font-display font-bold text-xl text-[var(--bg-lapis)]">{s.title}</h3>
                <p className="text-sm text-[var(--ink-secondary)] leading-relaxed">
                  {s.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Packages Overview */}
      <section className="py-16 lg:py-24 bg-[var(--bg-alabaster)] border-b border-[var(--border-hairline)]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-12">
            <div className="max-w-2xl space-y-2">
              <h2 className="font-display font-bold text-3xl sm:text-4xl text-[var(--bg-lapis)]">
                Transparent Monthly{" "}
                <CurvyHighlight variant="gold">Fee Packages</CurvyHighlight>
              </h2>
              <p className="text-[var(--ink-secondary)] text-base sm:text-lg">
                Affordable 1-on-1 monthly plans starting from $35/month with zero hidden fees.
              </p>
            </div>
            <Link
              href="/packages"
              className="inline-flex items-center gap-2 px-5 py-2.5 rounded-lg bg-[var(--bg-lapis)] text-white text-sm font-semibold hover:bg-[var(--bg-lapis-deep)] transition-colors shrink-0"
            >
              <span>View All Packages</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {PACKAGE_CATEGORIES.slice(0, 3).map((cat) => (
              <div
                key={cat.id}
                className="rounded-2xl bg-[var(--bg-limestone)] border border-[var(--border-hairline)] p-6 flex flex-col justify-between gap-6"
              >
                <div className="space-y-4">
                  <h3 className="font-display font-bold text-xl text-[var(--bg-lapis)]">
                    {cat.title}
                  </h3>
                  <p className="text-sm text-[var(--ink-secondary)]">{cat.subtitle}</p>
                  <div className="space-y-2.5 pt-2">
                    {cat.plans.map((plan) => (
                      <div
                        key={plan.days}
                        className={`flex items-center justify-between px-4 py-3 rounded-xl border ${
                          plan.popular
                            ? "bg-white border-[var(--bg-emerald)]"
                            : "bg-[var(--bg-alabaster)] border-[var(--border-hairline)]"
                        }`}
                      >
                        <div>
                          <div className="text-sm font-semibold text-[var(--bg-lapis)]">
                            {plan.days}
                          </div>
                          {plan.note && (
                            <div className="text-xs text-[var(--ink-secondary)]">{plan.note}</div>
                          )}
                        </div>
                        <div className="font-display font-bold text-lg text-[var(--bg-emerald)] tabular-nums">
                          ${plan.price}/mo
                        </div>
                      </div>
                    ))}
                  </div>
                </div>

                <Link
                  href={`/free-trial?course=${encodeURIComponent(cat.title)}`}
                  className="w-full text-center px-4 py-3 rounded-lg bg-[var(--bg-emerald)] text-white text-sm font-semibold hover:bg-[#0d3b2f] transition-colors"
                >
                  Start Free Trial
                </Link>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Testimonials Carousel */}
      <TestimonialsCarousel />

      {/* Latest Blogs */}
      <section className="py-16 lg:py-24 bg-[var(--bg-alabaster)] border-b border-[var(--border-hairline)]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-12">
            <div className="max-w-2xl space-y-2">
              <h2 className="font-display font-bold text-3xl sm:text-4xl text-[var(--bg-lapis)]">
                Quran Learning Guides &amp; Articles
              </h2>
              <p className="text-[var(--ink-secondary)] text-base sm:text-lg">
                Practical advice on Tajweed, Hifz revision, and starting Quran reading for children
                and adult beginners.
              </p>
            </div>
            <Link
              href="/blogs"
              className="inline-flex items-center gap-2 text-sm font-semibold text-[var(--bg-lapis)] hover:text-[var(--bg-emerald)]"
            >
              <span>Read All Articles</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {BLOG_POSTS.map((post) => (
              <article
                key={post.slug}
                className="rounded-2xl bg-[var(--bg-limestone)] border border-[var(--border-hairline)] overflow-hidden flex flex-col justify-between"
              >
                <div>
                  <div className="relative aspect-[16/10] w-full">
                    <Image
                      src={post.image}
                      alt={post.alt}
                      fill
                      sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
                      className="object-cover"
                    />
                  </div>
                  <div className="p-5 space-y-2">
                    <div className="text-xs font-semibold text-[var(--bg-emerald)]">
                      {post.category} · {post.readingTime}
                    </div>
                    <h3 className="font-display font-bold text-lg text-[var(--bg-lapis)] leading-snug">
                      <Link href={`/blogs/${post.slug}`} className="hover:underline">
                        {post.title}
                      </Link>
                    </h3>
                    <p className="text-sm text-[var(--ink-secondary)] line-clamp-3">
                      {post.excerpt}
                    </p>
                  </div>
                </div>
                <div className="px-5 pb-5">
                  <Link
                    href={`/blogs/${post.slug}`}
                    className="inline-flex items-center gap-1.5 text-sm font-semibold text-[var(--bg-lapis)] hover:text-[var(--bg-emerald)]"
                  >
                    <span>Read Guide</span>
                    <ArrowRight className="w-4 h-4" />
                  </Link>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* FAQs */}
      <section className="py-16 lg:py-24 bg-[var(--bg-limestone)]">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
            <div className="space-y-2">
              <h2 className="font-display font-bold text-3xl sm:text-4xl text-[var(--bg-lapis)]">
                Frequently Asked Questions
              </h2>
              <p className="text-[var(--ink-secondary)]">
                Answers about our 1-on-1 classes, tutors, schedules, and free trial.
              </p>
            </div>
            <Link
              href="/faqs"
              className="inline-flex items-center gap-1.5 text-sm font-semibold text-[var(--bg-emerald)] hover:underline shrink-0"
            >
              <span>View All FAQs</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>

          <FaqAccordion items={FAQS.slice(0, 6)} />
        </div>
      </section>

      <TrialCtaBand />
    </>
  );
}
