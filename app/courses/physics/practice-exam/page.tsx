import type { Metadata } from "next";
import PracticeExamClient from "./PracticeExamClient";

export const metadata: Metadata = {
  title: "Physics Practice Exam: O Level 5054 and IGCSE 0625 MCQ Paper | EduForEveryone",
  description:
    "Free exam-style multiple-choice practice for Cambridge O Level Physics 5054 and IGCSE Physics 0625 (Core and Extended). A new random paper from every topic each time, timed like the real exam, with every answer explained.",
  alternates: { canonical: "https://eduforeveryone.com/courses/physics/practice-exam" },
  openGraph: {
    title: "Physics Practice Exam | EduForEveryone",
    description: "A random, timed multiple-choice paper for O Level 5054 and IGCSE 0625 Physics, with every answer explained.",
    url: "https://eduforeveryone.com/courses/physics/practice-exam",
    siteName: "EduForEveryone",
    type: "website",
  },
};

export default function PhysicsPracticeExamPage() {
  return <PracticeExamClient />;
}
