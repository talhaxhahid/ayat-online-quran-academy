import { CourseCategoryPage } from "@/components/CourseCategoryPage";
import { COURSES } from "@/data/courses";
import { buildPageMetadata } from "@/lib/seo";

export const metadata = buildPageMetadata({
  title: "Online Islamic Studies Courses for Kids & Adults",
  description:
    "Learn Basic Islamic Education, Namaz & Wuzu, Masnoon Duas, 40 Ahadith for Kids, Seerat-un-Nabi, Islamic Manners, and Dars-e-Nizami in live 1-on-1 online classes.",
  path: "/islamic-studies",
  image: "/images/course-islamic.webp",
  keywords: [
    "online Islamic studies",
    "Islamic studies for kids",
    "learn Namaz online",
    "Masnoon Duas course",
    "40 Ahadith for kids",
    "Seerat un Nabi course",
    "Dars e Nizami online",
  ],
});

export default function IslamicStudiesPage() {
  const items = COURSES.filter((c) => c.category === "islamic");
  return (
    <CourseCategoryPage
      title="Online Islamic Studies"
      description="Engaging, structured Islamic education helping children and adults build strong faith, daily worship habits, authentic character, and love for the Sunnah."
      path="/islamic-studies"
      breadcrumbLabel="Islamic Studies"
      courses={items}
    />
  );
}
