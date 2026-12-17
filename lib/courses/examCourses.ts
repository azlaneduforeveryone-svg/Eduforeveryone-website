// The courses that have an exam-style MCQ practice paper, with the real paper for each level.
//
// To add a future course: write its MCQ bank (each question has `topic`, and `levels` if the
// course has more than one level), then add one entry below and one page at
// app/courses/<course>/practice-exam/page.tsx that renders <PracticeExam courseId="..." />.
// Everything else (paper builder, saving results, student history, admin dashboard) works
// from this list.
import type { CourseMcq } from "./accountingSyllabus";
import { O_LEVEL_ACCOUNTING_SECTIONS, ALL_O_LEVEL_TOPICS } from "./accountingSyllabus";
import { O_LEVEL_BIOLOGY_SECTIONS, ALL_O_LEVEL_BIOLOGY_TOPICS, inBiologyLevel } from "./biologySyllabus";
import { PHYSICS_SECTIONS, ALL_PHYSICS_TOPICS, inLevel as inPhysicsLevel, numberFor } from "./physicsSyllabus";

export interface ExamLevel {
  id: string;
  /** Shown in the level switch and on results, e.g. "IGCSE Extended (0610)". */
  label: string;
  /** The real Cambridge paper this practice paper copies. */
  paper: string;
  questions: number;
  minutes: number;
}

export interface ExamTopic {
  /** Topic number as used in the question bank, e.g. "4.2.1". */
  topic: string;
  section: number;
  title: string;
  href: string;
  /** Levels (ExamLevel ids) whose syllabus includes this topic. */
  levels: string[];
  /** Topic number to show for a level (some syllabuses number topics differently). */
  numberFor: (level: string) => string;
}

export interface ExamCourse {
  id: string;
  /** Short subject name, e.g. "Physics". */
  name: string;
  /** Full course name, e.g. "O Level and IGCSE Physics". */
  title: string;
  codes: string;
  hubHref: string;
  examHref: string;
  levels: ExamLevel[];
  /** Browser storage key shared with the course hub, so the level the student chose there is used. */
  levelStorageKey?: string;
  sections: { number: number; title: string }[];
  topics: ExamTopic[];
  /** Loads the question bank only when a paper is started, so pages stay small. */
  load: () => Promise<CourseMcq[]>;
}

const sectionsOf = (s: { number: number; title: string }[]) => s.map(({ number, title }) => ({ number, title }));

export const EXAM_COURSES: ExamCourse[] = [
  {
    id: "accounting",
    name: "Accounting",
    title: "O Level and IGCSE Accounting",
    codes: "7707 and 0452",
    hubHref: "/courses/accounting",
    examHref: "/courses/accounting/practice-exam",
    levels: [
      {
        id: "all",
        label: "O Level 7707 and IGCSE 0452",
        paper: "Paper 1 Multiple Choice (7707 and 0452, from 2027)",
        questions: 40,
        minutes: 90,
      },
    ],
    sections: sectionsOf(O_LEVEL_ACCOUNTING_SECTIONS),
    topics: ALL_O_LEVEL_TOPICS.map((t) => ({
      topic: t.topic,
      section: t.section,
      title: t.topicTitle,
      href: `/courses/accounting/o-level/${t.slug}`,
      levels: ["all"],
      numberFor: () => t.topic,
    })),
    load: () => import("./oLevelAccountingMcqs").then((m) => m.oLevelAccountingMcqs),
  },
  {
    id: "biology",
    name: "Biology",
    title: "O Level and IGCSE Biology",
    codes: "5090 and 0610",
    hubHref: "/courses/biology",
    examHref: "/courses/biology/practice-exam",
    levelStorageKey: "efe-biology-level",
    levels: [
      { id: "olevel", label: "O Level Biology (5090)", paper: "O Level 5090 Paper 1 Multiple Choice", questions: 40, minutes: 60 },
      { id: "core", label: "IGCSE Biology Core (0610)", paper: "IGCSE 0610 Paper 1 Multiple Choice (Core)", questions: 40, minutes: 45 },
      { id: "extended", label: "IGCSE Biology Extended (0610)", paper: "IGCSE 0610 Paper 2 Multiple Choice (Extended)", questions: 40, minutes: 45 },
    ],
    sections: sectionsOf(O_LEVEL_BIOLOGY_SECTIONS),
    topics: ALL_O_LEVEL_BIOLOGY_TOPICS.map((t) => ({
      topic: t.topic,
      section: t.section,
      title: t.topicTitle,
      href: `/courses/biology/o-level/${t.slug}`,
      levels: (["olevel", "core", "extended"] as const).filter((l) => inBiologyLevel(t, l)),
      numberFor: () => t.topic,
    })),
    load: () => import("./oLevelBiologyMcqs").then((m) => m.oLevelBiologyMcqs),
  },
  {
    id: "physics",
    name: "Physics",
    title: "O Level and IGCSE Physics",
    codes: "5054 and 0625",
    hubHref: "/courses/physics",
    examHref: "/courses/physics/practice-exam",
    levelStorageKey: "efe-physics-level",
    levels: [
      { id: "olevel", label: "O Level Physics (5054)", paper: "O Level 5054 Paper 1 Multiple Choice", questions: 40, minutes: 60 },
      { id: "core", label: "IGCSE Physics Core (0625)", paper: "IGCSE 0625 Paper 1 Multiple Choice (Core)", questions: 40, minutes: 45 },
      { id: "extended", label: "IGCSE Physics Extended (0625)", paper: "IGCSE 0625 Paper 2 Multiple Choice (Extended)", questions: 40, minutes: 45 },
    ],
    sections: sectionsOf(PHYSICS_SECTIONS),
    topics: ALL_PHYSICS_TOPICS.map((t) => ({
      topic: t.topic,
      section: t.section,
      title: t.topicTitle,
      href: `/courses/physics/${t.slug}`,
      levels: (["olevel", "core", "extended"] as const).filter((l) => inPhysicsLevel(t, l)),
      numberFor: (l: string) => numberFor(t, l as "olevel" | "core" | "extended"),
    })),
    load: () => import("./physicsMcqs").then((m) => m.physicsMcqs),
  },
];

export function getExamCourse(id: string): ExamCourse | undefined {
  return EXAM_COURSES.find((c) => c.id === id);
}

export function getExamLevel(course: ExamCourse, id: string | null | undefined): ExamLevel {
  return course.levels.find((l) => l.id === id) ?? course.levels[0];
}
