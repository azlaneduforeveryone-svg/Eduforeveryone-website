import type { Metadata } from "next";
import PracticeExam from "@/components/courses/PracticeExam";

const url = "https://eduforeveryone.com/courses/accounting/practice-exam";

export const metadata: Metadata = {
  title: "Accounting Practice Exam: O Level 7707 and IGCSE 0452 MCQ Paper | EduForEveryone",
  description: "Free exam-style multiple-choice practice for Cambridge O Level Accounting 7707 and IGCSE Accounting 0452. A new random 40-question paper from every topic each time, timed like the real Paper 1, with every answer explained.",
  alternates: { canonical: url },
  openGraph: { title: "Accounting Practice Exam: O Level 7707 and IGCSE 0452 MCQ Paper", description: "Free exam-style multiple-choice practice for Cambridge O Level Accounting 7707 and IGCSE Accounting 0452. A new random 40-question paper from every topic each time, timed like the real Paper 1, with every answer explained.", url, siteName: "EduForEveryone", type: "website" },
};

export default function Page() {
  return <PracticeExam courseId="accounting" />;
}
