import type { MetadataRoute } from "next";
import { SITE } from "@/data/site";
import { BLOG_POSTS } from "@/data/blogs";

export default function sitemap(): MetadataRoute.Sitemap {
  const now = new Date();

  const staticRoutes = [
    { path: "", priority: 1.0, changeFrequency: "weekly" as const },
    { path: "/quran-courses", priority: 0.9, changeFrequency: "weekly" as const },
    { path: "/islamic-studies", priority: 0.9, changeFrequency: "weekly" as const },
    { path: "/language-courses", priority: 0.8, changeFrequency: "monthly" as const },
    { path: "/school-tutoring", priority: 0.8, changeFrequency: "monthly" as const },
    { path: "/packages", priority: 0.9, changeFrequency: "weekly" as const },
    { path: "/free-trial", priority: 0.95, changeFrequency: "weekly" as const },
    { path: "/about-us", priority: 0.7, changeFrequency: "monthly" as const },
    { path: "/contact-us", priority: 0.7, changeFrequency: "monthly" as const },
    { path: "/faqs", priority: 0.8, changeFrequency: "monthly" as const },
    { path: "/blogs", priority: 0.8, changeFrequency: "weekly" as const },
    { path: "/terms-policies", priority: 0.4, changeFrequency: "yearly" as const },
  ];

  const pages = staticRoutes.map((r) => ({
    url: `${SITE.url}${r.path}`,
    lastModified: now,
    changeFrequency: r.changeFrequency,
    priority: r.priority,
  }));

  const posts = BLOG_POSTS.map((post) => ({
    url: `${SITE.url}/blogs/${post.slug}`,
    lastModified: new Date(post.publishedAt),
    changeFrequency: "monthly" as const,
    priority: 0.75,
  }));

  return [...pages, ...posts];
}
