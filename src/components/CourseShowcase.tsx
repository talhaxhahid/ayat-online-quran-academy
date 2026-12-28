"use client";

import { useState, useRef } from "react";
import Link from "next/link";
import Image from "next/image";
import { ChevronLeft, ChevronRight, ArrowRight } from "lucide-react";
import { CurvyHighlight } from "@/components/CurvyHighlight";
import { COURSES, COURSE_PILLARS } from "@/data/courses";

export function CourseShowcase() {
  const [activeTab, setActiveTab] = useState<string>("all");
  const trackRef = useRef<HTMLDivElement>(null);

  const filtered =
    activeTab === "all"
      ? COURSES
      : COURSES.filter((course) => course.category === activeTab);

  const scrollByCard = (dir: "left" | "right") => {
    if (!trackRef.current) return;
    const offset = dir === "left" ? -360 : 360;
    trackRef.current.scrollBy({ left: offset, behavior: "smooth" });
  };

  return (
    <section className="py-16 lg:py-24 bg-[var(--bg-limestone)] bg-mashrabiya-light border-b border-[var(--border-hairline)]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-10">
          <div className="max-w-2xl space-y-3">
            <h2 className="font-display font-bold text-3xl sm:text-4xl text-[var(--bg-lapis)]">
              Explore Our{" "}
              <CurvyHighlight variant="emerald">Online Courses</CurvyHighlight>
            </h2>
            <p className="text-[var(--ink-secondary)] text-base sm:text-lg">
              Personalized 1-on-1 programs across Quran recitation, Tajweed, Hifz, Islamic Studies,
              heritage languages, and school tutoring.
            </p>
          </div>

          <div className="flex items-center gap-2 shrink-0">
            <button
              type="button"
              onClick={() => scrollByCard("left")}
              aria-label="Scroll courses left"
              className="p-2.5 rounded-lg border border-[var(--border-hairline)] bg-[var(--bg-alabaster)] text-[var(--bg-lapis)] hover:border-[var(--bg-lapis)] transition-colors"
            >
              <ChevronLeft className="w-5 h-5" />
            </button>
            <button
              type="button"
              onClick={() => scrollByCard("right")}
              aria-label="Scroll courses right"
              className="p-2.5 rounded-lg border border-[var(--border-hairline)] bg-[var(--bg-alabaster)] text-[var(--bg-lapis)] hover:border-[var(--bg-lapis)] transition-colors"
            >
              <ChevronRight className="w-5 h-5" />
            </button>
          </div>
        </div>

        {/* Category filter tabs (horizontally scrollable on mobile, wrapping on larger screens) */}
        <div
          className="flex items-center gap-2 mb-8 overflow-x-auto no-scrollbar pb-1 sm:flex-wrap"
          role="tablist"
          aria-label="Course categories"
        >
          <button
            type="button"
            role="tab"
            aria-selected={activeTab === "all"}
            onClick={() => setActiveTab("all")}
            className={`shrink-0 whitespace-nowrap px-4 py-2 rounded-lg text-sm font-semibold transition-colors ${
              activeTab === "all"
                ? "bg-[var(--bg-lapis)] text-white"
                : "bg-[var(--bg-alabaster)] text-[var(--ink-primary)] border border-[var(--border-hairline)] hover:border-[var(--bg-lapis)]"
            }`}
          >
            All Courses ({COURSES.length})
          </button>
          {COURSE_PILLARS.map((pillar) => (
            <button
              key={pillar.key}
              type="button"
              role="tab"
              aria-selected={activeTab === pillar.key}
              onClick={() => setActiveTab(pillar.key)}
              className={`shrink-0 whitespace-nowrap px-4 py-2 rounded-lg text-sm font-semibold transition-colors ${
                activeTab === pillar.key
                  ? "bg-[var(--bg-lapis)] text-white"
                  : "bg-[var(--bg-alabaster)] text-[var(--ink-primary)] border border-[var(--border-hairline)] hover:border-[var(--bg-lapis)]"
              }`}
            >
              {pillar.label}
            </button>
          ))}
        </div>

        {/* Horizontal Carousel (72vw on mobile so the next card clearly peeks) */}
        <div
          ref={trackRef}
          className="flex gap-4 sm:gap-6 overflow-x-auto snap-x snap-mandatory no-scrollbar pb-4"
        >
          {filtered.map((course) => (
            <article
              key={course.id}
              className="snap-start shrink-0 w-[72vw] sm:w-[340px] lg:w-[360px] flex flex-col rounded-2xl bg-[var(--bg-alabaster)] border border-[var(--border-hairline)] overflow-hidden shadow-sm hover:shadow-md transition-shadow"
            >
              <div className="relative aspect-[16/10] w-full bg-[var(--bg-lapis)]">
                <Image
                  src={course.image}
                  alt={course.alt}
                  fill
                  sizes="(max-width: 640px) 85vw, 360px"
                  className="object-cover"
                />
              </div>
              <div className="p-6 flex-1 flex flex-col justify-between gap-4">
                <div className="space-y-2.5">
                  <div className="flex items-center justify-between gap-2 text-xs font-semibold text-[var(--bg-emerald)]">
                    <span>{course.categoryLabel}</span>
                    <span className="text-[var(--ink-secondary)]">{course.level}</span>
                  </div>
                  <h3 className="font-display font-bold text-xl text-[var(--bg-lapis)] leading-snug">
                    {course.title}
                  </h3>
                  <p className="text-sm text-[var(--ink-secondary)] leading-relaxed">
                    {course.shortDescription}
                  </p>
                </div>

                <div className="pt-4 border-t border-[var(--border-hairline)] flex items-center justify-between gap-3">
                  <Link
                    href={`${course.categoryHref}#${course.id}`}
                    className="inline-flex items-center gap-1.5 text-sm font-semibold text-[var(--bg-lapis)] hover:text-[var(--bg-emerald)] transition-colors"
                  >
                    <span>Course Details</span>
                    <ArrowRight className="w-4 h-4" />
                  </Link>
                  <Link
                    href={`/free-trial?course=${encodeURIComponent(course.title)}`}
                    className="px-3.5 py-2 rounded-lg bg-[var(--bg-emerald)] text-white text-xs font-semibold hover:bg-[#0d3b2f] transition-colors"
                  >
                    Start Trial
                  </Link>
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
