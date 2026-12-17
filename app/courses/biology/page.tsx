import type { Metadata } from "next";
import {
  O_LEVEL_BIOLOGY_SECTIONS,
  type BiologySectionMeta,
  type BiologyTopicMeta,
} from "@/lib/courses/biologySyllabus";
import { getBiologyNotes } from "@/lib/courses/oLevelBiologyNotes";
import { biologyMcqsByTopic } from "@/lib/courses/oLevelBiologyMcqs";
import { COURSE_STATS } from "@/lib/courses/courseStats";
import BiologyHubClient from "./BiologyHubClient";

export interface BiologyHubTopic extends BiologyTopicMeta {
  hasNotes: boolean;
  hasQuiz: boolean;
}

export interface BiologyHubSection extends Omit<BiologySectionMeta, "topics"> {
  topics: BiologyHubTopic[];
}

export const metadata: Metadata = {
  title: "Cambridge O Level and IGCSE Biology (5090, 0610): Free Course | EduForEveryone",
  description: `One free course for Cambridge O Level Biology 5090 and IGCSE Biology 0610 (Core and Extended), exams 2026 to 2028: ${COURSE_STATS.biology.topics} topics with notes, mind maps, flashcards and ${COURSE_STATS.biology.mcqs} practice questions for your syllabus.`,
  alternates: {
    canonical: "https://eduforeveryone.com/courses/biology",
  },
  openGraph: {
    title: "Cambridge O Level and IGCSE Biology (5090, 0610) | EduForEveryone",
    description:
      "Free O Level Biology 5090 and IGCSE Biology 0610 course for exams in 2026, 2027 and 2028.",
    url: "https://eduforeveryone.com/courses/biology",
    siteName: "EduForEveryone",
    type: "website",
    images: [{ url: "/api/og?subject=Biology&code=O+Level+5090+%2F+IGCSE+0610&title=Cambridge+O+Level+and+IGCSE+Biology", width: 1200, height: 630, alt: "Cambridge O Level and IGCSE Biology" }],
  },
};

export default function BiologyHubPage() {
  const sections: BiologyHubSection[] = O_LEVEL_BIOLOGY_SECTIONS.map((sec) => ({
    ...sec,
    topics: sec.topics.map((t) => ({
      ...t,
      hasNotes: Boolean(getBiologyNotes(t.topic)),
      hasQuiz: biologyMcqsByTopic(t.topic).length > 0,
    })),
  }));

  return <BiologyHubClient sections={sections} />;
}
