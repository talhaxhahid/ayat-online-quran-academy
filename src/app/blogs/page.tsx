import Link from "next/link";
import Image from "next/image";
import { ArrowRight } from "lucide-react";
import { PageHero } from "@/components/PageHero";
import { TrialCtaBand } from "@/components/TrialCtaBand";
import { BLOG_POSTS } from "@/data/blogs";
import { SITE } from "@/data/site";
import { buildPageMetadata, breadcrumbJsonLd } from "@/lib/seo";

export const metadata = buildPageMetadata({
  title: "Blogs & Quran Learning Guides | Ayat Online Quran Academy",
  description:
    "Read expert guides on learning the Quran online, Tajweed rules, Hifz memorization tips, and Noorani Qaida for beginners.",
  path: "/blogs",
  image: "/images/blog-1.webp",
});

export default function BlogsPage() {
  const breadcrumbsSchema = breadcrumbJsonLd([
    { name: "Home", path: "/" },
    { name: "Blogs", path: "/blogs" },
  ]);
  const blogCollectionSchema = {
    "@context": "https://schema.org",
    "@type": "Blog",
    name: "Ayat Online Quran Academy Blog",
    description:
      "Guides on learning the Quran online, Tajweed rules, Hifz memorization, and Noorani Qaida.",
    url: `${SITE.url}/blogs`,
    publisher: {
      "@type": "Organization",
      name: SITE.name,
      url: SITE.url,
    },
    blogPost: BLOG_POSTS.map((post) => ({
      "@type": "BlogPosting",
      headline: post.title,
      url: `${SITE.url}/blogs/${post.slug}`,
      datePublished: post.publishedAt,
      image: `${SITE.url}${post.image}`,
    })),
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbsSchema) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(blogCollectionSchema) }}
      />

      <PageHero
        title="Quran Learning Guides & Blogs"
        description="Practical articles on Tajweed, Hifz memorization routines, and starting Quran reading for children and adult beginners."
        breadcrumbs={[{ label: "Home", href: "/" }, { label: "Blogs" }]}
      />

      <section className="py-16 lg:py-24 bg-[var(--bg-limestone)]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 md:grid-cols-2 gap-8">
          {BLOG_POSTS.map((post) => (
            <article
              key={post.slug}
              className="rounded-2xl bg-[var(--bg-alabaster)] border border-[var(--border-hairline)] overflow-hidden flex flex-col justify-between shadow-sm"
            >
              <div>
                <div className="relative aspect-[16/9] w-full">
                  <Image
                    src={post.image}
                    alt={post.alt}
                    fill
                    sizes="(max-width: 768px) 100vw, 50vw"
                    className="object-cover"
                  />
                </div>
                <div className="p-6 sm:p-8 space-y-3">
                  <div className="text-xs font-semibold text-[var(--bg-emerald)]">
                    {post.category} · {post.readingTime}
                  </div>
                  <h2 className="font-display font-bold text-2xl text-[var(--bg-lapis)]">
                    <Link href={`/blogs/${post.slug}`} className="hover:underline">
                      {post.title}
                    </Link>
                  </h2>
                  <p className="text-sm sm:text-base text-[var(--ink-secondary)] leading-relaxed">
                    {post.excerpt}
                  </p>
                </div>
              </div>
              <div className="px-6 sm:px-8 pb-6 sm:pb-8">
                <Link
                  href={`/blogs/${post.slug}`}
                  className="inline-flex items-center gap-2 text-sm font-semibold text-[var(--bg-lapis)] hover:text-[var(--bg-emerald)]"
                >
                  <span>Read Full Article</span>
                  <ArrowRight className="w-4 h-4" />
                </Link>
              </div>
            </article>
          ))}
        </div>
      </section>

      <TrialCtaBand />
    </>
  );
}
