import type { Metadata } from "next";
import QuantPractice from "./QuantPractice";
import JsonLd, { breadcrumbLd } from "@/components/JsonLd";

export const metadata: Metadata = {
  title: "GMAT Quantitative Reasoning Practice — Free Problem Solving | EduForEveryone",
  description: "Free GMAT Focus Quantitative Reasoning practice. 10 random Problem Solving questions per session with detailed explanations and an estimated section score. No sign-up.",
  alternates: { canonical: "https://eduforeveryone.com/gmat/quant" },
  openGraph: {
    title: "GMAT Quant Practice | EduForEveryone",
    description: "Free GMAT Focus Quantitative Reasoning practice with explanations and estimated scoring.",
    url: "https://eduforeveryone.com/gmat/quant",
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
        { name: "Quantitative Reasoning", path: "/gmat/quant" },
      ])} />
      <QuantPractice />
      <section className="max-w-4xl mx-auto px-4 sm:px-6 py-10">
        <h1 className="text-xl font-bold text-gray-900 mb-3 font-display">GMAT Quantitative Reasoning practice</h1>
        <p className="text-sm text-gray-600 leading-relaxed mb-3">
          This page has Problem Solving questions for the Quantitative Reasoning section of the GMAT Focus Edition. They test arithmetic and algebra, and how well you reason with numbers.
        </p>
        <p className="text-sm text-gray-600 leading-relaxed mb-3">
          Each session gives you 10 questions picked at random, with a 22 minute timer. You can also practise without the timer. At the end you see an estimated section score and an explanation for every question.
        </p>
      </section>
    </>
  );
}
