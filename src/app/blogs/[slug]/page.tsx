import { notFound } from "next/navigation";
import Image from "next/image";
import Link from "next/link";
import type { Metadata } from "next";
import { ArrowLeft, ArrowRight } from "lucide-react";
import { PageHero } from "@/components/PageHero";
import { TrialCtaBand } from "@/components/TrialCtaBand";
import { BLOG_POSTS, getBlogBySlug } from "@/data/blogs";
import { SITE } from "@/data/site";
import { buildPageMetadata, breadcrumbJsonLd } from "@/lib/seo";

export async function generateStaticParams() {
  return BLOG_POSTS.map((post) => ({ slug: post.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const post = getBlogBySlug(slug);
  if (!post) {
    return buildPageMetadata({
      title: "Article Not Found",
      description: SITE.description,
      path: `/blogs/${slug}`,
      noIndex: true,
    });
  }

  return buildPageMetadata({
    title: post.metaTitle,
    description: post.metaDescription,
    path: `/blogs/${post.slug}`,
    image: post.image,
  });
}

export default async function BlogPostPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const post = getBlogBySlug(slug);
  if (!post) notFound();

  const breadcrumbsSchema = breadcrumbJsonLd([
    { name: "Home", path: "/" },
    { name: "Blogs", path: "/blogs" },
    { name: post.title, path: `/blogs/${post.slug}` },
  ]);

  const articleSchema = {
    "@context": "https://schema.org",
    "@type": "Article",
    headline: post.title,
    description: post.metaDescription,
    image: `${SITE.url}${post.image}`,
    datePublished: post.publishedAt,
    dateModified: post.publishedAt,
    author: {
      "@type": "Organization",
      name: SITE.name,
      url: SITE.url,
    },
    publisher: {
      "@type": "Organization",
      name: SITE.name,
      logo: {
        "@type": "ImageObject",
        url: `${SITE.url}${SITE.logo}`,
      },
    },
    mainEntityOfPage: `${SITE.url}/blogs/${post.slug}`,
    speakable: {
      "@type": "SpeakableSpecification",
      cssSelector: [".aeo-summary", "h1"],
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
        dangerouslySetInnerHTML={{ __html: JSON.stringify(articleSchema) }}
      />

      <PageHero
        title={post.title}
        description={`${post.category} · ${post.readingTime} · Published ${post.publishedAt}`}
        breadcrumbs={[
          { label: "Home", href: "/" },
          { label: "Blogs", href: "/blogs" },
          { label: post.title },
        ]}
      />

      <article className="py-16 lg:py-20 bg-[var(--bg-limestone)]">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 space-y-8">
          <div className="relative aspect-[16/9] rounded-2xl overflow-hidden border border-[var(--border-hairline)] shadow-md">
            <Image
              src={post.image}
              alt={post.alt}
              fill
              priority
              sizes="(max-width: 768px) 100vw, 768px"
              className="object-cover"
            />
          </div>

          <p className="aeo-summary text-lg text-[var(--ink-primary)] leading-relaxed font-medium">
            {post.intro}
          </p>

          <div className="text-xs text-[var(--ink-secondary)] border-y border-[var(--border-hairline)] py-2.5 flex flex-wrap gap-4">
            <span>
              By <strong className="text-[var(--bg-lapis)]">Ayat Online Quran Academy Editorial Team</strong>
            </span>
            <span>Published: {post.publishedAt}</span>
            <span>{post.readingTime}</span>
          </div>

          <div className="space-y-8">
            {post.sections.map((sec) => (
              <section key={sec.heading} className="space-y-3">
                <h2 className="font-display font-bold text-2xl text-[var(--bg-lapis)]">
                  {sec.heading}
                </h2>
                {sec.paragraphs.map((p) => (
                  <p key={p} className="text-[var(--ink-secondary)] leading-relaxed">
                    {p}
                  </p>
                ))}
                {sec.bullets && (
                  <ul className="list-disc pl-6 space-y-2 text-[var(--ink-primary)]">
                    {sec.bullets.map((b) => (
                      <li key={b}>{b}</li>
                    ))}
                  </ul>
                )}
              </section>
            ))}
          </div>

          <div className="pt-8 border-t border-[var(--border-hairline)] flex flex-wrap items-center justify-between gap-4">
            <Link
              href="/blogs"
              className="inline-flex items-center gap-2 text-sm font-semibold text-[var(--bg-lapis)] hover:text-[var(--bg-emerald)]"
            >
              <ArrowLeft className="w-4 h-4" />
              <span>Back to All Articles</span>
            </Link>
            <Link
              href="/free-trial"
              className="inline-flex items-center gap-2 px-5 py-2.5 rounded-lg bg-[var(--bg-emerald)] text-white text-sm font-semibold hover:bg-[#0d3b2f]"
            >
              <span>Book a Free Trial Class</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
        </div>
      </article>

      <TrialCtaBand />
    </>
  );
}
