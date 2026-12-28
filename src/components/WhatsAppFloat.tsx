import Image from "next/image";
import { FaWhatsapp } from "react-icons/fa6";
import { SITE } from "@/data/site";

export function WhatsAppFloat() {
  return (
    <div className="fixed bottom-4 left-1/2 -translate-x-1/2 z-50 max-w-[94vw]">
      <a
        href={SITE.whatsappUrl}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Chat with Muhammad Taqi on WhatsApp"
        className="group flex items-center gap-3 pl-2 pr-3.5 py-1.5 rounded-full bg-[var(--bg-lapis)]/95 backdrop-blur-md text-white border border-[var(--accent-brass-light)]/40 shadow-2xl hover:border-[var(--accent-brass-light)] transition-all hover:-translate-y-0.5"
      >
        {/* Circular Avatar with unclipped active indicator */}
        <div className="relative shrink-0">
          <div className="relative w-10 h-10 rounded-full overflow-hidden border-2 border-[var(--accent-brass-light)]">
            <Image
              src="/images/muhammad-taqi.webp"
              alt="Muhammad Taqi — Ayat Online Quran Academy"
              fill
              sizes="40px"
              className="object-cover"
            />
          </div>
          <span
            aria-hidden="true"
            className="absolute bottom-0 right-0 w-2 h-2 rounded-full bg-[#22c55e] ring-[1.5px] ring-[var(--bg-lapis)]"
          />
        </div>

        {/* Name */}
        <div className="flex flex-col leading-tight pr-1 whitespace-nowrap">
          <span className="font-display font-bold text-sm text-white">
            Muhammad Taqi
          </span>
          <span className="text-[11px] text-[var(--ink-muted-dark)]">
            Online 24/7
          </span>
        </div>

        {/* WhatsApp Pill */}
        <span className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-full bg-[#15803d] group-hover:bg-[#166534] text-white font-semibold text-xs sm:text-sm whitespace-nowrap transition-colors shadow-sm">
          <FaWhatsapp className="w-4 h-4 shrink-0" />
          <span>WhatsApp</span>
        </span>
      </a>
    </div>
  );
}
