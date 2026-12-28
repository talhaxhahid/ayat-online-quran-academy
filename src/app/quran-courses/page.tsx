import { CourseCategoryPage } from "@/components/CourseCategoryPage";
import { COURSES } from "@/data/courses";
import { buildPageMetadata } from "@/lib/seo";

export const metadata = buildPageMetadata({
  title: "Online Quran Courses | Noorani Qaida, Tajweed, Hifz & Tafseer",
  description:
    "Explore 1-on-1 online Quran courses including Basic Noorani Qaida, Quran Reading with Tajweed, Quran Memorization (Hifz), Translation & Tafseer, and Ijazah preparation.",
  path: "/quran-courses",
  image: "/images/course-tajweed.webp",
  keywords: [
    "online Quran courses",
    "Noorani Qaida course",
    "Tajweed classes online",
    "Hifz ul Quran online",
    "Quran Tafseer online",
    "Ijazah program online",
  ],
});

export default function QuranCoursesPage() {
  const items = COURSES.filter((c) => c.category === "quran");
  return (
    <CourseCategoryPage
      title="Online Quran Courses"
      description="Personalized 1-on-1 Quran programs designed to help children and adults master Arabic letters, recite with accurate Tajweed, understand Tafseer, and memorize the Holy Quran."
      path="/quran-courses"
      breadcrumbLabel="Quran Courses"
      courses={items}
    />
  );
}
