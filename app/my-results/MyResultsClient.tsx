"use client";
// A student's own practice-exam results, across every subject. Only the signed-in student
// can read these (enforced by firestore.rules).
import SkeletonRows from "@/components/ui/Skeleton";
import { useEffect, useMemo, useState } from "react";
import Link from "next/link";
import PageHeader from "@/components/ui/PageHeader";
import AuthModal from "@/components/AuthModal";
import { useAuth } from "@/contexts/AuthContext";
import { EXAM_COURSES, getExamCourse } from "@/lib/courses/examCourses";
import { attemptTime, getMyAttempts, type ExamAttempt } from "@/lib/examResults";

const pct = (a: { score: number; total: number }) => Math.round((a.score / a.total) * 100);

export default function MyResultsClient() {
  const { user, loading } = useAuth();
  const [showAuth, setShowAuth] = useState(false);
  const [attempts, setAttempts] = useState<ExamAttempt[] | null>(null);
  const [error, setError] = useState(false);
  const [open, setOpen] = useState<string | null>(null);

  useEffect(() => {
    if (!user) return;
    getMyAttempts(user.uid)
      .then(setAttempts)
      .catch(() => setError(true));
  }, [user]);

  const bySubject = useMemo(() => {
    if (!attempts) return [];
    return EXAM_COURSES.map((c) => {
      const list = attempts.filter((a) => a.course === c.id);
      return {
        course: c,
        list,
        best: list.length ? Math.max(...list.map(pct)) : 0,
        average: list.length ? Math.round(list.reduce((n, a) => n + pct(a), 0) / list.length) : 0,
      };
    });
  }, [attempts]);

  return (
    <div className="efe-page min-h-screen flex flex-col">
      <PageHeader
        eyebrow="Your account"
        title="My exam results"
        description="Every practice exam you have handed in, by subject. Only you can see this page."
        breadcrumbs={[{ label: "Home", href: "/" }, { label: "My exam results" }]}
      />
      <main className="max-w-4xl mx-auto px-4 sm:px-6 py-10 flex-1 w-full space-y-6">
        {loading ? (
          <SkeletonRows rows={4} label="Checking your account" />
        ) : !user ? (
          <div className="efe-card p-6 space-y-3">
            <p className="font-semibold text-efe-fg">Sign in to see your results.</p>
            <button type="button" onClick={() => setShowAuth(true)} className="efe-btn efe-btn-primary">
              Sign in
            </button>
          </div>
        ) : error ? (
          <p className="text-red-700">Your results could not be loaded. Please refresh the page.</p>
        ) : !attempts ? (
          <SkeletonRows rows={4} label="Loading your results" />
        ) : attempts.length === 0 ? (
          <div className="efe-card p-6 space-y-3">
            <p className="font-semibold text-efe-fg">You have not handed in a practice exam yet.</p>
            <Link href="/practice-exams" className="efe-btn efe-btn-primary">
              Choose a practice exam
            </Link>
          </div>
        ) : (
          bySubject.map(({ course, list, best, average }) => (
            <section key={course.id} className="efe-card p-6 space-y-4" aria-labelledby={`subj-${course.id}`}>
              <div className="flex flex-wrap items-baseline justify-between gap-2">
                <h2 id={`subj-${course.id}`} className="text-lg font-bold font-display text-efe-fg">
                  {course.title}
                </h2>
                <Link href={course.examHref} className="text-sm font-semibold text-efe-accent-ink hover:underline">
                  {list.length ? "Take another paper" : "Take your first paper"}
                </Link>
              </div>
              {list.length > 0 && (
                <>
                  <div className="grid grid-cols-3 gap-3 text-center">
                    {[
                      ["Papers", String(list.length)],
                      ["Average", `${average}%`],
                      ["Best", `${best}%`],
                    ].map(([k, v]) => (
                      <div key={k} className="rounded-xl bg-efe-bg border border-efe-line p-3">
                        <div className="text-xl font-bold text-efe-fg">{v}</div>
                        <div className="text-xs text-efe-muted">{k}</div>
                      </div>
                    ))}
                  </div>
                  <ul className="divide-y divide-efe-line">
                    {list.map((a) => {
                      const c = getExamCourse(a.course);
                      return (
                        <li key={a.docId} className="py-2">
                          <button
                            type="button"
                            onClick={() => setOpen(open === a.docId ? null : a.docId)}
                            aria-expanded={open === a.docId}
                            className="w-full flex flex-wrap justify-between gap-2 text-sm text-left"
                          >
                            <span className="text-efe-fg">
                              {new Date(attemptTime(a)).toLocaleString()} · {a.levelLabel}
                              {a.attempt > 1 ? ` · attempt ${a.attempt}` : ""}
                              {a.timedOut ? " · time ran out" : ""}
                            </span>
                            <span className="font-bold text-efe-accent-ink">
                              {a.score}/{a.total} ({pct(a)}%)
                            </span>
                          </button>
                          {open === a.docId && (
                            <ul className="mt-2 grid sm:grid-cols-2 gap-2">
                              {Object.entries(a.sections)
                                .sort(([x], [y]) => Number(x) - Number(y))
                                .map(([n, s]) => (
                                  <li key={n} className="rounded-lg border border-efe-line px-3 py-2 text-xs flex justify-between">
                                    <span>
                                      {n}. {c?.sections.find((z) => z.number === Number(n))?.title}
                                    </span>
                                    <span className="font-bold">
                                      {s.right}/{s.total}
                                    </span>
                                  </li>
                                ))}
                            </ul>
                          )}
                        </li>
                      );
                    })}
                  </ul>
                </>
              )}
            </section>
          ))
        )}
      </main>
      {showAuth && <AuthModal onClose={() => setShowAuth(false)} />}
    </div>
  );
}
