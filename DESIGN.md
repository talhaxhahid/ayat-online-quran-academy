# Design System — Ayat Online Quran Academy

## Visual World

**Architectural Mashrabiya & Courtyard Light** — A contemporary classical learning sanctuary pairing deep midnight lapis, warm limestone, courtyard emerald, and antique brass with crisp 1px architectural hairlines and subtle geometric lattice patterns.

## Color Tokens

- `--bg-limestone`: `#F6F2EA` (primary page canvas)
- `--bg-alabaster`: `#FBF9F4` (elevated surface & card ground)
- `--bg-lapis`: `#0F1D2B` (hero, navigation utility bar, testimonials, footer)
- `--bg-lapis-deep`: `#09131D` (dark card & carousel controls)
- `--bg-emerald`: `#124E3F` (primary conversion CTAs & active accents)
- `--accent-brass`: `#B8860B` / `--accent-brass-light`: `#D4A63A` (focus rings, architectural highlights, badges)
- `--ink-primary`: `#141D26` (body headings & primary text)
- `--ink-secondary`: `#3F4E5E` (supporting copy)

## Typography

- **Display**: `Bricolage Grotesque` (`--font-bricolage`), tight architectural tracking (`-0.025em`)
- **Body**: `Manrope` (`--font-manrope`), `1.65` line-height
- **Arabic Script**: `Amiri` (`--font-amiri`) for authentic Quranic & Hadith citations
- **Tabular Data**: `.tabular-nums` applied to pricing, phone numbers, IBAN/account numbers, and step counters

## Interactive Patterns

- **Hero Carousel** (`HeroCarousel.tsx`): Auto-advancing + manual prev/next/dot controls showcasing live 1-on-1 Quran, Islamic Studies, and Hifz/Arabic sessions.
- **Dual-Track Marquee** (`MarqueeBand.tsx`): Continuous hardware-accelerated CSS marquee pausing on hover and honoring `prefers-reduced-motion`.
- **Course Showcase** (`CourseShowcase.tsx`): Category filter tabs + horizontal snap-scroll carousel across all 17 courses.
- **Testimonials Carousel** (`TestimonialsCarousel.tsx`): Interactive family & adult student review switcher with verified avatars.
- **FAQ Accordion** (`FaqAccordion.tsx`): Accessible `aria-expanded` accordion synced with `FAQPage` JSON-LD.

## Browser Surfaces

Custom `::selection`, themed scrollbars, `:focus-visible` brass outline, and `tabular-nums` are configured in `src/app/globals.css`.
