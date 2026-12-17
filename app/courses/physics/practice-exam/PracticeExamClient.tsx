"use client";
// Exam-style multiple-choice practice for Physics: a random paper drawn from the topic
// questions, for the student's own syllabus. No feedback until the paper is handed in.
import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import Link from "next/link";
import PageHeader from "@/components/ui/PageHeader";
import LevelSwitch from "@/components/courses/physics/LevelSwitch";
import McqFigure from "@/components/courses/physics/McqFigure";
import { usePhysicsLevel } from "@/lib/courses/usePhysicsLevel";
import { PHYSICS_LEVELS, PHYSICS_SECTIONS, numberFor } from "@/lib/courses/physicsSyllabus";
import type { PhysicsMcq } from "@/lib/courses/physicsMcqs";
import {
  PHYSICS_PAPERS,
  buildPhysicsExam,
  examPool,
  reshuffleExam,
  type ExamQuestion,
} from "@/lib/courses/physicsExam";

type Stage = "setup" | "exam" | "results";
const LETTERS = ["A", "B", "C", "D"];

function clock(seconds: number): string {
  const m = Math.floor(seconds / 60);
  const s = seconds % 60;
  return `${m}:${s.toString().padStart(2, "0")}`;
}

export default function PracticeExamClient() {
  const [level, setLevel] = usePhysicsLevel();
  const levelInfo = PHYSICS_LEVELS.find((l) => l.id === level)!;
  const paper = PHYSICS_PAPERS[level];

  // The question bank is loaded only when needed, so this page stays small.
  const [pool, setPool] = useState<PhysicsMcq[] | null>(null);
  const [loadError, setLoadError] = useState(false);
  useEffect(() => {
    let live = true;
    import("@/lib/courses/physicsMcqs")
      .then((m) => live && setPool(m.physicsMcqs))
      .catch(() => live && setLoadError(true));
    return () => {
      live = false;
    };
  }, []);

  // Exam state
  const [stage, setStage] = useState<Stage>("setup");
  const [paperQs, setPaperQs] = useState<ExamQuestion[]>([]);
  const [current, setCurrent] = useState(0);
  const [answers, setAnswers] = useState<Record<string, number>>({});
  const [flags, setFlags] = useState<Record<string, boolean>>({});
  const [secondsLeft, setSecondsLeft] = useState(0);
  const [timeUp, setTimeUp] = useState(false);
  const [confirming, setConfirming] = useState(false);
  const [attempt, setAttempt] = useState(1);
  const topRef = useRef<HTMLDivElement>(null);

  const available = useMemo(() => {
    if (!pool) return 0;
    return examPool(pool, level).reduce((n, x) => n + x.questions.length, 0);
  }, [pool, level]);
  const realCount = Math.min(paper.questions, available);

  const scrollTop = () => topRef.current?.scrollIntoView({ behavior: "smooth", block: "start" });

  const begin = (qs: ExamQuestion[]) => {
    setPaperQs(qs);
    setAnswers({});
    setFlags({});
    setCurrent(0);
    setTimeUp(false);
    setConfirming(false);
    setSecondsLeft(paper.minutes * 60);
    setStage("exam");
    scrollTop();
  };

  // A brand new paper: new questions, in a random order, with shuffled options.
  const startNew = () => {
    if (!pool) return;
    setAttempt(1);
    begin(buildPhysicsExam(pool, level));
  };

  // Try the same paper again: same questions, new question order and new option order.
  const retry = () => {
    setAttempt((a) => a + 1);
    begin(reshuffleExam(paperQs));
  };

  const finish = useCallback(() => {
    setConfirming(false);
    setStage("results");
    scrollTop();
  }, []);

  // Countdown. When time runs out the paper is handed in, as in the real exam.
  useEffect(() => {
    if (stage !== "exam") return;
    if (secondsLeft <= 0) {
      setTimeUp(true);
      finish();
      return;
    }
    const id = window.setTimeout(() => setSecondsLeft((s) => s - 1), 1000);
    return () => window.clearTimeout(id);
  }, [stage, secondsLeft, finish]);

  // Warn before leaving the page mid-paper.
  useEffect(() => {
    if (stage !== "exam") return;
    const warn = (e: BeforeUnloadEvent) => {
      e.preventDefault();
      e.returnValue = "";
    };
    window.addEventListener("beforeunload", warn);
    return () => window.removeEventListener("beforeunload", warn);
  }, [stage]);

  const answeredCount = paperQs.filter((x) => typeof answers[x.q.id] === "number").length;
  const score = paperQs.filter((x) => answers[x.q.id] === x.q.answer).length;

  // Results by section, and the topics to go back to.
  const bySection = useMemo(() => {
    return PHYSICS_SECTIONS.map((s) => {
      const qs = paperQs.filter((x) => x.topic.section === s.number);
      return { section: s, total: qs.length, right: qs.filter((x) => answers[x.q.id] === x.q.answer).length };
    }).filter((r) => r.total > 0);
  }, [paperQs, answers]);
  const weakTopics = useMemo(() => {
    const seen = new Map<string, ExamQuestion["topic"]>();
    for (const x of paperQs) if (answers[x.q.id] !== x.q.answer) seen.set(x.topic.topic, x.topic);
    return Array.from(seen.values());
  }, [paperQs, answers]);

  return (
    <div className="efe-page min-h-screen flex flex-col">
      <PageHeader
        eyebrow="Cambridge O Level 5054 · IGCSE 0625"
        title="Physics practice exam"
        description="An exam-style multiple-choice paper drawn at random from every topic in your syllabus. No answers are shown until you hand it in, just like the real exam."
        breadcrumbs={[
          { label: "Home", href: "/" },
          { label: "Courses", href: "/courses" },
          { label: "Physics", href: "/courses/physics" },
          { label: "Practice exam" },
        ]}
      />

      <main className="max-w-4xl mx-auto px-4 sm:px-6 py-10 flex-1 w-full">
        <div ref={topRef} className="scroll-mt-24" />

        {/* ---------- SETUP ---------- */}
        {stage === "setup" && (
          <section className="efe-card p-6 sm:p-8 space-y-7" aria-labelledby="exam-setup-heading">
            <h2 id="exam-setup-heading" className="text-xl font-bold font-display text-efe-fg">
              Set up your paper
            </h2>

            <LevelSwitch level={level} onChange={setLevel} />

            <div className="rounded-xl bg-efe-bg border border-efe-line p-4 text-sm text-efe-fg space-y-2">
              <p className="font-semibold">
                {paper.paper}: {paper.questions} questions in {paper.minutes} minutes
              </p>
              <ul className="list-disc pl-5 space-y-1 text-efe-muted">
                <li>Same number of questions and same time as the real paper. The paper is handed in when the time runs out.</li>
                <li>Questions come from as many different topics in your syllabus as possible.</li>
                <li>Questions and answer options are shuffled. Every new paper has different questions.</li>
                <li>Try the same paper again and the questions and options come in a new order.</li>
              </ul>
            </div>

            {loadError ? (
              <p className="text-sm text-red-700">The questions could not be loaded. Please refresh the page.</p>
            ) : (
              <button
                type="button"
                onClick={startNew}
                disabled={!pool || realCount === 0}
                className="efe-btn efe-btn-primary efe-btn-lg disabled:opacity-50"
              >
                {!pool ? "Loading questions…" : `Start the paper (${realCount} questions, ${paper.minutes} minutes)`}
              </button>
            )}
          </section>
        )}

        {/* ---------- EXAM ---------- */}
        {stage === "exam" && paperQs.length > 0 && (() => {
          const x = paperQs[current];
          const picked = answers[x.q.id];
          return (
            <div className="space-y-6">
              {/* Status bar */}
              <div className="efe-card p-4 flex flex-wrap items-center justify-between gap-3 sticky top-16 z-10">
                <span className="text-sm font-semibold text-efe-fg">
                  {levelInfo.short}
                  {attempt > 1 ? ` · Attempt ${attempt}` : ""} · {answeredCount} of {paperQs.length} answered
                </span>
                <span
                    className={`text-sm font-bold tabular-nums px-3 py-1 rounded-full ${
                      secondsLeft <= 300 ? "bg-red-50 text-red-700" : "bg-efe-bg text-efe-fg"
                    }`}
                    aria-live={secondsLeft <= 60 ? "polite" : "off"}
                  >
                  Time left {clock(secondsLeft)}
                </span>
              </div>

              {/* Question */}
              <fieldset className="efe-card p-6 sm:p-8 space-y-5">
                <legend className="sr-only">
                  Question {current + 1}: {x.q.question}
                </legend>
                <div className="flex items-start justify-between gap-3">
                  <span className="text-xs font-bold px-2.5 py-1 rounded-md bg-efe-bg border border-efe-line text-efe-muted">
                    Question {current + 1} of {paperQs.length}
                  </span>
                  <button
                    type="button"
                    onClick={() => setFlags((f) => ({ ...f, [x.q.id]: !f[x.q.id] }))}
                    aria-pressed={Boolean(flags[x.q.id])}
                    className={`text-xs font-semibold px-3 py-1 rounded-full border ${
                      flags[x.q.id] ? "bg-amber-100 border-amber-400 text-amber-900" : "border-efe-line text-efe-muted"
                    }`}
                  >
                    {flags[x.q.id] ? "Flagged to check" : "Flag to check later"}
                  </button>
                </div>

                <p className="text-base font-semibold text-efe-fg leading-relaxed whitespace-pre-line">{x.q.question}</p>

                <McqFigure figure={x.q.figure} />

                {x.q.table && (
                  <div className="overflow-x-auto rounded-xl border border-efe-line">
                    <table className="w-full text-sm text-left border-collapse">
                      <thead className="bg-efe-bg border-b border-efe-line">
                        <tr>
                          {x.q.table.headers.map((h, i) => (
                            <th key={i} scope="col" className="px-4 py-2.5 font-bold">
                              {h}
                            </th>
                          ))}
                        </tr>
                      </thead>
                      <tbody className="divide-y divide-efe-line bg-white">
                        {x.q.table.rows.map((row, r) => (
                          <tr key={r}>
                            {row.map((cell, c) => (
                              <td key={c} className="px-4 py-2 whitespace-nowrap">
                                {cell}
                              </td>
                            ))}
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                )}

                <div className="space-y-2.5" role="radiogroup" aria-label={`Question ${current + 1} options`}>
                  {x.q.options.map((opt, i) => {
                    const on = picked === i;
                    return (
                      <button
                        key={i}
                        type="button"
                        role="radio"
                        aria-checked={on}
                        onClick={() => setAnswers((a) => ({ ...a, [x.q.id]: i }))}
                        className={`w-full text-left flex gap-3 items-start px-4 py-3 rounded-xl border transition-colors ${
                          on
                            ? "border-efe-accent bg-efe-accent-soft/60 ring-2 ring-efe-accent/30"
                            : "border-efe-line bg-white hover:border-efe-accent"
                        }`}
                      >
                        <span className="font-bold text-efe-accent-ink">{LETTERS[i]}</span>
                        <span className="text-efe-fg">{opt}</span>
                      </button>
                    );
                  })}
                </div>

                <div className="flex justify-between gap-3 pt-2">
                  <button
                    type="button"
                    onClick={() => setCurrent((c) => Math.max(0, c - 1))}
                    disabled={current === 0}
                    className="efe-btn efe-btn-secondary disabled:opacity-40"
                  >
                    Previous
                  </button>
                  {current < paperQs.length - 1 ? (
                    <button type="button" onClick={() => setCurrent((c) => c + 1)} className="efe-btn efe-btn-primary">
                      Next
                    </button>
                  ) : (
                    <button type="button" onClick={() => setConfirming(true)} className="efe-btn efe-btn-primary">
                      Hand in
                    </button>
                  )}
                </div>
              </fieldset>

              {/* Navigator */}
              <nav className="efe-card p-5" aria-label="Question navigator">
                <p className="text-xs font-bold uppercase tracking-wider text-efe-muted mb-3">Go to a question</p>
                <div className="grid grid-cols-8 sm:grid-cols-10 gap-2">
                  {paperQs.map((y, i) => {
                    const done = typeof answers[y.q.id] === "number";
                    return (
                      <button
                        key={y.q.id}
                        type="button"
                        onClick={() => setCurrent(i)}
                        aria-current={i === current ? "true" : undefined}
                        aria-label={`Question ${i + 1}${done ? ", answered" : ", not answered"}${flags[y.q.id] ? ", flagged" : ""}`}
                        className={`relative h-9 rounded-lg text-sm font-semibold border ${
                          i === current ? "ring-2 ring-efe-accent" : ""
                        } ${done ? "bg-efe-accent text-white border-efe-accent" : "bg-white text-efe-fg border-efe-line"}`}
                      >
                        {i + 1}
                        {flags[y.q.id] && (
                          <span className="absolute -top-1 -right-1 h-3 w-3 rounded-full bg-amber-400 border border-white" />
                        )}
                      </button>
                    );
                  })}
                </div>
                <div className="mt-4 flex justify-end">
                  <button type="button" onClick={() => setConfirming(true)} className="efe-btn efe-btn-secondary">
                    Hand in the paper
                  </button>
                </div>
              </nav>

              {confirming && (
                <div role="alertdialog" aria-labelledby="confirm-heading" className="efe-card p-6 border-2 border-efe-accent space-y-4">
                  <h2 id="confirm-heading" className="text-lg font-bold text-efe-fg">
                    Hand in your paper?
                  </h2>
                  <p className="text-sm text-efe-muted">
                    {answeredCount < paperQs.length
                      ? `You have ${paperQs.length - answeredCount} question${paperQs.length - answeredCount === 1 ? "" : "s"} not answered. In the real exam there is no penalty for a wrong answer, so it is worth answering every question.`
                      : "You have answered every question."}
                  </p>
                  <div className="flex gap-3">
                    <button type="button" onClick={finish} className="efe-btn efe-btn-primary">
                      Hand in
                    </button>
                    <button type="button" onClick={() => setConfirming(false)} className="efe-btn efe-btn-secondary">
                      Keep working
                    </button>
                  </div>
                </div>
              )}
            </div>
          );
        })()}

        {/* ---------- RESULTS ---------- */}
        {stage === "results" && (
          <div className="space-y-8">
            <section className="efe-card p-6 sm:p-8" aria-labelledby="score-heading">
              {timeUp && (
                <p className="mb-4 text-sm font-semibold text-red-700">Time is up. Your paper was handed in automatically.</p>
              )}
              <h2 id="score-heading" className="text-2xl font-bold font-display text-efe-fg">
                You scored {score} out of {paperQs.length} ({Math.round((score / paperQs.length) * 100)}%)
                {attempt > 1 ? ` on attempt ${attempt}` : ""}
              </h2>
              <p className="text-sm text-efe-muted mt-1">
                {levelInfo.label}. Grade thresholds change every exam series, so use this score to find your weak topics
                rather than as a grade.
              </p>

              <div className="mt-6 grid sm:grid-cols-2 gap-3">
                {bySection.map((r) => (
                  <div key={r.section.number} className="rounded-xl border border-efe-line p-3">
                    <div className="flex justify-between text-sm">
                      <span className="font-semibold text-efe-fg">
                        {r.section.number}. {r.section.title}
                      </span>
                      <span className="font-bold text-efe-accent-ink">
                        {r.right}/{r.total}
                      </span>
                    </div>
                    <div className="mt-2 h-2 bg-efe-bg rounded-full overflow-hidden">
                      <div className="h-full bg-efe-accent" style={{ width: `${(r.right / r.total) * 100}%` }} />
                    </div>
                  </div>
                ))}
              </div>

              {weakTopics.length > 0 && (
                <div className="mt-6">
                  <h3 className="text-sm font-bold uppercase tracking-wider text-efe-muted mb-2">Topics to go back to</h3>
                  <ul className="flex flex-wrap gap-2">
                    {weakTopics.map((t) => (
                      <li key={t.topic}>
                        <Link
                          href={`/courses/physics/${t.slug}`}
                          className="inline-block px-3 py-1.5 rounded-full text-sm border border-efe-line bg-efe-surface hover:border-efe-accent"
                        >
                          {numberFor(t, level)} {t.topicTitle}
                        </Link>
                      </li>
                    ))}
                  </ul>
                </div>
              )}

              <div className="mt-6 flex flex-wrap gap-3">
                <button type="button" onClick={retry} className="efe-btn efe-btn-primary">
                  Try this paper again (shuffled)
                </button>
                <button type="button" onClick={startNew} className="efe-btn efe-btn-secondary">
                  New paper
                </button>
                <button type="button" onClick={() => setStage("setup")} className="efe-btn efe-btn-secondary">
                  Change level
                </button>
              </div>
            </section>

            <section aria-labelledby="review-heading" className="space-y-5">
              <h2 id="review-heading" className="text-xl font-bold font-display text-efe-fg">
                Check your answers
              </h2>
              {paperQs.map((x, i) => {
                const picked = answers[x.q.id];
                const right = picked === x.q.answer;
                return (
                  <article key={x.q.id} className="efe-card p-5 sm:p-6 space-y-3">
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <span className="text-xs font-bold px-2.5 py-1 rounded-md bg-efe-bg border border-efe-line text-efe-muted">
                        Question {i + 1} · Topic {numberFor(x.topic, level)} {x.topic.topicTitle}
                      </span>
                      <span
                        className={`text-xs font-bold px-2.5 py-1 rounded-full ${
                          right ? "bg-emerald-50 text-emerald-800" : "bg-red-50 text-red-700"
                        }`}
                      >
                        {typeof picked !== "number" ? "Not answered" : right ? "Correct" : "Wrong"}
                      </span>
                    </div>
                    <p className="font-semibold text-efe-fg whitespace-pre-line">{x.q.question}</p>
                    <McqFigure figure={x.q.figure} />
                    <ul className="space-y-2">
                      {x.q.options.map((opt, j) => {
                        const isAns = j === x.q.answer;
                        const isPick = j === picked;
                        return (
                          <li
                            key={j}
                            className={`px-4 py-2.5 rounded-xl border text-sm ${
                              isAns
                                ? "border-emerald-600 bg-emerald-50"
                                : isPick
                                ? "border-red-500 bg-red-50"
                                : "border-efe-line bg-white text-efe-muted"
                            }`}
                          >
                            <span className="font-bold mr-2">{LETTERS[j]}</span>
                            {opt}
                            {(isAns || isPick) && (
                              <span className="block mt-1 text-xs text-efe-muted">{x.q.optionFeedback[j]}</span>
                            )}
                          </li>
                        );
                      })}
                    </ul>
                    <p className="text-sm text-efe-fg bg-efe-bg rounded-xl px-4 py-3">
                      <span className="font-bold">Explanation: </span>
                      {x.q.explanation}
                    </p>
                  </article>
                );
              })}
            </section>
          </div>
        )}
      </main>
    </div>
  );
}
