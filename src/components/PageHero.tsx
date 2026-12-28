import Link from "next/link";
import { ChevronRight } from "lucide-react";

interface PageHeroProps {
  title: string;
  description: string;
  breadcrumbs: { label: string; href?: string }[];
}

export function PageHero({ title, description, breadcrumbs }: PageHeroProps) {
  return (
    <section className="bg-[var(--bg-lapis)] text-[var(--ink-on-dark)] bg-mashrabiya border-b border-[var(--border-hairline-dark)] py-14 lg:py-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-4">
        <nav aria-label="Breadcrumb" className="flex flex-wrap items-center gap-1.5 text-xs sm:text-sm text-[var(--ink-muted-dark)]">
          {breadcrumbs.map((crumb, idx) => (
            <span key={crumb.label} className="inline-flex items-center gap-1.5">
              {idx > 0 && <ChevronRight className="w-3.5 h-3.5 opacity-60" />}
              {crumb.href ? (
                <Link href={crumb.href} className="hover:text-[var(--accent-brass-light)] transition-colors">
                  {crumb.label}
                </Link>
              ) : (
                <span className="text-[var(--accent-brass-light)] font-medium">{crumb.label}</span>
              )}
            </span>
          ))}
        </nav>

        <h1 className="font-display font-bold text-3xl sm:text-5xl text-white max-w-3xl leading-tight">
          {title}
        </h1>
        <p className="text-base sm:text-lg text-[var(--ink-muted-dark)] max-w-2xl leading-relaxed">
          {description}
        </p>
      </div>
    </section>
  );
}
