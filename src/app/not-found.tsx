import Link from "next/link";
import { ArrowRight, Home } from "lucide-react";
import { buildPageMetadata } from "@/lib/seo";

export const metadata = buildPageMetadata({
  title: "Page Not Found",
  description: "The requested page could not be found on Ayat Online Quran Academy.",
  path: "/404",
  noIndex: true,
});

export default function NotFound() {
  return (
    <section className="py-20 lg:py-28 bg-[var(--bg-limestone)]">
      <div className="max-w-xl mx-auto px-4 sm:px-6 text-center space-y-6 rounded-2xl bg-[var(--bg-alabaster)] border border-[var(--border-hairline)] p-8 sm:p-12 shadow-sm">
        <div className="font-display font-bold text-5xl text-[var(--bg-emerald)] tabular-nums">
          404
        </div>
        <h1 className="font-display font-bold text-2xl sm:text-3xl text-[var(--bg-lapis)]">
          Page Not Found
        </h1>
        <p className="text-[var(--ink-secondary)] leading-relaxed">
          The page you are looking for may have moved. Explore our online Quran courses, monthly
          packages, or book your free trial class below.
        </p>
        <div className="flex flex-wrap items-center justify-center gap-3 pt-2">
          <Link
            href="/"
            className="inline-flex items-center gap-2 px-5 py-3 rounded-lg bg-[var(--bg-lapis)] text-white text-sm font-semibold hover:bg-[var(--bg-lapis-deep)] transition-colors"
          >
            <Home className="w-4 h-4" />
            <span>Back to Home</span>
          </Link>
          <Link
            href="/free-trial"
            className="inline-flex items-center gap-2 px-5 py-3 rounded-lg bg-[var(--bg-emerald)] text-white text-sm font-semibold hover:bg-[#0d3b2f] transition-colors"
          >
            <span>Book Free Trial</span>
            <ArrowRight className="w-4 h-4" />
          </Link>
        </div>
      </div>
    </section>
  );
}
