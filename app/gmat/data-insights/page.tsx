import type { Metadata } from "next";
import DataInsightsPractice from "./DataInsightsPractice";
import JsonLd, { breadcrumbLd } from "@/components/JsonLd";

export const metadata: Metadata = {
  title: "GMAT Data Insights Practice — DS, MSR, Table & Graphics | EduForEveryone",
  description: "Free GMAT Focus Data Insights practice: Data Sufficiency, Multi-Source Reasoning, Table Analysis, Graphics Interpretation and Two-Part Analysis. 10 questions per session, explanations, estimated score.",
  alternates: { canonical: "https://eduforeveryone.com/gmat/data-insights" },
  openGraph: {
    title: "GMAT Data Insights Practice | EduForEveryone",
    description: "Free GMAT Focus Data Insights practice across all five question formats with explanations.",
    url: "https://eduforeveryone.com/gmat/data-insights",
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
        { name: "Data Insights", path: "/gmat/data-insights" },
      ])} />
      <DataInsightsPractice />
      <section className="max-w-4xl mx-auto px-4 sm:px-6 py-10">
        <h1 className="text-xl font-bold text-gray-900 mb-3 font-display">GMAT Data Insights practice</h1>
        <p className="text-sm text-gray-600 leading-relaxed mb-3">
          This page covers all five question types in the Data Insights section of the GMAT Focus Edition: Data Sufficiency, Multi-Source Reasoning, Table Analysis, Graphics Interpretation and Two-Part Analysis.
        </p>
        <p className="text-sm text-gray-600 leading-relaxed mb-3">
          Each session gives you 10 questions picked at random, with a 22 minute timer. You can also practise without the timer. At the end you see an estimated section score and an explanation for every question.
        </p>
      </section>
    </>
  );
}
