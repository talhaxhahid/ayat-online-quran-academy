import Link from "next/link";
import { CheckCircle2, MessageCircle, ArrowRight } from "lucide-react";
import { SITE } from "@/data/site";
import { buildPageMetadata } from "@/lib/seo";

export const metadata = buildPageMetadata({
  title: "Thank You for Your Submission",
  description: "Your request has been received by Ayat Online Quran Academy.",
  path: "/thank-you",
  noIndex: true,
});

export default async function ThankYouPage({
  searchParams,
}: {
  searchParams: Promise<{ wa?: string }>;
}) {
  const params = await searchParams;
  const waHref = params?.wa && params.wa.startsWith("https://wa.me/")
    ? params.wa
    : SITE.whatsappUrl;

  return (
    <section className="py-20 lg:py-28 bg-[var(--bg-limestone)]">
      <div className="max-w-xl mx-auto px-4 sm:px-6 text-center space-y-6 rounded-2xl bg-[var(--bg-alabaster)] border border-[var(--border-hairline)] p-8 sm:p-12 shadow-sm">
        <div className="w-14 h-14 rounded-full bg-[var(--bg-emerald)]/15 text-[var(--bg-emerald)] flex items-center justify-center mx-auto">
          <CheckCircle2 className="w-8 h-8" />
        </div>
        <h1 className="font-display font-bold text-3xl text-[var(--bg-lapis)]">
          Thank You for Your Submission!
        </h1>
        <p className="text-[var(--ink-secondary)] leading-relaxed">
          JazakAllahu Khayran! Our academic coordinator has received your details and will reach
          out shortly to confirm your preferred class timing.
        </p>

        <div className="flex flex-col sm:flex-row items-center justify-center gap-3 pt-2">
          <a
            href={waHref}
            target="_blank"
            rel="noopener noreferrer"
            className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-5 py-3 rounded-lg bg-[#15803d] text-white font-semibold text-sm hover:bg-[#166534] transition-colors"
          >
            <MessageCircle className="w-4 h-4" />
            <span>Continue on WhatsApp</span>
          </a>
          <Link
            href="/"
            className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-5 py-3 rounded-lg border border-[var(--bg-lapis)] text-[var(--bg-lapis)] font-semibold text-sm hover:bg-[var(--bg-lapis)] hover:text-white transition-colors"
          >
            <span>Return Home</span>
            <ArrowRight className="w-4 h-4" />
          </Link>
        </div>
      </div>
    </section>
  );
}
