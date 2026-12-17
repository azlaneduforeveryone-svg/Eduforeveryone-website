import type { Metadata } from "next";
import { mcqsByTopic, oLevelAccountingMcqs } from "@/lib/courses/oLevelAccountingMcqs";
import {
  O_LEVEL_ACCOUNTING_SECTIONS,
  type AccountingSectionMeta,
  type AccountingTopicMeta,
} from "@/lib/courses/accountingSyllabus";
import { getOLevelNotes } from "@/lib/courses/oLevelAccountingNotes";
import { COURSE_STATS } from "@/lib/courses/courseStats";
import AccountingHubClient from "./AccountingHubClient";

export interface AccountingHubTopic extends AccountingTopicMeta {
  hasQuiz: boolean;
}

export interface AccountingHubSection extends Omit<AccountingSectionMeta, "topics"> {
  topics: AccountingHubTopic[];
}

export const metadata: Metadata = {
  title: "Cambridge O Level and IGCSE Accounting (7707, 0452): Free Course | EduForEveryone",
  description: `Master all ${COURSE_STATS.accounting.topics} topics of the Cambridge O Level Accounting 7707 and IGCSE Accounting 0452 syllabus with concise notes, flashcards, mind maps and ${COURSE_STATS.accounting.mcqs} practice multiple-choice questions.`,
  alternates: {
    canonical: "https://eduforeveryone.com/courses/accounting",
  },
  openGraph: {
    title: "Cambridge O Level and IGCSE Accounting (7707, 0452) | EduForEveryone",
    description: `Free O Level 7707 and IGCSE 0452 Accounting course covering all ${COURSE_STATS.accounting.sections} syllabus sections and ${COURSE_STATS.accounting.topics} topics with interactive quizzes and progress tracking.`,
    url: "https://eduforeveryone.com/courses/accounting",
    siteName: "EduForEveryone",
    type: "website",
    images: [{ url: "/api/og?subject=Accounting&code=O+Level+7707+%2F+IGCSE+0452&title=Cambridge+O+Level+and+IGCSE+Accounting", width: 1200, height: 630, alt: "Cambridge O Level and IGCSE Accounting" }],
  },
};

export default function AccountingHubPage() {
  // Derive topicTitle directly from oLevelAccountingMcqs on the server
  // so the client component receives only lightweight section/topic metadata.
  const titleMap = new Map<string, string>();
  for (const q of oLevelAccountingMcqs) {
    if (!titleMap.has(q.topic)) {
      titleMap.set(q.topic, q.topicTitle);
    }
  }

  const sections: AccountingHubSection[] = O_LEVEL_ACCOUNTING_SECTIONS.map((sec) => ({
    ...sec,
    topics: sec.topics.map((t) => ({
      ...t,
      topicTitle: titleMap.get(t.topic) || t.topicTitle,
      // The hub only checks whether notes exist (for progress status),
      // so send a short marker instead of the full notes text.
      notes: (getOLevelNotes(t.topic) || t.notes) ? "available" : undefined,
      hasQuiz: mcqsByTopic(t.topic).length > 0,
    })),
  }));

  return <AccountingHubClient sections={sections} />;
}

