export interface PackagePlan {
  days: string;
  price: number;
  note?: string;
  popular?: boolean;
}

export interface PackageCategory {
  id: string;
  title: string;
  subtitle: string;
  href: string;
  features: string[];
  plans: PackagePlan[];
}

export const PACKAGE_CATEGORIES: PackageCategory[] = [
  {
    id: "quran-islamic",
    title: "Quran & Basic Islamic Studies",
    subtitle: "Noorani Qaida, Quran Reading, Tajweed, Namaz & Basic Islamic Education",
    href: "/quran-courses",
    features: [
      "1-on-1 live classes (30 mins/session)",
      "Qualified male or female tutor",
      "Monthly parent progress report",
      "Flexible timezone scheduling",
    ],
    plans: [
      { days: "3 Days / Week", price: 38, note: "12 classes / month" },
      { days: "4 Days / Week", price: 50, note: "16 classes / month", popular: true },
      { days: "5 Days / Week", price: 62, note: "20 classes / month" },
    ],
  },
  {
    id: "tafseer",
    title: "Quran Translation & Tafseer",
    subtitle: "Word-by-word meaning, historical context & practical Tafseer with scholars",
    href: "/quran-courses#tafseer",
    features: [
      "1-on-1 live scholar sessions",
      "Word-by-word translation & Tafseer",
      "Q&A and daily life application",
      "Flexible adult & youth timings",
    ],
    plans: [
      { days: "3 Days / Week", price: 55, note: "12 classes / month" },
      { days: "4 Days / Week", price: 70, note: "16 classes / month", popular: true },
      { days: "5 Days / Week", price: 85, note: "20 classes / month" },
    ],
  },
  {
    id: "hifz",
    title: "Quran Memorization (Hifz)",
    subtitle: "Structured Sabaq, Sabqi & Manzil revision with Hafiz/Hafiza tutors",
    href: "/quran-courses#hifz",
    features: [
      "Certified Hafiz & Hafiza teachers",
      "Daily Sabaq, Sabqi & Manzil plan",
      "Weekly retention evaluations",
      "Parent feedback & milestone tracking",
    ],
    plans: [
      { days: "2 Days / Week", price: 35, note: "8 classes / month" },
      { days: "3 Days / Week", price: 50, note: "12 classes / month" },
      { days: "5 Days / Week", price: 80, note: "20 classes / month", popular: true },
    ],
  },
  {
    id: "language",
    title: "Language Courses",
    subtitle: "Quranic Arabic & Grammar, and Urdu Speaking, Reading & Writing",
    href: "/language-courses",
    features: [
      "1-on-1 interactive language coaching",
      "Reading, writing & speaking practice",
      "Custom pace for kids & adults",
      "Digital worksheets included",
    ],
    plans: [
      { days: "3 Days / Week", price: 60, note: "12 classes / month" },
      { days: "4 Days / Week", price: 75, note: "16 classes / month", popular: true },
      { days: "5 Days / Week", price: 90, note: "20 classes / month" },
    ],
  },
  {
    id: "school",
    title: "School Tutoring (Nursery–Class 8)",
    subtitle: "Mathematics, Science, Core Curriculum & Daily Homework Support",
    href: "/school-tutoring",
    features: [
      "Curriculum-aligned 1-on-1 tutoring",
      "Homework & exam prep support",
      "Weekly quizzes & concept checks",
      "Regular parent progress updates",
    ],
    plans: [
      { days: "3 Days / Week", price: 70, note: "12 classes / month" },
      { days: "4 Days / Week", price: 90, note: "16 classes / month", popular: true },
      { days: "5 Days / Week", price: 110, note: "20 classes / month" },
    ],
  },
];
