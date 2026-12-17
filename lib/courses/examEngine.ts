// Builds exam-style multiple-choice papers for any course in the exam registry.
// Pure functions, no React and no Firebase, so the paper logic can be tested on its own.
import { isFigureLabelOption, isNumericOption, type CourseMcq } from "./accountingSyllabus";
import type { ExamCourse, ExamLevel, ExamTopic } from "./examCourses";

export interface ExamQuestion {
  /** The question as shown in this attempt: options may be in a new order, with `answer` updated to match. */
  q: CourseMcq;
  /** The question as written in the bank. */
  original: CourseMcq;
  topic: ExamTopic;
}

type Random = () => number;

function shuffle<T>(items: T[], random: Random): T[] {
  const a = items.slice();
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(random() * (i + 1));
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a;
}

/** Shuffle, trying a few times to get an order different from `avoid` (when one is given). */
function shuffleAvoiding<T>(items: T[], random: Random, avoid?: T[]): T[] {
  let a = shuffle(items, random);
  for (let tries = 0; avoid && items.length > 1 && tries < 10; tries++) {
    if (a.some((x, i) => x !== avoid[i])) break;
    a = shuffle(items, random);
  }
  return a;
}

// Options that point at other options ("A and B", "none of the above") must keep their order.
const REFERS_TO_OTHER_OPTIONS =
  /\b(options? [A-D]|[A-D] and [A-D]|[A-D] or [A-D]|both [A-D]|all of the above|none of the above|all of these|none of these)\b/i;

/**
 * True when the options can be put in a new order without changing the question. Options that
 * are all numbers stay in order (as on printed papers), as do options that only name parts of a
 * figure ("Graph 1" to "Graph 4") and options that point at other options.
 */
export function canShuffleOptions(q: CourseMcq): boolean {
  if (q.options.every(isNumericOption)) return false;
  if (q.options.every(isFigureLabelOption)) return false;
  return !q.options.some((o) => REFERS_TO_OTHER_OPTIONS.test(o));
}

/** A copy of the question with its options (and their feedback) in a new order. */
export function withShuffledOptions<T extends CourseMcq>(q: T, random: Random, avoid?: number[]): T {
  if (!canShuffleOptions(q)) return q;
  const order = shuffleAvoiding([0, 1, 2, 3], random, avoid);
  return {
    ...q,
    options: order.map((i) => q.options[i]) as T["options"],
    optionFeedback: order.map((i) => q.optionFeedback[i]) as T["optionFeedback"],
    answer: order.indexOf(q.answer) as T["answer"],
  };
}

function optionOrder(shown: CourseMcq, original: CourseMcq): number[] {
  return shown.options.map((o) => original.options.indexOf(o));
}

/** Whether a question is for this level. Questions with no `levels` list are for every level. */
export function questionInLevel(q: CourseMcq, level: string): boolean {
  const levels = (q as { levels?: string[] }).levels;
  return !levels || levels.includes(level);
}

/** Topics in the student's syllabus that have questions for their level, with those questions. */
export function examPool(pool: CourseMcq[], course: ExamCourse, level: ExamLevel) {
  return course.topics
    .filter((t) => t.levels.includes(level.id))
    .map((topic) => ({
      topic,
      questions: pool.filter((q) => q.topic === topic.topic && questionInLevel(q, level.id)),
    }))
    .filter((x) => x.questions.length > 0);
}

/**
 * A new paper with the same number of questions as the real one. Questions are spread across
 * as many topics as possible: topics are taken in a random order, one question each, and only
 * when every topic has given one does a topic give a second. No question repeats. The questions
 * are then put in a random order, and each question's options are shuffled where that is safe.
 */
export function buildExam(
  pool: CourseMcq[],
  course: ExamCourse,
  level: ExamLevel,
  random: Random = Math.random
): ExamQuestion[] {
  const topics = examPool(pool, course, level).map((x) => ({ topic: x.topic, left: shuffle(x.questions, random) }));
  const total = Math.min(level.questions, topics.reduce((n, x) => n + x.left.length, 0));
  const picked: { original: CourseMcq; topic: ExamTopic }[] = [];
  while (picked.length < total) {
    for (const x of shuffle(topics, random)) {
      if (picked.length >= total) break;
      const q = x.left.pop();
      if (q) picked.push({ original: q, topic: x.topic });
    }
  }
  return shuffle(picked, random).map((x) => ({ ...x, q: withShuffledOptions(x.original, random) }));
}

/**
 * The same questions again for another attempt: a new question order and new option orders,
 * each different from the previous attempt wherever possible.
 */
export function reshuffleExam(previous: ExamQuestion[], random: Random = Math.random): ExamQuestion[] {
  return shuffleAvoiding(previous, random, previous).map((x) => ({
    ...x,
    q: withShuffledOptions(x.original, random, optionOrder(x.q, x.original)),
  }));
}
