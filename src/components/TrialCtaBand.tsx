import Link from "next/link";
import { ArrowRight, MessageCircle } from "lucide-react";
import { SITE } from "@/data/site";

interface TrialCtaBandProps {
  title?: string;
  subtitle?: string;
}

export function TrialCtaBand({
  title = "Start Your Quran Learning Journey Today",
  subtitle = "Book a 100% free trial class to meet your qualified tutor, assess your level, and choose a schedule that fits your family.",
}: TrialCtaBandProps) {
  return (
    <section className="py-16 lg:py-20 bg-[var(--bg-emerald)] text-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col lg:flex-row items-start lg:items-center justify-between gap-8">
        <div className="max-w-2xl space-y-3">
          <h2 className="font-display font-bold text-3xl sm:text-4xl text-white leading-tight">
            {title}
          </h2>
          <p className="text-white/85 text-base sm:text-lg leading-relaxed">{subtitle}</p>
        </div>

        <div className="flex flex-wrap items-center gap-3.5 shrink-0">
          <Link
            href="/free-trial"
            className="inline-flex items-center gap-2 px-6 py-3.5 rounded-lg bg-[var(--bg-lapis)] text-white font-semibold text-base hover:bg-[var(--bg-lapis-deep)] transition-colors shadow-md"
          >
            <span>Book Free Trial Class</span>
            <ArrowRight className="w-4 h-4" />
          </Link>
          <a
            href={SITE.whatsappUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 px-5 py-3.5 rounded-lg bg-white text-[var(--bg-lapis)] font-semibold text-base hover:bg-[var(--bg-limestone)] transition-colors"
          >
            <MessageCircle className="w-4 h-4" />
            <span>WhatsApp Us</span>
          </a>
        </div>
      </div>
    </section>
  );
}
