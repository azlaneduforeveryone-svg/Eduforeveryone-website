// Builds an exam-style multiple-choice paper from the Physics topic questions.
// Pure functions, no React, so the paper logic can be tested on its own.
import type { PhysicsMcq } from "./physicsMcqs";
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

export interface ExamOptions {
  level: PhysicsLevel;
  /** Number of questions in the paper. */
  count: number;
  /** Section numbers to include (1 to 6). Empty means all sections. */
  sections: number[];
  /** Random number source in [0, 1). Defaults to Math.random. */
  random?: () => number;
}

export interface ExamQuestion {
  q: PhysicsMcq;
  topic: PhysicsTopicMeta;
}

function shuffle<T>(items: T[], random: () => number): T[] {
  const a = items.slice();
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(random() * (i + 1));
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a;
}

/**
 * Topics in the student's syllabus (and chosen sections) that have questions for their level,
 * with those questions.
 */
export function examPool(pool: PhysicsMcq[], level: PhysicsLevel, sections: number[]) {
  return ALL_PHYSICS_TOPICS.filter(
    (t) => inLevel(t, level) && (sections.length === 0 || sections.includes(t.section))
  )
    .map((topic) => ({ topic, questions: pool.filter((q) => q.topic === topic.topic && q.levels.includes(level)) }))
    .filter((x) => x.questions.length > 0);
}

/**
 * Picks questions spread across as many topics as possible: topics are taken in a random
 * order, one question each, and only when every topic has given one does a topic give a
 * second. No question repeats. The paper is then put in syllabus order, as in the real papers.
 */
export function buildPhysicsExam(pool: PhysicsMcq[], opts: ExamOptions): ExamQuestion[] {
  const random = opts.random ?? Math.random;
  const topics = examPool(pool, opts.level, opts.sections).map((x) => ({
    topic: x.topic,
    left: shuffle(x.questions, random),
  }));
  const total = Math.min(opts.count, topics.reduce((n, x) => n + x.left.length, 0));
  const picked: ExamQuestion[] = [];
  while (picked.length < total) {
    for (const x of shuffle(topics, random)) {
      if (picked.length >= total) break;
      const q = x.left.pop();
      if (q) picked.push({ q, topic: x.topic });
    }
  }
  const order = new Map(ALL_PHYSICS_TOPICS.map((t, i) => [t.topic, i]));
  return picked.sort((a, b) => order.get(a.topic.topic)! - order.get(b.topic.topic)!);
}

/** Time allowed, scaled from the real paper for shorter papers, rounded up to whole minutes. */
export function examMinutes(level: PhysicsLevel, count: number): number {
  const p = PHYSICS_PAPERS[level];
  return Math.ceil((p.minutes * count) / p.questions);
}
