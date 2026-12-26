"use client";

// Shown when a page crashes. The navbar and footer stay in place.
import { useEffect } from "react";
import Link from "next/link";

export default function ErrorPage({ error, reset }: { error: Error & { digest?: string }; reset: () => void }) {
  useEffect(() => {
    console.error("[page error]", error);
  }, [error]);

  return (
    <div className="min-h-[60vh] flex flex-col items-center justify-center px-4 text-center">
      <h1 className="text-3xl sm:text-4xl font-bold text-gray-900 mb-4">Something went wrong</h1>
      <p className="text-lg text-gray-600 mb-8 max-w-md">
        This page could not load. Try again, or go back to the home page.
      </p>
      <div className="flex flex-wrap justify-center gap-3">
        <button
          type="button"
          onClick={reset}
          className="bg-teal-700 text-white font-bold px-8 py-4 rounded-xl hover:bg-teal-800 transition-colors"
        >
          Try again
        </button>
        <Link
          href="/"
          className="bg-white text-teal-800 font-bold px-8 py-4 rounded-xl border border-gray-300 hover:bg-gray-50 transition-colors"
        >
          Back to Home
        </Link>
      </div>
      {error.digest && <p className="mt-8 text-xs text-gray-500">Error code: {error.digest}</p>}
    </div>
  );
}
