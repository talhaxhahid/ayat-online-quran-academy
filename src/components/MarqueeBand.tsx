const TRACK_TOP = [
  "Basic Noorani Qaida",
  "Quran Reading with Tajweed",
  "Quran Memorization (Hifz)",
  "Quran Translation & Tafseer",
  "Ijazah Program",
  "Complete Namaz & Wuzu",
  "40 Ahadith for Kids",
  "Seerat-un-Nabi Course",
  "Quranic Arabic & Grammar",
  "Urdu Speaking & Writing",
  "School Tutoring (Nursery–Grade 8)",
];

const TRACK_BOTTOM = [
  "1-on-1 Live Classes",
  "Qualified Male & Female Tutors",
  "United Kingdom",
  "United States",
  "Canada",
  "Australia",
  "UAE & Gulf",
  "Monthly Parent Progress Reports",
  "24/7 Flexible Scheduling",
  "100% Free Trial Class",
];

export function MarqueeBand() {
  return (
    <section
      aria-label="Programs and global reach"
      className="bg-[var(--bg-alabaster)] border-b border-[var(--border-hairline)] py-4 overflow-hidden select-none"
    >
      <div className="marquee-wrap space-y-2.5">
        {/* Track 1 */}
        <div className="animate-marquee flex items-center gap-4">
          {[...TRACK_TOP, ...TRACK_TOP].map((item, i) => (
            <div key={`t1-${i}`} className="flex items-center gap-4 shrink-0">
              <span className="text-sm font-semibold text-[var(--bg-lapis)] whitespace-nowrap">
                {item}
              </span>
              <span
                aria-hidden="true"
                className="w-1.5 h-1.5 rotate-45 bg-[var(--accent-brass)] shrink-0"
              />
            </div>
          ))}
        </div>

        {/* Track 2 */}
        <div className="animate-marquee-reverse flex items-center gap-4">
          {[...TRACK_BOTTOM, ...TRACK_BOTTOM].map((item, i) => (
            <div key={`t2-${i}`} className="flex items-center gap-4 shrink-0">
              <span className="text-xs font-medium text-[var(--ink-secondary)] whitespace-nowrap">
                {item}
              </span>
              <span
                aria-hidden="true"
                className="w-1.5 h-1.5 rounded-full bg-[var(--bg-emerald)] shrink-0"
              />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
