"use client";

import { useState } from "react";
import Image from "next/image";
import { ChevronLeft, ChevronRight, Quote } from "lucide-react";
import { CurvyHighlight } from "@/components/CurvyHighlight";
import { TESTIMONIALS } from "@/data/testimonials";

export function TestimonialsCarousel() {
  const [active, setActive] = useState(0);

  const prev = () => setActive((i) => (i - 1 + TESTIMONIALS.length) % TESTIMONIALS.length);
  const next = () => setActive((i) => (i + 1) % TESTIMONIALS.length);

  return (
    <section className="py-16 lg:py-24 bg-[var(--bg-lapis)] text-[var(--ink-on-dark)] bg-mashrabiya border-b border-[var(--border-hairline-dark)]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
          <div className="max-w-2xl space-y-3">
            <h2 className="font-display font-bold text-3xl sm:text-4xl text-white">
              What{" "}
              <CurvyHighlight variant="gold" className="text-[var(--accent-brass-light)]">
                Families &amp; Students
              </CurvyHighlight>{" "}
              Say
            </h2>
            <p className="text-[var(--ink-muted-dark)] text-base sm:text-lg">
              Trusted by parents and adult learners across the United Kingdom, United States,
              Canada, Australia, and the UAE.
            </p>
          </div>
          <div className="flex items-center gap-2 shrink-0">
            <button
              type="button"
              onClick={prev}
              aria-label="Previous testimonial"
              className="p-2.5 rounded-lg border border-[var(--border-hairline-dark)] text-white hover:border-[var(--accent-brass-light)] transition-colors"
            >
              <ChevronLeft className="w-5 h-5" />
            </button>
            <button
              type="button"
              onClick={next}
              aria-label="Next testimonial"
              className="p-2.5 rounded-lg border border-[var(--border-hairline-dark)] text-white hover:border-[var(--accent-brass-light)] transition-colors"
            >
              <ChevronRight className="w-5 h-5" />
            </button>
          </div>
        </div>

        {/* Featured Testimonial (all reviews kept in SSR DOM for SEO/GEO) + Selector Strip */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
          <div className="lg:col-span-7 rounded-2xl bg-[var(--bg-lapis-deep)] border border-[var(--border-hairline-dark)] p-8 sm:p-10 flex flex-col justify-between gap-8">
            <Quote className="w-9 h-9 text-[var(--accent-brass-light)]" />
            {TESTIMONIALS.map((item, idx) => (
              <div
                key={item.name}
                className={idx === active ? "space-y-8" : "sr-only"}
                aria-hidden={idx !== active}
              >
                <blockquote className="text-xl sm:text-2xl font-display text-white leading-relaxed">
                  &ldquo;{item.quote}&rdquo;
                </blockquote>
                <div className="flex items-center gap-4 pt-4 border-t border-[var(--border-hairline-dark)]">
                  <div className="relative w-14 h-14 rounded-full overflow-hidden border border-[var(--accent-brass-light)] shrink-0">
                    <Image
                      src={item.avatar}
                      alt={`${item.name} — ${item.role} in ${item.location}`}
                      fill
                      sizes="56px"
                      className="object-cover"
                    />
                  </div>
                  <div>
                    <div className="font-display font-bold text-lg text-white">{item.name}</div>
                    <div className="text-sm text-[var(--ink-muted-dark)]">
                      {item.role} · {item.location}
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>

          <div className="lg:col-span-5 flex flex-col gap-3">
            {TESTIMONIALS.map((t, idx) => (
              <button
                key={t.name}
                type="button"
                onClick={() => setActive(idx)}
                className={`text-left p-4 rounded-xl border transition-colors flex items-center gap-4 ${
                  idx === active
                    ? "bg-[var(--bg-emerald)]/30 border-[var(--accent-brass-light)]"
                    : "bg-[var(--bg-lapis-deep)]/60 border-[var(--border-hairline-dark)] hover:border-white/30"
                }`}
              >
                <div className="relative w-11 h-11 rounded-full overflow-hidden shrink-0">
                  <Image
                    src={t.avatar}
                    alt={t.name}
                    fill
                    sizes="44px"
                    className="object-cover"
                  />
                </div>
                <div className="min-w-0">
                  <div className="font-display font-semibold text-sm text-white truncate">
                    {t.name}
                  </div>
                  <div className="text-xs text-[var(--ink-muted-dark)] truncate">
                    {t.role} · {t.location}
                  </div>
                </div>
              </button>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
