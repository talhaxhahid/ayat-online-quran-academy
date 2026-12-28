"use client";

import { useEffect, useRef, useState, type ReactNode } from "react";

interface CurvyHighlightProps {
  children: ReactNode;
  variant?: "gold" | "emerald";
  className?: string;
}

export function CurvyHighlight({
  children,
  variant = "gold",
  className = "",
}: CurvyHighlightProps) {
  const ref = useRef<HTMLSpanElement>(null);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    const prefersReduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (prefersReduced) {
      setVisible(true);
      return;
    }

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setVisible(true);
          observer.disconnect();
        }
      },
      { threshold: 0.35, rootMargin: "0px 0px -40px 0px" }
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  const fill =
    variant === "gold" ? "var(--accent-brass-light)" : "var(--bg-emerald)";
  const tintBg =
    variant === "gold"
      ? "bg-[var(--accent-brass-light)]/16"
      : "bg-[var(--bg-emerald)]/12";

  return (
    <span
      ref={ref}
      className={`relative inline-block whitespace-nowrap px-1 -mx-1 pb-2 ${className}`}
    >
      {/* Subtle baseline tint that fades in on scroll */}
      <span
        aria-hidden="true"
        style={{
          transition: "opacity 500ms cubic-bezier(0.22, 1, 0.36, 1)",
          opacity: visible ? 1 : 0,
        }}
        className={`pointer-events-none absolute inset-x-0 bottom-1.5 h-[42%] rounded-sm ${tintBg}`}
      />
      <span className="relative z-10">{children}</span>
      {/* Animated tapered qalam reed-pen sweep that draws left-to-right on scroll */}
      <svg
        aria-hidden="true"
        viewBox="0 0 300 16"
        fill="none"
        preserveAspectRatio="none"
        style={{
          clipPath: visible ? "inset(0 0% 0 0)" : "inset(0 100% 0 0)",
          transition: "clip-path 750ms cubic-bezier(0.22, 1, 0.36, 1) 100ms",
        }}
        className="pointer-events-none absolute left-0 bottom-0 w-full h-[9px] sm:h-[11px]"
      >
        <path
          d="M2 11.5C68 3.5 162 2.2 296 7.5C298 7.6 298.5 9.2 296.5 9.6C174 7.8 78 9.2 4 14.2C1.8 14.5 0.5 12.1 2 11.5Z"
          fill={fill}
        />
      </svg>
    </span>
  );
}
