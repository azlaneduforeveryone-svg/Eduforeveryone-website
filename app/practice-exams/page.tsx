import type { Metadata } from "next";
import Link from "next/link";
import PageHeader from "@/components/ui/PageHeader";
import { EXAM_COURSES } from "@/lib/courses/examCourses";

export const metadata: Metadata = {
  title: "Practice exams: Cambridge O Level and IGCSE MCQ papers | EduForEveryone",
  description:
    "Free timed multiple-choice practice papers for Cambridge O Level and IGCSE Accounting, Biology and Physics, with the same number of questions and the same time as the real Paper 1, and every answer explained.",
  alternates: { canonical: "https://eduforeveryone.com/practice-exams" },
};

export default function PracticeExamsPage() {
  return (
    <div className="efe-page min-h-screen flex flex-col">
      <PageHeader
        eyebrow="Cambridge O Level and IGCSE"
        title="Practice exams"
        description="Timed multiple-choice papers with the real number of questions and the real time. A new random paper from every topic each time, and every answer explained when you hand it in."
        breadcrumbs={[{ label: "Home", href: "/" }, { label: "Practice exams" }]}
      />
      <main className="max-w-4xl mx-auto px-4 sm:px-6 py-10 flex-1 w-full space-y-4">
        {EXAM_COURSES.map((c) => (
          <section key={c.id} className="efe-card p-6 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
            <div>
              <h2 className="text-lg font-bold font-display text-efe-fg">{c.title}</h2>
              <ul className="mt-1 text-sm text-efe-muted space-y-0.5">
                {c.levels.map((l) => (
                  <li key={l.id}>
                    {l.paper}: {l.questions} questions, {l.minutes} minutes
                  </li>
                ))}
              </ul>
            </div>
            <Link href={c.examHref} className="efe-btn efe-btn-primary whitespace-nowrap self-start sm:self-center">
              Start a {c.name} paper
            </Link>
          </section>
        ))}
        <p className="text-sm text-efe-muted pt-2">
          You need a free account to take a practice exam, so your scores are saved for you. Topic quizzes on every topic
          page stay open without an account. <Link href="/my-results" className="underline">See your results</Link>.
        </p>
      </main>
    </div>
  );
}
