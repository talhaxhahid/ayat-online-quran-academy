import { CourseCategoryPage } from "@/components/CourseCategoryPage";
import { COURSES } from "@/data/courses";
import { buildPageMetadata } from "@/lib/seo";

export const metadata = buildPageMetadata({
  title: "Online Language Courses | Quranic Arabic & Urdu Classes",
  description:
    "Learn Quranic Arabic & Grammar (Nahw & Sarf) and Urdu Speaking, Reading & Writing in personalized 1-on-1 online classes for kids and adults.",
  path: "/language-courses",
  image: "/images/lang-arabic.webp",
  keywords: [
    "learn Quranic Arabic online",
    "Arabic grammar classes",
    "learn Urdu online",
    "Urdu speaking classes for kids",
  ],
});

export default function LanguageCoursesPage() {
  const items = COURSES.filter((c) => c.category === "language");
  return (
    <CourseCategoryPage
      title="Online Language Courses"
      description="Master Quranic Arabic to understand the Book of Allah directly, or build fluent Urdu reading, writing, and speaking skills for your family."
      path="/language-courses"
      breadcrumbLabel="Language Courses"
      courses={items}
    />
  );
}
