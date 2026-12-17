import {
  ALL_O_LEVEL_TOPICS,
  O_LEVEL_ACCOUNTING_SECTIONS,
} from "@/lib/courses/accountingSyllabus";
import { oLevelAccountingMcqs } from "@/lib/courses/oLevelAccountingMcqs";
import {
  ALL_O_LEVEL_BIOLOGY_TOPICS,
  O_LEVEL_BIOLOGY_SECTIONS,
} from "@/lib/courses/biologySyllabus";
import { oLevelBiologyMcqs } from "@/lib/courses/oLevelBiologyMcqs";
import {
  ALL_MATHS_TOPICS,
  MATHS_SECTIONS,
  topicsForLevel as mathsTopicsForLevel,
} from "@/lib/courses/mathsSyllabus";
import { mathsMcqs } from "@/lib/courses/mathsMcqs";
import {
  ALL_PHYSICS_TOPICS,
  PHYSICS_SECTIONS,
  topicsForLevel as physicsTopicsForLevel,
} from "@/lib/courses/physicsSyllabus";
import { physicsMcqs } from "@/lib/courses/physicsMcqs";

export interface CourseStat {
  id: "accounting" | "biology" | "mathematics" | "physics";
  name: string;
  title: string;
  eyebrow: string;
  href: string;
  icon: string;
  topics: number;
  oLevelTopics: number;
  coreTopics: number;
  extendedTopics: number;
  sections: number;
  mcqs: number;
  hasNotes: boolean;
  hasFlashcards: boolean;
  hasMcqs: boolean;
  hasAiTutor: boolean;
}

export const COURSE_STATS: Record<CourseStat["id"], CourseStat> = {
  accounting: {
    id: "accounting",
    name: "O Level and IGCSE Accounting (7707 and 0452)",
    title: "Cambridge O Level and IGCSE Accounting",
    eyebrow: "O Level 7707 · IGCSE 0452",
    href: "/courses/accounting",
    icon: "📊",
    topics: ALL_O_LEVEL_TOPICS.length,
    oLevelTopics: ALL_O_LEVEL_TOPICS.length,
    coreTopics: ALL_O_LEVEL_TOPICS.length,
    extendedTopics: ALL_O_LEVEL_TOPICS.length,
    sections: O_LEVEL_ACCOUNTING_SECTIONS.length,
    mcqs: oLevelAccountingMcqs.length,
    hasNotes: true,
    hasFlashcards: true,
    hasMcqs: oLevelAccountingMcqs.length > 0,
    hasAiTutor: true,
  },
  biology: {
    id: "biology",
    name: "O Level and IGCSE Biology (5090 and 0610)",
    title: "Cambridge O Level and IGCSE Biology",
    eyebrow: "O Level 5090 · IGCSE 0610",
    href: "/courses/biology",
    icon: "🧬",
    topics: ALL_O_LEVEL_BIOLOGY_TOPICS.length,
    oLevelTopics: ALL_O_LEVEL_BIOLOGY_TOPICS.length,
    coreTopics: ALL_O_LEVEL_BIOLOGY_TOPICS.length,
    extendedTopics: ALL_O_LEVEL_BIOLOGY_TOPICS.length,
    sections: O_LEVEL_BIOLOGY_SECTIONS.length,
    mcqs: oLevelBiologyMcqs.length,
    hasNotes: true,
    hasFlashcards: true,
    hasMcqs: oLevelBiologyMcqs.length > 0,
    hasAiTutor: true,
  },
  mathematics: {
    id: "mathematics",
    name: "O Level and IGCSE Mathematics (4024 and 0580)",
    title: "Cambridge O Level and IGCSE Mathematics",
    eyebrow: "O Level 4024 · IGCSE 0580",
    href: "/courses/mathematics",
    icon: "🧮",
    topics: ALL_MATHS_TOPICS.length,
    oLevelTopics: mathsTopicsForLevel("olevel").length,
    coreTopics: mathsTopicsForLevel("core").length,
    extendedTopics: mathsTopicsForLevel("extended").length,
    sections: MATHS_SECTIONS.length,
    mcqs: mathsMcqs.length,
    hasNotes: true,
    hasFlashcards: true,
    hasMcqs: mathsMcqs.length > 0,
    hasAiTutor: true,
  },
  physics: {
    id: "physics",
    name: "O Level and IGCSE Physics (5054 and 0625)",
    title: "Cambridge O Level and IGCSE Physics",
    eyebrow: "O Level 5054 · IGCSE 0625",
    href: "/courses/physics",
    icon: "⚛️",
    topics: ALL_PHYSICS_TOPICS.length,
    oLevelTopics: physicsTopicsForLevel("olevel").length,
    coreTopics: physicsTopicsForLevel("core").length,
    extendedTopics: physicsTopicsForLevel("extended").length,
    sections: PHYSICS_SECTIONS.length,
    mcqs: physicsMcqs.length,
    hasNotes: true,
    hasFlashcards: true,
    hasMcqs: physicsMcqs.length > 0,
    hasAiTutor: true,
  },
};

export const CAMBRIDGE_COURSES: CourseStat[] = [
  COURSE_STATS.accounting,
  COURSE_STATS.biology,
  COURSE_STATS.mathematics,
  COURSE_STATS.physics,
];

export const TOTAL_CAMBRIDGE_TOPICS = CAMBRIDGE_COURSES.reduce(
  (sum, c) => sum + c.topics,
  0
);
