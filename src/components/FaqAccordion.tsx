"use client";

import { useState } from "react";
import { ChevronDown } from "lucide-react";
import type { FaqItem } from "@/data/faqs";

export function FaqAccordion({ items }: { items: FaqItem[] }) {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  return (
    <div className="divide-y divide-[var(--border-hairline)] rounded-2xl border border-[var(--border-hairline)] bg-[var(--bg-alabaster)]">
      {items.map((faq, idx) => {
        const isOpen = openIndex === idx;
        return (
          <div key={faq.question} className="p-5 sm:p-6">
            <h3 className="font-display font-semibold text-base sm:text-lg text-[var(--bg-lapis)]">
              <button
                type="button"
                onClick={() => setOpenIndex(isOpen ? null : idx)}
                aria-expanded={isOpen}
                className="w-full flex items-center justify-between gap-4 text-left"
              >
                <span>{faq.question}</span>
                <ChevronDown
                  className={`w-5 h-5 text-[var(--bg-emerald)] shrink-0 transition-transform duration-200 ${
                    isOpen ? "rotate-180" : ""
                  }`}
                />
              </button>
            </h3>
            <p
              className={`mt-3 text-sm sm:text-base text-[var(--ink-secondary)] leading-relaxed pr-8 ${
                isOpen ? "block" : "hidden"
              }`}
            >
              {faq.answer}
            </p>
          </div>
        );
      })}
    </div>
  );
}
