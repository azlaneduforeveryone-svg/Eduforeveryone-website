import type { Metadata } from "next";
import PracticeExam from "@/components/courses/PracticeExam";

const url = "https://eduforeveryone.com/courses/physics/practice-exam";

export const metadata: Metadata = {
  title: "Physics Practice Exam: O Level 5054 and IGCSE 0625 MCQ Paper | EduForEveryone",
  description: "Free exam-style multiple-choice practice for Cambridge O Level Physics 5054 and IGCSE Physics 0625 (Core and Extended). A new random paper from every topic each time, timed like the real exam, with every answer explained.",
  alternates: { canonical: url },
  openGraph: { title: "Physics Practice Exam: O Level 5054 and IGCSE 0625 MCQ Paper", description: "Free exam-style multiple-choice practice for Cambridge O Level Physics 5054 and IGCSE Physics 0625 (Core and Extended). A new random paper from every topic each time, timed like the real exam, with every answer explained.", url, siteName: "EduForEveryone", type: "website" },
};

export default function Page() {
  return <PracticeExam courseId="physics" />;
}
