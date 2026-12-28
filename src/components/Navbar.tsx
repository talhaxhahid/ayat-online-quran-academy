"use client";

import { useState, useEffect, useRef } from "react";
import Link from "next/link";
import Image from "next/image";
import { usePathname } from "next/navigation";
import {
  Menu,
  X,
  PhoneCall,
  Mail,
  Clock,
  ArrowRight,
  ChevronDown,
  MessageCircle,
} from "lucide-react";
import { FaFacebookF, FaInstagram, FaLinkedinIn, FaXTwitter } from "react-icons/fa6";
import { SITE } from "@/data/site";

export function Navbar() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [servicesOpen, setServicesOpen] = useState(false);
  const [mobileServicesOpen, setMobileServicesOpen] = useState(true);
  const dropdownRef = useRef<HTMLDivElement>(null);
  const pathname = usePathname();

  const isServiceActive = SITE.serviceLinks.some((s) => pathname === s.href);

  // Close desktop dropdown on outside click or Escape
  useEffect(() => {
    const handleClickOutside = (e: MouseEvent) => {
      if (dropdownRef.current && !dropdownRef.current.contains(e.target as Node)) {
        setServicesOpen(false);
      }
    };
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setServicesOpen(false);
        setMobileOpen(false);
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    document.addEventListener("keydown", handleKeyDown);
    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
      document.removeEventListener("keydown", handleKeyDown);
    };
  }, []);

  // Lock body scroll when mobile sidebar is open
  useEffect(() => {
    document.body.style.overflow = mobileOpen ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [mobileOpen]);

  return (
    <>
      <header className="sticky top-0 z-40 w-full bg-[var(--bg-alabaster)]/95 backdrop-blur-md border-b border-[var(--border-hairline)]">
        {/* Top utility bar */}
        <div className="bg-[var(--bg-lapis)] text-[var(--ink-on-dark)] text-xs py-2 px-4">
          <div className="max-w-7xl mx-auto flex flex-wrap items-center justify-between gap-2">
            <div className="flex flex-wrap items-center gap-4 sm:gap-6">
              <a
                href={SITE.whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 hover:text-[var(--accent-brass-light)] transition-colors"
              >
                <PhoneCall className="w-3.5 h-3.5 text-[var(--accent-brass-light)]" />
                <span className="tabular-nums">{SITE.whatsappDisplay}</span>
              </a>
              <a
                href={`mailto:${SITE.email}`}
                className="hidden sm:inline-flex items-center gap-1.5 hover:text-[var(--accent-brass-light)] transition-colors"
              >
                <Mail className="w-3.5 h-3.5 text-[var(--accent-brass-light)]" />
                <span>{SITE.email}</span>
              </a>
              <span className="hidden md:inline-flex items-center gap-1.5 text-[var(--ink-muted-dark)]">
                <Clock className="w-3.5 h-3.5 text-[var(--accent-brass-light)]" />
                <span>{SITE.availability}</span>
              </span>
            </div>
            <div className="flex items-center gap-4">
              <div className="hidden sm:flex items-center gap-2.5 pr-3 border-r border-[var(--border-hairline-dark)]">
                <a
                  href={SITE.social.facebook}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="Facebook"
                  className="hover:text-[var(--accent-brass-light)] transition-colors"
                >
                  <FaFacebookF className="w-3.5 h-3.5" />
                </a>
                <a
                  href={SITE.social.instagram}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="Instagram"
                  className="hover:text-[var(--accent-brass-light)] transition-colors"
                >
                  <FaInstagram className="w-3.5 h-3.5" />
                </a>
                <a
                  href={SITE.social.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="LinkedIn"
                  className="hover:text-[var(--accent-brass-light)] transition-colors"
                >
                  <FaLinkedinIn className="w-3.5 h-3.5" />
                </a>
                <a
                  href={SITE.social.x}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="X"
                  className="hover:text-[var(--accent-brass-light)] transition-colors"
                >
                  <FaXTwitter className="w-3.5 h-3.5" />
                </a>
              </div>
              <Link
                href="/faqs"
                className="hover:text-[var(--accent-brass-light)] transition-colors"
              >
                FAQs
              </Link>
              <Link
                href="/free-trial"
                className="font-semibold text-[var(--accent-brass-light)] hover:underline underline-offset-4"
              >
                Start Free Trial
              </Link>
            </div>
          </div>
        </div>

        {/* Main navigation */}
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-18 flex items-center justify-between gap-4">
          <Link href="/" className="flex items-center gap-3 shrink-0">
            <Image
              src={SITE.logo}
              alt="Ayat Online Quran Academy Logo"
              width={48}
              height={48}
              className="h-11 w-auto object-contain"
              priority
            />
            <div className="flex flex-col leading-tight">
              <span className="font-display font-bold text-base sm:text-lg text-[var(--bg-lapis)] whitespace-nowrap">
                Ayat Academy
              </span>
              <span className="text-[11px] text-[var(--ink-secondary)] whitespace-nowrap">
                Online Quran &amp; Islamic Studies
              </span>
            </div>
          </Link>

          <nav aria-label="Primary Navigation" className="hidden lg:flex items-center gap-1">
            <Link
              href="/"
              className={`px-3.5 py-2 rounded-md text-sm font-medium whitespace-nowrap transition-colors ${
                pathname === "/"
                  ? "bg-[var(--bg-lapis)] text-[var(--ink-on-dark)]"
                  : "text-[var(--ink-primary)] hover:bg-[var(--bg-lapis)]/8"
              }`}
            >
              Home
            </Link>

            {/* Services Dropdown */}
            <div
              ref={dropdownRef}
              className="relative"
              onMouseEnter={() => setServicesOpen(true)}
              onMouseLeave={() => setServicesOpen(false)}
            >
              <button
                type="button"
                onClick={() => setServicesOpen((prev) => !prev)}
                aria-expanded={servicesOpen}
                aria-haspopup="true"
                className={`inline-flex items-center gap-1.5 px-3.5 py-2 rounded-md text-sm font-medium whitespace-nowrap transition-colors ${
                  isServiceActive
                    ? "bg-[var(--bg-lapis)] text-[var(--ink-on-dark)]"
                    : "text-[var(--ink-primary)] hover:bg-[var(--bg-lapis)]/8"
                }`}
              >
                <span>Services</span>
                <ChevronDown
                  className={`w-4 h-4 transition-transform duration-150 ${
                    servicesOpen ? "rotate-180" : ""
                  }`}
                />
              </button>

              {servicesOpen && (
                <div className="absolute left-0 top-full pt-2 w-72 z-50">
                  <div className="rounded-xl bg-[var(--bg-alabaster)] border border-[var(--border-hairline)] shadow-xl p-2 space-y-1">
                    {SITE.serviceLinks.map((service) => {
                      const active = pathname === service.href;
                      return (
                        <Link
                          key={service.href}
                          href={service.href}
                          onClick={() => setServicesOpen(false)}
                          className={`block px-3.5 py-2.5 rounded-lg transition-colors ${
                            active
                              ? "bg-[var(--bg-lapis)] text-white"
                              : "hover:bg-[var(--bg-limestone)] text-[var(--ink-primary)]"
                          }`}
                        >
                          <div className="font-display font-semibold text-sm">{service.label}</div>
                          <div
                            className={`text-xs mt-0.5 ${
                              active ? "text-[var(--ink-muted-dark)]" : "text-[var(--ink-secondary)]"
                            }`}
                          >
                            {service.description}
                          </div>
                        </Link>
                      );
                    })}
                  </div>
                </div>
              )}
            </div>

            {SITE.navLinks
              .filter((item) => item.href !== "/")
              .map((item) => {
                const active = pathname === item.href;
                return (
                  <Link
                    key={item.href}
                    href={item.href}
                    className={`px-3.5 py-2 rounded-md text-sm font-medium whitespace-nowrap transition-colors ${
                      active
                        ? "bg-[var(--bg-lapis)] text-[var(--ink-on-dark)]"
                        : "text-[var(--ink-primary)] hover:bg-[var(--bg-lapis)]/8"
                    }`}
                  >
                    {item.label}
                  </Link>
                );
              })}
          </nav>

          <div className="hidden lg:flex items-center gap-3 shrink-0">
            <Link
              href="/free-trial"
              className="inline-flex items-center gap-2 px-4 py-2.5 rounded-lg bg-[var(--bg-emerald)] text-white text-sm font-semibold whitespace-nowrap hover:bg-[#0d3b2f] transition-colors shadow-sm"
            >
              <span>Book Free Trial</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>

          <button
            type="button"
            onClick={() => setMobileOpen(true)}
            className="lg:hidden p-2 rounded-lg border border-[var(--border-hairline)] text-[var(--ink-primary)] hover:bg-black/5"
            aria-expanded={mobileOpen}
            aria-label="Open navigation sidebar"
          >
            <Menu className="w-5 h-5" />
          </button>
        </div>
      </header>

      {/* Mobile Slide-Over Sidebar Drawer */}
      {mobileOpen && (
        <div className="fixed inset-0 z-50 lg:hidden" role="dialog" aria-modal="true" aria-label="Mobile navigation">
          {/* Backdrop */}
          <div
            className="fixed inset-0 bg-[#09131d]/65 backdrop-blur-xs"
            onClick={() => setMobileOpen(false)}
          />

          {/* Sidebar Panel */}
          <aside className="fixed inset-y-0 right-0 w-[85vw] max-w-sm bg-[var(--bg-alabaster)] border-l border-[var(--border-hairline)] shadow-2xl flex flex-col justify-between overflow-y-auto">
            <div>
              {/* Sidebar Header */}
              <div className="flex items-center justify-between px-5 py-4 border-b border-[var(--border-hairline)] bg-[var(--bg-lapis)] text-white">
                <Link
                  href="/"
                  onClick={() => setMobileOpen(false)}
                  className="flex items-center gap-2.5"
                >
                  <Image
                    src={SITE.logo}
                    alt="Ayat Academy"
                    width={36}
                    height={36}
                    className="h-9 w-auto object-contain bg-white rounded-md p-0.5"
                  />
                  <span className="font-display font-bold text-base">Ayat Academy</span>
                </Link>
                <button
                  type="button"
                  onClick={() => setMobileOpen(false)}
                  aria-label="Close navigation sidebar"
                  className="p-2 rounded-lg border border-[var(--border-hairline-dark)] text-white hover:bg-white/10"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>

              {/* Sidebar Links */}
              <nav aria-label="Mobile Navigation" className="p-4 space-y-1">
                <Link
                  href="/"
                  onClick={() => setMobileOpen(false)}
                  className={`block px-3.5 py-2.5 rounded-lg text-sm font-semibold ${
                    pathname === "/"
                      ? "bg-[var(--bg-lapis)] text-white"
                      : "text-[var(--ink-primary)] hover:bg-[var(--bg-limestone)]"
                  }`}
                >
                  Home
                </Link>

                {/* Collapsible Services Group */}
                <div className="rounded-lg border border-[var(--border-hairline)] bg-[var(--bg-limestone)]/60 overflow-hidden">
                  <button
                    type="button"
                    onClick={() => setMobileServicesOpen((prev) => !prev)}
                    aria-expanded={mobileServicesOpen}
                    className="w-full flex items-center justify-between px-3.5 py-2.5 text-sm font-semibold text-[var(--bg-lapis)]"
                  >
                    <span>Services</span>
                    <ChevronDown
                      className={`w-4 h-4 transition-transform ${
                        mobileServicesOpen ? "rotate-180" : ""
                      }`}
                    />
                  </button>
                  {mobileServicesOpen && (
                    <div className="px-2 pb-2 space-y-1">
                      {SITE.serviceLinks.map((service) => {
                        const active = pathname === service.href;
                        return (
                          <Link
                            key={service.href}
                            href={service.href}
                            onClick={() => setMobileOpen(false)}
                            className={`block px-3 py-2 rounded-md text-sm ${
                              active
                                ? "bg-[var(--bg-emerald)] text-white font-semibold"
                                : "text-[var(--ink-primary)] hover:bg-white"
                            }`}
                          >
                            {service.label}
                          </Link>
                        );
                      })}
                    </div>
                  )}
                </div>

                {SITE.navLinks
                  .filter((item) => item.href !== "/")
                  .map((item) => {
                    const active = pathname === item.href;
                    return (
                      <Link
                        key={item.href}
                        href={item.href}
                        onClick={() => setMobileOpen(false)}
                        className={`block px-3.5 py-2.5 rounded-lg text-sm font-semibold ${
                          active
                            ? "bg-[var(--bg-lapis)] text-white"
                            : "text-[var(--ink-primary)] hover:bg-[var(--bg-limestone)]"
                        }`}
                      >
                        {item.label}
                      </Link>
                    );
                  })}

                <Link
                  href="/faqs"
                  onClick={() => setMobileOpen(false)}
                  className={`block px-3.5 py-2.5 rounded-lg text-sm font-semibold ${
                    pathname === "/faqs"
                      ? "bg-[var(--bg-lapis)] text-white"
                      : "text-[var(--ink-primary)] hover:bg-[var(--bg-limestone)]"
                  }`}
                >
                  FAQs
                </Link>
              </nav>
            </div>

            {/* Sidebar Footer CTAs */}
            <div className="p-4 border-t border-[var(--border-hairline)] bg-[var(--bg-limestone)] space-y-2.5">
              <Link
                href="/free-trial"
                onClick={() => setMobileOpen(false)}
                className="w-full inline-flex items-center justify-center gap-2 px-4 py-3 rounded-lg bg-[var(--bg-emerald)] text-white text-sm font-semibold"
              >
                <span>Book Free Trial Class</span>
                <ArrowRight className="w-4 h-4" />
              </Link>
              <a
                href={SITE.whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-lg border border-[var(--bg-lapis)] text-[var(--bg-lapis)] text-sm font-semibold"
              >
                <MessageCircle className="w-4 h-4" />
                <span>WhatsApp {SITE.whatsappDisplay}</span>
              </a>
            </div>
          </aside>
        </div>
      )}
    </>
  );
}
