import type { Metadata } from "next";
import PracticeExam from "@/components/courses/PracticeExam";

const url = "https://eduforeveryone.com/courses/biology/practice-exam";

export const metadata: Metadata = {
  title: "Biology Practice Exam: O Level 5090 and IGCSE 0610 MCQ Paper | EduForEveryone",
  description: "Free exam-style multiple-choice practice for Cambridge O Level Biology 5090 and IGCSE Biology 0610 (Core and Extended). A new random paper from every topic each time, timed like the real exam, with every answer explained.",
  alternates: { canonical: url },
  openGraph: { title: "Biology Practice Exam: O Level 5090 and IGCSE 0610 MCQ Paper", description: "Free exam-style multiple-choice practice for Cambridge O Level Biology 5090 and IGCSE Biology 0610 (Core and Extended). A new random paper from every topic each time, timed like the real exam, with every answer explained.", url, siteName: "EduForEveryone", type: "website" },
};

export default function Page() {
  return <PracticeExam courseId="biology" />;
}
