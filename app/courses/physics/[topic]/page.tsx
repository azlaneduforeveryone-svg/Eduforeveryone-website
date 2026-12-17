import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { physicsMcqsByTopic } from "@/lib/courses/physicsMcqs";
import { ALL_PHYSICS_TOPICS, getPhysicsTopicBySlug } from "@/lib/courses/physicsSyllabus";
import { getPhysicsNotes } from "@/lib/courses/physicsNotes";
import { getPhysicsRevision } from "@/lib/courses/physicsRevision";
import { splitOLevelNotes } from "@/lib/courses/notesSplit";
import TopicPageClient from "./TopicPageClient";

export const dynamicParams = false;

export function generateStaticParams() {
  return ALL_PHYSICS_TOPICS.map((t) => ({ topic: t.slug }));
}

function syllabusLabel(meta: NonNullable<ReturnType<typeof getPhysicsTopicBySlug>>): string {
  const parts = [];
  if (meta.oLevel) parts.push(`O Level 5054 topic ${meta.oLevel}`);
  if (meta.igcse !== "none") parts.push(`IGCSE 0625 topic ${meta.topic}${meta.igcse === "extended" ? " (Extended)" : ""}`);
  return parts.join(", ");
}

export async function generateMetadata({ params }: { params: { topic: string } }): Promise<Metadata> {
  const meta = getPhysicsTopicBySlug(decodeURIComponent(params.topic));
  if (!meta) return { title: "Topic Not Found | EduForEveryone" };
  const title = `${meta.topicTitle}: O Level and IGCSE Physics | EduForEveryone`;
  const url = `https://eduforeveryone.com/courses/physics/${meta.slug}`;
  return {
    title,
    // Keep "coming soon" pages out of search results until the notes are written.
    robots: { index: Boolean(getPhysicsNotes(meta.topic)), follow: true },
    description: `${meta.topicTitle} for Cambridge ${syllabusLabel(meta)}. Plain English notes, labelled diagrams, real-life examples solved step by step and flashcards.`,
    alternates: { canonical: url },
    openGraph: {
      title,
      description: `Free lesson on ${meta.topicTitle} for ${syllabusLabel(meta)}.`,
      url,
      siteName: "EduForEveryone",
      type: "article",
      images: [
        {
          url: `/api/og?subject=Physics&code=${encodeURIComponent("O Level 5054 / IGCSE 0625")}&topic=${encodeURIComponent(meta.topic)}&title=${encodeURIComponent(meta.topicTitle)}`,
          width: 1200,
          height: 630,
          alt: `${meta.topic} ${meta.topicTitle}`,
        },
      ],
    },
  };
}

export default function PhysicsTopicPage({ params }: { params: { topic: string } }) {
  const topicMeta = getPhysicsTopicBySlug(decodeURIComponent(params.topic));
  if (!topicMeta) notFound();

  const { intro: notesIntro, body: notesBody } = splitOLevelNotes(getPhysicsNotes(topicMeta.topic));

  return (
    <TopicPageClient
      topicMeta={{ ...topicMeta, notes: notesBody }}
      topicQuestions={physicsMcqsByTopic(topicMeta.topic)}
      revision={getPhysicsRevision(topicMeta.topic)}
      notesIntro={notesIntro ?? null}
    />
  );
}
