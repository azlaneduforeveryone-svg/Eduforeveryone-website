import type { Metadata } from "next";
import { getAllCourses, getAllSubjects } from '@/lib/data';
import AdminCoursesSection from "@/components/AdminCoursesSection";
import CoursesFilter from './CoursesFilter';
import CambridgeCoursesSection from "@/components/courses/CambridgeCoursesSection";
import PageHeader from "@/components/ui/PageHeader";
import SectionHeader from "@/components/ui/SectionHeader";

export const metadata: Metadata = {
  title: "Free Cambridge O Level and IGCSE Courses: Accounting, Biology, Mathematics and Physics",
  description: "Free Cambridge O Level and IGCSE Accounting (7707, 0452) and Biology (5090, 0610) courses, plus O Level and IGCSE Mathematics (4024, 0580) and Physics (5054, 0625). Notes, flashcards and exam-style practice questions.",
  alternates: { canonical: "https://eduforeveryone.com/courses" },
  openGraph: {
    title: "All Courses | EduForEveryone",
    description: "Free Cambridge O Level and IGCSE Accounting, Biology, Mathematics and Physics courses.",
    url: "https://eduforeveryone.com/courses",
    siteName: "EduForEveryone",
    type: "website",
  },
};

export default function CoursesPage() {
  const courses = getAllCourses();
  const subjects = getAllSubjects();

  return (
    <div className="efe-page">
      <PageHeader
        title="All Courses"
        description="Browse our complete library of free courses."
      />
      <div className="max-w-6xl mx-auto px-4 sm:px-6 py-12">
        {/* Admin-uploaded courses from Firebase */}
        <AdminCoursesSection />

        {/* Cambridge O Level and IGCSE: every subject in one block */}
        <CambridgeCoursesSection />

        {/* Other Courses: shown only when data/courses.json has courses */}
        {courses.length > 0 && (
          <>
            <SectionHeader title="Other Courses" description="More free courses." />
            <CoursesFilter courses={courses} subjects={subjects} />
          </>
        )}
      </div>
    </div>
  );
}
