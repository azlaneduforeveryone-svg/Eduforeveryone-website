import type { Metadata } from "next";
import VerbalPractice from "./VerbalPractice";
import JsonLd, { breadcrumbLd } from "@/components/JsonLd";

export const metadata: Metadata = {
  title: "GMAT Verbal Reasoning Practice — Free CR & RC | EduForEveryone",
  description: "Free GMAT Focus Verbal Reasoning practice with Critical Reasoning and Reading Comprehension. 10 random questions per session, full explanations, estimated section score. No sign-up.",
  alternates: { canonical: "https://eduforeveryone.com/gmat/verbal" },
  openGraph: {
    title: "GMAT Verbal Practice | EduForEveryone",
    description: "Free GMAT Focus Verbal Reasoning practice with Critical Reasoning and Reading Comprehension.",
    url: "https://eduforeveryone.com/gmat/verbal",
    siteName: "EduForEveryone",
    type: "website",
  },
};

export default function Page() {
  return (
    <>
      <JsonLd data={breadcrumbLd([
        { name: "Home", path: "/" },
        { name: "GMAT", path: "/gmat" },
        { name: "Verbal Reasoning", path: "/gmat/verbal" },
      ])} />
      <VerbalPractice />
      <section className="max-w-4xl mx-auto px-4 sm:px-6 py-10">
        <h1 className="text-xl font-bold text-gray-900 mb-3 font-display">GMAT Verbal Reasoning practice</h1>
        <p className="text-sm text-gray-600 leading-relaxed mb-3">
          This page covers both question types in the Verbal Reasoning section of the GMAT Focus Edition. Critical Reasoning asks you to judge a short argument. Reading Comprehension asks you about a longer passage.
        </p>
        <p className="text-sm text-gray-600 leading-relaxed mb-3">
          Each session gives you 10 questions picked at random, with a 22 minute timer. You can also practise without the timer. At the end you see an estimated section score and an explanation for every question.
        </p>
      </section>
    </>
  );
}
