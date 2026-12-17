// One "Cambridge O Level and IGCSE" block on /courses, with every Cambridge subject inside it.
// The subjects come from CAMBRIDGE_COURSES in lib/courses/courseStats.ts, and the practice exam
// buttons from EXAM_COURSES in lib/courses/examCourses.ts. A new subject added to those lists
// appears here by itself.
import Link from "next/link";
import { CAMBRIDGE_COURSES, TOTAL_CAMBRIDGE_TOPICS, type CourseStat } from "@/lib/courses/courseStats";
import { EXAM_COURSES } from "@/lib/courses/examCourses";

function levelsLine(c: CourseStat): string {
  // Courses with separate O Level, Core and Extended topic lists show all three counts.
  if (c.oLevelTopics !== c.coreTopics || c.coreTopics !== c.extendedTopics) {
    return `${c.oLevelTopics} O Level topics · ${c.coreTopics} Core · ${c.extendedTopics} Extended`;
  }
  return `${c.topics} topics in ${c.sections} sections`;
}

function features(c: CourseStat): string {
  const parts = [c.hasNotes && "Notes", c.hasFlashcards && "flashcards", c.hasMcqs && `${c.mcqs} practice questions`, c.hasAiTutor && "free AI tutor"].filter(
    Boolean
  ) as string[];
  return parts.join(", ");
}

export default function CambridgeCoursesSection() {
  const examByHref = new Map(EXAM_COURSES.map((e) => [e.hubHref, e]));
  const totalMcqs = CAMBRIDGE_COURSES.reduce((n, c) => n + c.mcqs, 0);

  return (
    <section aria-labelledby="cambridge-heading" className="mb-12">
      <div className="efe-banner p-6 sm:p-8">
        <p className="text-xs font-bold uppercase tracking-wider text-white/80">Cambridge International</p>
        <h2 id="cambridge-heading" className="text-2xl sm:text-3xl font-bold font-display text-white mt-1">
          Cambridge O Level and IGCSE
        </h2>
        <p className="text-white/85 text-sm sm:text-base leading-relaxed mt-2 max-w-3xl">
          Free full courses for {CAMBRIDGE_COURSES.length} subjects. Each one covers both the O Level and the IGCSE
          syllabus, with plain English notes, worked examples and exam-style questions tagged to your syllabus.{" "}
          {TOTAL_CAMBRIDGE_TOPICS} topics and {totalMcqs.toLocaleString("en-GB")} practice questions so far.
        </p>
        <div className="flex flex-wrap gap-3 mt-5">
          <Link href="/practice-exams" className="efe-btn efe-btn-on-hero efe-btn-sm">
            Practice exams
          </Link>
          <Link href="/my-results" className="efe-btn efe-btn-ghost-hero efe-btn-sm">
            My exam results
          </Link>
        </div>
      </div>

      <div className="grid sm:grid-cols-2 gap-4 mt-4">
        {CAMBRIDGE_COURSES.map((c) => {
          const exam = examByHref.get(c.href);
          const subject = c.title.replace(/^Cambridge O Level and IGCSE /, "");
          return (
            <article key={c.id} className="efe-card p-5 flex flex-col gap-3">
              <div className="flex items-start gap-3">
                <div
                  aria-hidden="true"
                  className="w-12 h-12 rounded-xl bg-efe-accent-soft flex items-center justify-center text-2xl flex-shrink-0"
                >
                  {c.icon}
                </div>
                <div>
                  <h3 className="text-lg font-bold font-display text-efe-fg">
                    <Link href={c.href} className="hover:underline">
                      {subject}
                    </Link>
                  </h3>
                  <p className="text-xs font-semibold text-efe-muted">{c.eyebrow}</p>
                </div>
              </div>
              <p className="text-sm text-efe-fg">{levelsLine(c)}</p>
              <p className="text-sm text-efe-muted flex-1">{features(c)}.</p>
              <div className="flex flex-wrap gap-2">
                <Link href={c.href} className="efe-btn efe-btn-primary efe-btn-sm">
                  Start {subject}
                </Link>
                {exam && (
                  <Link href={exam.examHref} className="efe-btn efe-btn-secondary efe-btn-sm">
                    Practice exam
                  </Link>
                )}
              </div>
            </article>
          );
        })}
      </div>
    </section>
  );
}
