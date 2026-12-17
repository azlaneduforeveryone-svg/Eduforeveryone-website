"use client";
// Admin dashboard: every student's practice-exam participation and results.
// Only the admin account can load the data: firestore.rules refuses everyone else, so this
// page shows nothing to other users even if they open the URL.
import { Fragment, useEffect, useMemo, useState } from "react";
import PageHeader from "@/components/ui/PageHeader";
import AuthModal from "@/components/AuthModal";
import { useAuth } from "@/contexts/AuthContext";
import { EXAM_COURSES, getExamCourse } from "@/lib/courses/examCourses";
import {
  ADMIN_EMAIL,
  attemptTime,
  getAllAttempts,
  getAllUsers,
  isAdminUser,
  type ExamAttempt,
  type RegisteredUser,
} from "@/lib/examResults";

const DAY = 24 * 60 * 60 * 1000;
const pct = (right: number, total: number) => (total ? Math.round((right / total) * 100) : 0);
const fmt = (ms: number) => new Date(ms).toLocaleString();

type Period = "all" | "30" | "7";

function csvCell(v: string | number | boolean): string {
  const s = String(v);
  return /[",\n]/.test(s) ? `"${s.replace(/"/g, '""')}"` : s;
}

export default function AdminResultsClient() {
  const { user, loading } = useAuth();
  const [showAuth, setShowAuth] = useState(false);
  const [attempts, setAttempts] = useState<ExamAttempt[] | null>(null);
  const [users, setUsers] = useState<RegisteredUser[] | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [subject, setSubject] = useState("all");
  const [period, setPeriod] = useState<Period>("all");
  const [search, setSearch] = useState("");
  const [openStudent, setOpenStudent] = useState<string | null>(null);
  const admin = isAdminUser(user);

  useEffect(() => {
    if (!admin) return;
    Promise.all([getAllAttempts(), getAllUsers()])
      .then(([a, u]) => {
        setAttempts(a);
        setUsers(u);
      })
      .catch((e) =>
        setError(
          `Firestore refused to load the results (${e?.code ?? e?.message ?? "error"}). Check that the new firestore.rules are published and that you are signed in as ${ADMIN_EMAIL}.`
        )
      );
  }, [admin]);

  const now = Date.now();
  const filtered = useMemo(() => {
    if (!attempts) return [];
    const since = period === "all" ? 0 : now - Number(period) * DAY;
    return attempts.filter((a) => (subject === "all" || a.course === subject) && attemptTime(a) >= since);
  }, [attempts, subject, period]);

  const students = useMemo(() => {
    const m = new Map<string, { uid: string; name: string; email: string; list: ExamAttempt[] }>();
    for (const a of filtered) {
      const s = m.get(a.uid) ?? { uid: a.uid, name: a.displayName, email: a.email, list: [] };
      s.list.push(a);
      m.set(a.uid, s);
    }
    const q = search.trim().toLowerCase();
    return Array.from(m.values())
      .filter((s) => !q || s.name.toLowerCase().includes(q) || s.email.toLowerCase().includes(q))
      .map((s) => ({
        ...s,
        subjects: Array.from(new Set(s.list.map((a) => getExamCourse(a.course)?.name ?? a.course))),
        average: Math.round(s.list.reduce((n, a) => n + pct(a.score, a.total), 0) / s.list.length),
        last: Math.max(...s.list.map(attemptTime)),
      }))
      .sort((x, y) => y.last - x.last);
  }, [filtered, search]);

  const bySubject = useMemo(() => {
    const known = EXAM_COURSES.map((c) => c.id);
    const ids = Array.from(new Set([...known, ...filtered.map((a) => a.course)]));
    return ids
      .map((id) => {
        const c = getExamCourse(id);
        const list = filtered.filter((a) => a.course === id);
        const levels = new Map<string, number>();
        for (const a of list) levels.set(a.levelLabel, (levels.get(a.levelLabel) ?? 0) + 1);
        const sec = new Map<string, { right: number; total: number }>();
        for (const a of list)
          for (const [n, s] of Object.entries(a.sections ?? {})) {
            const t = sec.get(n) ?? { right: 0, total: 0 };
            t.right += s.right;
            t.total += s.total;
            sec.set(n, t);
          }
        const weakest = Array.from(sec.entries())
          .filter(([, s]) => s.total >= 5)
          .map(([n, s]) => ({ n, title: c?.sections.find((z) => z.number === Number(n))?.title ?? `Section ${n}`, p: pct(s.right, s.total), total: s.total }))
          .sort((x, y) => x.p - y.p)
          .slice(0, 3);
        return {
          id,
          name: c?.name ?? id,
          papers: list.length,
          students: new Set(list.map((a) => a.uid)).size,
          average: list.length ? Math.round(list.reduce((n, a) => n + pct(a.score, a.total), 0) / list.length) : 0,
          last7: list.filter((a) => attemptTime(a) >= now - 7 * DAY).length,
          levels: Array.from(levels.entries()),
          weakest,
        };
      })
      .sort((x, y) => y.papers - x.papers);
  }, [filtered]);

  const maxPapers = Math.max(1, ...bySubject.map((s) => s.papers));

  const downloadCsv = () => {
    const head = ["date", "student", "email", "subject", "level", "score", "total", "percent", "answered", "minutes_used", "time_limit_min", "timed_out", "attempt", "paper_id"];
    const rows = filtered.map((a) => [
      new Date(attemptTime(a)).toISOString(),
      a.displayName,
      a.email,
      getExamCourse(a.course)?.name ?? a.course,
      a.levelLabel,
      a.score,
      a.total,
      pct(a.score, a.total),
      a.answered,
      Math.round(a.durationSec / 60),
      Math.round(a.timeLimitSec / 60),
      a.timedOut,
      a.attempt,
      a.paperId,
    ]);
    const csv = [head, ...rows].map((r) => r.map(csvCell).join(",")).join("\n");
    const url = URL.createObjectURL(new Blob([csv], { type: "text/csv" }));
    const link = document.createElement("a");
    link.href = url;
    link.download = `exam-results-${new Date().toISOString().slice(0, 10)}.csv`;
    link.click();
    URL.revokeObjectURL(url);
  };

  return (
    <div className="efe-page min-h-screen flex flex-col">
      <PageHeader
        eyebrow="Admin"
        title="Student exam results"
        description="Who is taking practice exams, which subjects are most popular, and every result."
        breadcrumbs={[{ label: "Home", href: "/" }, { label: "Admin" }, { label: "Student results" }]}
      />
      <main className="max-w-6xl mx-auto px-4 sm:px-6 py-10 flex-1 w-full space-y-8">
        {loading ? (
          <p className="text-efe-muted">Checking your account…</p>
        ) : !user ? (
          <div className="efe-card p-6 space-y-3">
            <p className="font-semibold text-efe-fg">Sign in with the admin account.</p>
            <button type="button" onClick={() => setShowAuth(true)} className="efe-btn efe-btn-primary">
              Sign in
            </button>
          </div>
        ) : !admin ? (
          <div className="efe-card p-6">
            <p className="font-semibold text-efe-fg">This page is only for the site admin.</p>
            <p className="text-sm text-efe-muted mt-1">
              {user.email !== ADMIN_EMAIL
                ? `You are signed in as ${user.email}.`
                : "Your email address is not verified yet."}
            </p>
          </div>
        ) : error ? (
          <p className="text-red-700">{error}</p>
        ) : !attempts || !users ? (
          <p className="text-efe-muted">Loading results…</p>
        ) : (
          <>
            {/* Filters */}
            <section className="efe-card p-4 flex flex-wrap items-center gap-3">
              <label className="text-sm">
                Subject{" "}
                <select value={subject} onChange={(e) => setSubject(e.target.value)} className="ml-1 border border-efe-line rounded-lg px-2 py-1">
                  <option value="all">All subjects</option>
                  {EXAM_COURSES.map((c) => (
                    <option key={c.id} value={c.id}>
                      {c.name}
                    </option>
                  ))}
                </select>
              </label>
              <label className="text-sm">
                Period{" "}
                <select value={period} onChange={(e) => setPeriod(e.target.value as Period)} className="ml-1 border border-efe-line rounded-lg px-2 py-1">
                  <option value="all">All time</option>
                  <option value="30">Last 30 days</option>
                  <option value="7">Last 7 days</option>
                </select>
              </label>
              <button type="button" onClick={downloadCsv} className="efe-btn efe-btn-secondary ml-auto">
                Download CSV ({filtered.length} papers)
              </button>
            </section>

            {/* Summary */}
            <section className="grid grid-cols-2 lg:grid-cols-4 gap-4">
              {[
                ["Registered accounts", users.length, "Everyone who has signed in to the site, for any feature"],
                ["Students who took a paper", new Set(filtered.map((a) => a.uid)).size, "In the subject and period chosen"],
                ["Papers handed in", filtered.length, "Includes retries of the same paper"],
                ["Average score", `${filtered.length ? Math.round(filtered.reduce((n, a) => n + pct(a.score, a.total), 0) / filtered.length) : 0}%`, "Across the papers above"],
              ].map(([k, v, hint]) => (
                <div key={String(k)} className="efe-card p-4">
                  <div className="text-2xl font-bold text-efe-fg">{v}</div>
                  <div className="text-sm font-semibold text-efe-fg">{k}</div>
                  <div className="text-xs text-efe-muted mt-1">{hint}</div>
                </div>
              ))}
            </section>

            {/* Popularity by subject */}
            <section className="efe-card p-6 space-y-4" aria-labelledby="subjects-heading">
              <h2 id="subjects-heading" className="text-lg font-bold font-display text-efe-fg">
                Subjects
              </h2>
              <div className="overflow-x-auto">
                <table className="w-full text-sm text-left">
                  <thead className="text-efe-muted">
                    <tr>
                      <th className="py-2 pr-4">Subject</th>
                      <th className="py-2 pr-4">Papers</th>
                      <th className="py-2 pr-4">Students</th>
                      <th className="py-2 pr-4">Average</th>
                      <th className="py-2 pr-4">Last 7 days</th>
                      <th className="py-2 pr-4">By level</th>
                      <th className="py-2">Weakest sections</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-efe-line">
                    {bySubject.map((s) => (
                      <tr key={s.id} className="align-top">
                        <td className="py-3 pr-4 font-semibold">
                          {s.name}
                          <div className="mt-1 h-2 w-32 bg-efe-bg rounded-full overflow-hidden">
                            <div className="h-full bg-efe-accent" style={{ width: `${(s.papers / maxPapers) * 100}%` }} />
                          </div>
                        </td>
                        <td className="py-3 pr-4">{s.papers}</td>
                        <td className="py-3 pr-4">{s.students}</td>
                        <td className="py-3 pr-4">{s.papers ? `${s.average}%` : "-"}</td>
                        <td className="py-3 pr-4">{s.last7}</td>
                        <td className="py-3 pr-4 text-xs">
                          {s.levels.map(([l, n]) => (
                            <div key={l}>
                              {l}: {n}
                            </div>
                          ))}
                        </td>
                        <td className="py-3 text-xs">
                          {s.weakest.length
                            ? s.weakest.map((w) => (
                                <div key={w.n}>
                                  {w.n}. {w.title}: {w.p}%
                                </div>
                              ))
                            : "Not enough answers yet"}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </section>

            {/* Students */}
            <section className="efe-card p-6 space-y-4" aria-labelledby="students-heading">
              <div className="flex flex-wrap items-center justify-between gap-3">
                <h2 id="students-heading" className="text-lg font-bold font-display text-efe-fg">
                  Students ({students.length})
                </h2>
                <input
                  type="search"
                  value={search}
                  onChange={(e) => setSearch(e.target.value)}
                  placeholder="Search name or email"
                  aria-label="Search students by name or email"
                  className="border border-efe-line rounded-lg px-3 py-1.5 text-sm"
                />
              </div>
              <div className="overflow-x-auto">
                <table className="w-full text-sm text-left">
                  <thead className="text-efe-muted">
                    <tr>
                      <th className="py-2 pr-4">Student</th>
                      <th className="py-2 pr-4">Papers</th>
                      <th className="py-2 pr-4">Subjects</th>
                      <th className="py-2 pr-4">Average</th>
                      <th className="py-2">Last paper</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-efe-line">
                    {students.map((s) => (
                      <Fragment key={s.uid}>
                        <tr className="align-top">
                          <td className="py-3 pr-4">
                            <button
                              type="button"
                              onClick={() => setOpenStudent(openStudent === s.uid ? null : s.uid)}
                              aria-expanded={openStudent === s.uid}
                              className="text-left font-semibold text-efe-accent-ink hover:underline"
                            >
                              {s.name || "(no name)"}
                            </button>
                            <div className="text-xs text-efe-muted">{s.email}</div>
                          </td>
                          <td className="py-3 pr-4">{s.list.length}</td>
                          <td className="py-3 pr-4">{s.subjects.join(", ")}</td>
                          <td className="py-3 pr-4">{s.average}%</td>
                          <td className="py-3">{fmt(s.last)}</td>
                        </tr>
                        {openStudent === s.uid && (
                          <tr>
                            <td colSpan={5} className="pb-4">
                              <ul className="space-y-2">
                                {s.list
                                  .slice()
                                  .sort((x, y) => attemptTime(y) - attemptTime(x))
                                  .map((a) => {
                                    const c = getExamCourse(a.course);
                                    return (
                                      <li key={a.docId} className="rounded-xl border border-efe-line p-3 text-xs space-y-1">
                                        <div className="flex flex-wrap justify-between gap-2 text-sm">
                                          <span>
                                            {fmt(attemptTime(a))} · {c?.name ?? a.course} · {a.levelLabel}
                                            {a.attempt > 1 ? ` · attempt ${a.attempt}` : ""}
                                          </span>
                                          <span className="font-bold">
                                            {a.score}/{a.total} ({pct(a.score, a.total)}%)
                                          </span>
                                        </div>
                                        <div className="text-efe-muted">
                                          Answered {a.answered} of {a.total} · used {Math.round(a.durationSec / 60)} of{" "}
                                          {Math.round(a.timeLimitSec / 60)} minutes{a.timedOut ? " · time ran out" : ""}
                                        </div>
                                        <div className="flex flex-wrap gap-2">
                                          {Object.entries(a.sections ?? {})
                                            .sort(([x], [y]) => Number(x) - Number(y))
                                            .map(([n, v]) => (
                                              <span key={n} className="px-2 py-0.5 rounded-full bg-efe-bg border border-efe-line">
                                                {n}. {c?.sections.find((z) => z.number === Number(n))?.title ?? ""}: {v.right}/{v.total}
                                              </span>
                                            ))}
                                        </div>
                                      </li>
                                    );
                                  })}
                              </ul>
                            </td>
                          </tr>
                        )}
                      </Fragment>
                    ))}
                  </tbody>
                </table>
              </div>
              {attempts.length >= 5000 && (
                <p className="text-xs text-efe-muted">Showing the newest 5000 papers. Use the CSV for older data once this grows.</p>
              )}
            </section>
          </>
        )}
      </main>
      {showAuth && <AuthModal onClose={() => setShowAuth(false)} />}
    </div>
  );
}
