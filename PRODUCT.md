# Product

<!-- impeccable:product-schema 1 -->

## Platform

web

## Stack

Next.js (App Router, TypeScript, Tailwind CSS) deployed on Vercel / Node.js SSR, with dynamic metadata, `sitemap.ts`, `robots.ts`, JSON-LD structured data, and Next.js API routes + WhatsApp (`wa.me/923009109924`) fallback for Free Trial and Contact forms.

## Users

Global Muslim families (parents seeking structured, trustworthy 1-on-1 Quran and Islamic education for children) and adult learners / reverts across the UK, US, Canada, Australia, and Gulf countries, looking for qualified male and female tutors on flexible schedules from home.

## Product Purpose

Ayat Online Quran Academy delivers live, 1-on-1 online classes across four core pillars: Quran Courses (Noorani Qaida, Tajweed, Hifz, Tafseer, Qirat), Islamic Studies (Fiqh, Seerah, Hadith, Aqeedah, Namaz & Duas), Language Courses (Arabic, Urdu, English), and Online School Tutoring (Math, Science, Computer, Homework Support). Success means organic search visitors find the exact course or package they need and convert into Free Trial bookings or direct WhatsApp inquiries.

## Positioning

A single academy combining certified male & female Quran scholars, structured Islamic Studies, heritage languages (Arabic & Urdu), and academic school tutoring in 1-on-1 live sessions—backed by a risk-free Free Trial and transparent monthly family packages.

## Operating Context

Visitors arrive via Google search (high-intent queries like "online Quran classes", "learn Tajweed online", "online Hifz classes for kids"), evaluate tutor credibility and pricing transparency, and book a Free Trial or message on WhatsApp (`+92 300 9109924`) across time zones (UK, US, CA, AU, Gulf).

## Capabilities and Constraints

- Preserve all existing WordPress routes and SEO equity: `/`, `/quran-courses`, `/islamic-studies`, `/language-courses`, `/school-tutoring`, `/packages`, `/free-trial`, `/about-us`, `/contact-us`, `/faqs`, `/blogs`, `/blogs/[slug]` (plus 301 redirects from root-level WordPress post slugs), `/terms-policies`, `/thank-you`.
- Technical SEO requirements: semantic HTML5, single `<h1>` per page, clean heading hierarchy, `next/image` with descriptive `alt` text, `sitemap.xml`, `robots.txt`, canonical URLs, Open Graph / Twitter cards, and JSON-LD (`EducationalOrganization`, `Course`, `FAQPage`, `Article`, `BreadcrumbList`).
- Forms (`/free-trial`, `/contact-us`) submit to `/api/lead` (validated JSON) and offer one-click WhatsApp continuation (`https://wa.me/923009109924`) + redirect to `/thank-you`.

## Brand Commitments

- Name: Ayat Online Quran Academy (also referred to as Ayat Academy)
- Domain: `https://ayatonlinequranacademy.com`
- WhatsApp: `+92 300 9109924` (`https://wa.me/923009109924`)
- Social profiles: Facebook (`ayatonlinequranacademy1`), Instagram (`ayatonlinequranacademy`), LinkedIn (`ayat-online-quran-academy-88598a342`), X (`TaqiUsmani143`)
- Existing logo and photography from `ayatonlinequranacademy.com/wp-content/uploads/...` downloaded locally to `public/images/` for fast, reliable `next/image` optimization.

## Evidence on Hand

- 13 active WordPress pages + 4 published SEO blog articles scraped from `https://ayatonlinequranacademy.com`.
- Real logo (`image-5.png`), course imagery, Islamic studies imagery, and student/tutor photography available on the live WordPress media library.

## Product Principles

1. **Search-First Architecture**: Every route, heading, schema block, and internal link is engineered for organic search visibility and Core Web Vitals.
2. **Trust Through Clarity**: Parents and adult learners see real tutor qualifications, clear course curricula, transparent pricing, and a friction-free Free Trial.
3. **Global Accessibility**: Multi-timezone scheduling, male & female tutor choice, and instant WhatsApp support are surfaced without clutter.
4. **Authentic Heritage, Modern Execution**: Contemporary editorial craft (marquees, carousels, interactive curriculum tabs) grounded in classical Islamic learning—never generic SaaS templates.
