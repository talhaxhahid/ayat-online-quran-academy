import Link from "next/link";
import Image from "next/image";
import { PhoneCall, Mail, MapPin, Clock, MessageCircle } from "lucide-react";
import { FaFacebookF, FaInstagram, FaLinkedinIn, FaXTwitter } from "react-icons/fa6";
import { SITE } from "@/data/site";

export function Footer() {
  return (
    <footer className="bg-[var(--bg-lapis)] text-[var(--ink-on-dark)] border-t border-[var(--border-hairline-dark)] bg-mashrabiya">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10">
          {/* Brand */}
          <div className="space-y-4">
            <Link href="/" className="inline-flex items-center gap-3">
              <Image
                src={SITE.logo}
                alt="Ayat Online Quran Academy"
                width={48}
                height={48}
                className="h-12 w-auto object-contain bg-white/95 rounded-lg p-1"
              />
              <div>
                <div className="font-display font-bold text-lg text-white">
                  Ayat Online Quran Academy
                </div>
                <div className="text-xs text-[var(--ink-muted-dark)]">
                  1-on-1 Live Quran Education
                </div>
              </div>
            </Link>
            <p className="text-sm text-[var(--ink-muted-dark)] leading-relaxed">
              Your trusted partner in learning the Holy Quran with qualified male and female
              teachers—offering personalized online classes for children and adults worldwide.
            </p>
            <div className="flex flex-wrap gap-2.5 pt-1">
              <a
                href={SITE.social.facebook}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Follow Ayat Online Quran Academy on Facebook"
                className="w-9 h-9 rounded-lg border border-[var(--border-hairline-dark)] inline-flex items-center justify-center text-[var(--ink-on-dark)] hover:border-[var(--accent-brass-light)] hover:text-[var(--accent-brass-light)] hover:bg-white/5 transition-colors"
              >
                <FaFacebookF className="w-4 h-4" />
              </a>
              <a
                href={SITE.social.instagram}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Follow Ayat Online Quran Academy on Instagram"
                className="w-9 h-9 rounded-lg border border-[var(--border-hairline-dark)] inline-flex items-center justify-center text-[var(--ink-on-dark)] hover:border-[var(--accent-brass-light)] hover:text-[var(--accent-brass-light)] hover:bg-white/5 transition-colors"
              >
                <FaInstagram className="w-4 h-4" />
              </a>
              <a
                href={SITE.social.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Connect with Ayat Online Quran Academy on LinkedIn"
                className="w-9 h-9 rounded-lg border border-[var(--border-hairline-dark)] inline-flex items-center justify-center text-[var(--ink-on-dark)] hover:border-[var(--accent-brass-light)] hover:text-[var(--accent-brass-light)] hover:bg-white/5 transition-colors"
              >
                <FaLinkedinIn className="w-4 h-4" />
              </a>
              <a
                href={SITE.social.x}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Follow Ayat Online Quran Academy on X"
                className="w-9 h-9 rounded-lg border border-[var(--border-hairline-dark)] inline-flex items-center justify-center text-[var(--ink-on-dark)] hover:border-[var(--accent-brass-light)] hover:text-[var(--accent-brass-light)] hover:bg-white/5 transition-colors"
              >
                <FaXTwitter className="w-4 h-4" />
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="font-display font-semibold text-base text-white mb-4">
              Quick Links
            </h3>
            <ul className="space-y-2.5 text-sm text-[var(--ink-muted-dark)]">
              {SITE.quickLinks.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="hover:text-[var(--accent-brass-light)] transition-colors"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Important Courses */}
          <div>
            <h3 className="font-display font-semibold text-base text-white mb-4">
              Popular Courses
            </h3>
            <ul className="space-y-2.5 text-sm text-[var(--ink-muted-dark)]">
              {SITE.importantCourses.map((course) => (
                <li key={course.label}>
                  <Link
                    href={course.href}
                    className="hover:text-[var(--accent-brass-light)] transition-colors"
                  >
                    {course.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact & Direct Trial */}
          <div className="space-y-4">
            <h3 className="font-display font-semibold text-base text-white">
              Contact &amp; Enrollment
            </h3>
            <ul className="space-y-3 text-sm text-[var(--ink-muted-dark)]">
              <li>
                <a
                  href={SITE.whatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2.5 hover:text-[var(--accent-brass-light)] transition-colors"
                >
                  <PhoneCall className="w-4 h-4 text-[var(--accent-brass-light)] shrink-0" />
                  <span className="tabular-nums">{SITE.whatsappDisplay}</span>
                </a>
              </li>
              <li>
                <a
                  href={`mailto:${SITE.email}`}
                  className="inline-flex items-center gap-2.5 hover:text-[var(--accent-brass-light)] transition-colors"
                >
                  <Mail className="w-4 h-4 text-[var(--accent-brass-light)] shrink-0" />
                  <span>{SITE.email}</span>
                </a>
              </li>
              <li className="inline-flex items-center gap-2.5">
                <MapPin className="w-4 h-4 text-[var(--accent-brass-light)] shrink-0" />
                <span>{SITE.location}</span>
              </li>
              <li className="inline-flex items-center gap-2.5">
                <Clock className="w-4 h-4 text-[var(--accent-brass-light)] shrink-0" />
                <span>{SITE.availability}</span>
              </li>
            </ul>
            <div className="pt-2 flex flex-col gap-2.5">
              <Link
                href="/free-trial"
                className="w-full text-center px-4 py-2.5 rounded-lg bg-[var(--bg-emerald)] text-white text-sm font-semibold hover:bg-[#176350] transition-colors"
              >
                Book Free Trial
              </Link>
              <a
                href={SITE.whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-lg border border-[var(--accent-brass-light)] text-[var(--accent-brass-light)] text-sm font-semibold hover:bg-[var(--accent-brass-light)] hover:text-[var(--bg-lapis)] transition-colors"
              >
                <MessageCircle className="w-4 h-4" />
                <span>Chat on WhatsApp</span>
              </a>
            </div>
          </div>
        </div>

        <div className="mt-12 pt-8 border-t border-[var(--border-hairline-dark)] flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-[var(--ink-muted-dark)]">
          <div className="flex flex-wrap items-center justify-center sm:justify-start gap-x-3 gap-y-1">
            <p>© {new Date().getFullYear()} Ayat Online Quran Academy. All rights reserved.</p>
            <span aria-hidden="true" className="hidden sm:inline opacity-50">
              ·
            </span>
            <p>
              Developed by{" "}
              <a
                href="https://pixelwebdevelopers.com"
                target="_blank"
                rel="noopener noreferrer"
                className="text-[var(--accent-brass-light)] hover:underline underline-offset-4 transition-colors"
              >
                Pixel Web Developers
              </a>
            </p>
          </div>
          <div className="flex items-center gap-6">
            <Link href="/terms-policies" className="hover:text-white transition-colors">
              Terms &amp; Policies
            </Link>
            <Link href="/sitemap.xml" className="hover:text-white transition-colors">
              Sitemap
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
