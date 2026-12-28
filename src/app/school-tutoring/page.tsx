import { CourseCategoryPage } from "@/components/CourseCategoryPage";
import { COURSES } from "@/data/courses";
import { buildPageMetadata } from "@/lib/seo";

export const metadata = buildPageMetadata({
  title: "Online School Tutoring (Nursery to Grade 8) | Math & Science",
  description:
    "1-on-1 online school tutoring from Nursery to Grade 8 covering Mathematics, Science, core school curricula, daily homework support, and exam preparation.",
  path: "/school-tutoring",
  image: "/images/school-1.webp",
  keywords: [
    "online school tutoring",
    "online math tutor",
    "online science tutor",
    "homework help online",
    "Nursery to Grade 8 tutoring",
  ],
});

export default function SchoolTutoringPage() {
  const items = COURSES.filter((c) => c.category === "school");
  return (
    <CourseCategoryPage
      title="Online School Tutoring"
      description="Personalized 1-on-1 academic support from Nursery to Grade 8 in Mathematics, Science, core curricula, homework assistance, and exam preparation."
      path="/school-tutoring"
      breadcrumbLabel="School Tutoring"
      courses={items}
    />
  );
}
