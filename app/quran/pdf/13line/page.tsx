import type { Metadata } from "next";
import dynamic from "next/dynamic";
import JsonLd, { breadcrumbLd } from "@/components/JsonLd";

export const metadata: Metadata = {
  title: "Color Coded Tajweed Quran PDF — 13 Line Mushaf",
  description: "13-line color-coded Tajweed Quran PDF, 851 pages. Every Tajweed rule highlighted in its color. Free, ad-free reading.",
  alternates: { canonical: "https://eduforeveryone.com/quran/pdf/13line" },
  openGraph: {
    title: "Color Coded Tajweed Quran PDF — 13 Line Mushaf | EduForEveryone",
    description: "13-line color-coded Tajweed Quran PDF, 851 pages. Every Tajweed rule highlighted. Free, ad-free.",
    url: "https://eduforeveryone.com/quran/pdf/13line",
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
        { name: "13 Line Tajweed Quran PDF", path: "/quran/pdf/13line" },
      ])} />
      <QuranPDFViewer type="13line" />
      <section className="max-w-4xl mx-auto px-4 sm:px-6 py-10">
        <h2 className="text-xl font-bold text-gray-900 mb-3 font-display">13 line colour coded Tajweed Quran PDF</h2>
        <p className="text-sm text-gray-600 leading-relaxed mb-3">
          This is a 13 line Quran with 851 pages. The Tajweed rules are marked in colour on every page. It is free to read and has no ads.
        </p>
      </section>
    </>
  );
}