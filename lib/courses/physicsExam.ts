// Builds an exam-style multiple-choice paper from the Physics topic questions.
// Pure functions, no React, so the paper logic can be tested on its own.
import type { PhysicsMcq } from "./physicsMcqs";
import { isFigureLabelOption } from "./accountingSyllabus";
import {
  ALL_PHYSICS_TOPICS,
  inLevel,
  type PhysicsLevel,
  type PhysicsTopicMeta,
} from "./physicsSyllabus";

/** Length and time of the real Cambridge multiple-choice papers (2026 to 2028 syllabuses). */
export const PHYSICS_PAPERS: Record<PhysicsLevel, { paper: string; questions: number; minutes: number }> = {
  olevel: { paper: "O Level 5054 Paper 1", questions: 40, minutes: 60 },
  core: { paper: "IGCSE 0625 Paper 1 (Core)", questions: 40, minutes: 45 },
  extended: { paper: "IGCSE 0625 Paper 2 (Extended)", questions: 40, minutes: 45 },
};

export interface ExamQuestion {
  /** The question as shown in this attempt: options may be in a new order, with `answer` updated to match. */
  q: PhysicsMcq;
  /** The question as written in the bank. */
  original: PhysicsMcq;
  topic: PhysicsTopicMeta;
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

/** True when the options can be put in a new order without changing the meaning of the question. */
export function canShuffleOptions(q: PhysicsMcq): boolean {
  if (q.options.every(isFigureLabelOption)) return false; // "Graph 1" to "Graph 4" stay in order
  return !q.options.some((o) => REFERS_TO_OTHER_OPTIONS.test(o));
}

/** A copy of the question with its options (and their feedback) in a new order. */
export function withShuffledOptions(q: PhysicsMcq, random: Random, avoid?: number[]): PhysicsMcq {
  if (!canShuffleOptions(q)) return q;
  const order = shuffleAvoiding(
    q.options.map((_, i) => i),
    random,
    avoid
  );
  return {
    ...q,
    options: order.map((i) => q.options[i]) as PhysicsMcq["options"],
    optionFeedback: order.map((i) => q.optionFeedback[i]) as PhysicsMcq["optionFeedback"],
    answer: order.indexOf(q.answer) as PhysicsMcq["answer"],
  };
}

/** The order of the original options as they appear in a shown question. */
function optionOrder(shown: PhysicsMcq, original: PhysicsMcq): number[] {
  return shown.options.map((o) => original.options.indexOf(o));
}

/**
 * Topics in the student's syllabus that have questions for their level, with those questions.
 */
export function examPool(pool: PhysicsMcq[], level: PhysicsLevel) {
  return ALL_PHYSICS_TOPICS.filter((t) => inLevel(t, level))
    .map((topic) => ({ topic, questions: pool.filter((q) => q.topic === topic.topic && q.levels.includes(level)) }))
    .filter((x) => x.questions.length > 0);
}

/**
 * A new paper with the same number of questions as the real one. Questions are spread across
 * as many topics as possible: topics are taken in a random order, one question each, and only
 * when every topic has given one does a topic give a second. No question repeats. The questions
 * are then put in a random order, and each question's options are shuffled.
 */
export function buildPhysicsExam(pool: PhysicsMcq[], level: PhysicsLevel, random: Random = Math.random): ExamQuestion[] {
  const topics = examPool(pool, level).map((x) => ({ topic: x.topic, left: shuffle(x.questions, random) }));
  const total = Math.min(PHYSICS_PAPERS[level].questions, topics.reduce((n, x) => n + x.left.length, 0));
  const picked: { original: PhysicsMcq; topic: PhysicsTopicMeta }[] = [];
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
