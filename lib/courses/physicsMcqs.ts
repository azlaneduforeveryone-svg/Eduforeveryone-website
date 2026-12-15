// Cambridge Physics practice MCQs (O Level 5054 and IGCSE 0625). Questions are added
// after the notes for each section. Keyed by IGCSE 0625 topic number.
// Independent material: not produced or endorsed by Cambridge University Press & Assessment.
import type { McqTable } from "./oLevelAccountingMcqs";

export interface PhysicsMcq {
  id: string;
  topic: string;
  level: "Physics 5054/0625";
  /** Which syllabuses this question is for: O Level 5054, IGCSE 0625 Core, IGCSE 0625 Extended. */
  levels: ("olevel" | "core" | "extended")[];
  question: string;
  table?: McqTable;
  options: [string, string, string, string];
  optionFeedback: [string, string, string, string];
  answer: 0 | 1 | 2 | 3;
  explanation: string;
  difficulty: "easy" | "medium" | "hard";
  type: "concept" | "calculation" | "diagram" | "practical";
}

export const physicsMcqs: PhysicsMcq[] = [];

export const physicsMcqsByTopic = (topic: string): PhysicsMcq[] =>
  physicsMcqs.filter((q) => q.topic === topic);
