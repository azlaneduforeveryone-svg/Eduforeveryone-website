import type { Metadata } from "next";
import dynamic from "next/dynamic";
import JsonLd, { breadcrumbLd } from "@/components/JsonLd";

export const metadata: Metadata = {
  title: "15 Line Quran PDF — Uthmani Script (Read Online & Free)",
  description: "Traditional 15-line Uthmani script Quran PDF, 612 pages — the standard mushaf used in Pakistan and South Asia. Read free online.",
  alternates: { canonical: "https://eduforeveryone.com/quran/pdf/15line" },
  openGraph: {
    title: "15 Line Quran PDF — Uthmani Script | EduForEveryone",
    description: "Traditional 15-line Uthmani script Quran PDF, 612 pages. Read free online.",
    url: "https://eduforeveryone.com/quran/pdf/15line",
    siteName: "EduForEveryone",
    type: "website",
  },
};

const QuranPDFViewer = dynamic(
  () => import("../QuranPDFViewer"),
  { ssr: false, loading: () => (
    <div className="flex items-center justify-center min-h-screen">
      <div className="w-12 h-12 border-4 border-teal-600 border-t-transparent rounded-full animate-spin" />
    </div>
  )}
);

export default function Page() {
  return (
    <>
      <JsonLd data={breadcrumbLd([
        { name: "Home", path: "/" },
        { name: "Quran", path: "/quran" },
        { name: "15 Line Quran PDF", path: "/quran/pdf/15line" },
      ])} />
      <QuranPDFViewer type="15line" />
      <section className="max-w-4xl mx-auto px-4 sm:px-6 py-10">
        <h2 className="text-xl font-bold text-gray-900 mb-3 font-display">15 line Quran PDF in Uthmani script</h2>
        <p className="text-sm text-gray-600 leading-relaxed mb-3">
          This is a traditional 15 line Quran in Uthmani script with 612 pages. It is free to read and has no ads.
        </p>
      </section>
    </>
  );
}