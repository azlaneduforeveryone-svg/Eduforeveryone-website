import type { Metadata } from "next";
import {
  PHYSICS_SECTIONS,
  type PhysicsSectionMeta,
  type PhysicsTopicMeta,
} from "@/lib/courses/physicsSyllabus";
import { getPhysicsNotes } from "@/lib/courses/physicsNotes";
import { physicsMcqsByTopic } from "@/lib/courses/physicsMcqs";
import PhysicsHubClient from "./PhysicsHubClient";

export interface PhysicsHubTopic extends PhysicsTopicMeta {
  hasNotes: boolean;
  hasQuiz: boolean;
}

export interface PhysicsHubSection extends Omit<PhysicsSectionMeta, "topics"> {
  topics: PhysicsHubTopic[];
}

export const metadata: Metadata = {
  title: "Cambridge O Level and IGCSE Physics (5054, 0625): Free Course | EduForEveryone",
  description:
    "Free course for Cambridge O Level Physics 5054 and IGCSE Physics 0625, Core and Extended. Plain English notes, labelled diagrams, real-life examples solved step by step, mind maps and flashcards.",
  alternates: { canonical: "https://eduforeveryone.com/courses/physics" },
  openGraph: {
    title: "Cambridge O Level and IGCSE Physics | EduForEveryone",
    description:
      "One free course for O Level Physics 5054 and IGCSE Physics 0625, with real-life examples solved step by step.",
    url: "https://eduforeveryone.com/courses/physics",
    siteName: "EduForEveryone",
    type: "website",
    images: [{ url: "/api/og?subject=Physics&code=O+Level+5054+%2F+IGCSE+0625&title=Cambridge+O+Level+and+IGCSE+Physics", width: 1200, height: 630, alt: "Cambridge O Level and IGCSE Physics" }],
  },
};

export default function PhysicsHubPage() {
  const sections: PhysicsHubSection[] = PHYSICS_SECTIONS.map((sec) => ({
    ...sec,
    topics: sec.topics.map((t) => ({
      ...t,
      hasNotes: Boolean(getPhysicsNotes(t.topic)),
      hasQuiz: physicsMcqsByTopic(t.topic).length > 0,
    })),
  }));

  return <PhysicsHubClient sections={sections} />;
}
