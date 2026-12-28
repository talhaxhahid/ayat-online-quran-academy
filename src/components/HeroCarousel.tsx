"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import Image from "next/image";
import { ChevronLeft, ChevronRight, ArrowRight, MessageCircle, ShieldCheck } from "lucide-react";
import { CurvyHighlight } from "@/components/CurvyHighlight";
import { SITE } from "@/data/site";

const SLIDES = [
  {
    image: "/images/hero-1.webp",
    alt: "Student learning Quran online 1-on-1 with a qualified tutor at Ayat Academy",
    caption: "1-on-1 Live Quran & Tajweed Classes",
    subcaption: "Patient male & female tutors tailored to your pace",
  },
  {
    image: "/images/hero-2.webp",
    alt: "Muslim child learning Namaz, Wuzu, and Islamic Studies online",
    caption: "Step-by-Step Namaz, Wuzu & Islamic Studies",
    subcaption: "Practical worship, Masnoon Duas & character building",
  },
  {
    image: "/images/hero-3.webp",
    alt: "Online Hifz, Quranic Arabic, and School Tutoring sessions from home",
    caption: "Hifz, Arabic Language & School Tutoring",
    subcaption: "24/7 flexible scheduling across UK, USA, Canada, Australia & Gulf",
  },
];

export function HeroCarousel() {
  const [index, setIndex] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setIndex((prev) => (prev + 1) % SLIDES.length);
    }, 5500);
    return () => clearInterval(timer);
  }, []);

  const prev = () => setIndex((i) => (i - 1 + SLIDES.length) % SLIDES.length);
  const next = () => setIndex((i) => (i + 1) % SLIDES.length);

  return (
    <section className="relative bg-[var(--bg-lapis)] text-[var(--ink-on-dark)] bg-mashrabiya border-b border-[var(--border-hairline-dark)] overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 lg:py-20">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
          {/* Left Copy Column */}
          <div className="lg:col-span-6 space-y-6">
            <h1 className="font-display font-bold text-4xl sm:text-5xl lg:text-[3.4rem] leading-[1.08] text-white text-balance">
              Online Quran Classes with Qualified{" "}
              <CurvyHighlight variant="gold" className="text-[var(--accent-brass-light)]">
                Male &amp; Female
              </CurvyHighlight>{" "}
              <span className="text-[var(--accent-brass-light)]">Tutors</span>
            </h1>

            <p className="text-base sm:text-lg text-[var(--ink-muted-dark)] max-w-xl leading-relaxed">
              Learn Noorani Qaida, Quran Reading with Tajweed, Hifz, Tafseer, Islamic Studies, and
              Arabic in live 1-on-1 classes from the comfort of your home—on your family&apos;s
              schedule.
            </p>

            <div className="flex flex-nowrap sm:flex-wrap items-center gap-2.5 sm:gap-3.5 pt-1">
              <Link
                href="/free-trial"
                className="inline-flex items-center justify-center gap-2 px-4 py-3 sm:px-6 sm:py-3.5 rounded-lg bg-[var(--bg-emerald)] text-white font-semibold text-sm sm:text-base whitespace-nowrap hover:bg-[#176350] transition-colors shadow-md"
              >
                <span className="sm:hidden">Book Free Trial</span>
                <span className="hidden sm:inline">Book Your Free Trial</span>
                <ArrowRight className="w-4 h-4 shrink-0" />
              </Link>
              <a
                href={SITE.whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2 px-4 py-3 sm:px-5 sm:py-3.5 rounded-lg border border-[var(--accent-brass-light)] text-[var(--accent-brass-light)] font-semibold text-sm sm:text-base whitespace-nowrap hover:bg-[var(--accent-brass-light)] hover:text-[var(--bg-lapis)] transition-colors"
              >
                <MessageCircle className="w-4 h-4 shrink-0" />
                <span>WhatsApp</span>
                <span className="hidden sm:inline tabular-nums">{SITE.whatsappDisplay}</span>
              </a>
            </div>

            <div className="pt-4 border-t border-[var(--border-hairline-dark)] grid grid-cols-3 gap-4 text-xs sm:text-sm">
              <div className="flex items-start gap-2">
                <ShieldCheck className="w-4 h-4 text-[var(--accent-brass-light)] shrink-0 mt-0.5" />
                <span>100% Free Trial, No Card Required</span>
              </div>
              <div className="flex items-start gap-2">
                <ShieldCheck className="w-4 h-4 text-[var(--accent-brass-light)] shrink-0 mt-0.5" />
                <span>Male &amp; Female Certified Tutors</span>
              </div>
              <div className="flex items-start gap-2">
                <ShieldCheck className="w-4 h-4 text-[var(--accent-brass-light)] shrink-0 mt-0.5" />
                <span>24/7 Worldwide Timezones</span>
              </div>
            </div>
          </div>

          {/* Right Interactive Carousel */}
          <div className="lg:col-span-6">
            <div className="relative rounded-2xl overflow-hidden border border-[var(--border-hairline-dark)] bg-[var(--bg-lapis-deep)] shadow-2xl">
              <div className="relative aspect-[16/12] w-full">
                {SLIDES.map((slide, idx) => (
                  <div
                    key={slide.image}
                    className={`absolute inset-0 transition-opacity duration-500 ${
                      idx === index ? "opacity-100 z-10" : "opacity-0 z-0 pointer-events-none"
                    }`}
                  >
                    <Image
                      src={slide.image}
                      alt={slide.alt}
                      fill
                      priority={idx === 0}
                      fetchPriority={idx === 0 ? "high" : "low"}
                      loading={idx === 0 ? "eager" : "lazy"}
                      sizes="(max-width: 1024px) 100vw, 50vw"
                      className="object-cover"
                    />
                    <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-[#09131d]/95 via-[#09131d]/65 to-transparent p-5 sm:p-6">
                      <p className="font-display font-semibold text-lg text-white">
                        {slide.caption}
                      </p>
                      <p className="text-xs sm:text-sm text-[var(--ink-muted-dark)] mt-0.5">
                        {slide.subcaption}
                      </p>
                    </div>
                  </div>
                ))}
              </div>

              {/* Carousel Controls */}
              <div className="flex items-center justify-between px-4 py-3 bg-[var(--bg-lapis-deep)] border-t border-[var(--border-hairline-dark)]">
                <div className="flex items-center gap-2" role="tablist" aria-label="Hero slides">
                  {SLIDES.map((slide, idx) => (
                    <button
                      key={slide.caption}
                      type="button"
                      role="tab"
                      onClick={() => setIndex(idx)}
                      aria-label={`Show slide ${idx + 1}`}
                      aria-selected={idx === index}
                      className={`h-2 rounded-full transition-all ${
                        idx === index
                          ? "w-7 bg-[var(--accent-brass-light)]"
                          : "w-2 bg-white/30 hover:bg-white/50"
                      }`}
                    />
                  ))}
                </div>
                <div className="flex items-center gap-2">
                  <button
                    type="button"
                    onClick={prev}
                    aria-label="Previous slide"
                    className="p-1.5 rounded-md border border-[var(--border-hairline-dark)] text-white hover:border-[var(--accent-brass-light)] transition-colors"
                  >
                    <ChevronLeft className="w-4 h-4" />
                  </button>
                  <button
                    type="button"
                    onClick={next}
                    aria-label="Next slide"
                    className="p-1.5 rounded-md border border-[var(--border-hairline-dark)] text-white hover:border-[var(--accent-brass-light)] transition-colors"
                  >
                    <ChevronRight className="w-4 h-4" />
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
