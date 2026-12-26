"use client";

// Last resort: shown only when the site layout itself crashes, so it uses its own simple styles.
export default function GlobalError({ reset }: { error: Error & { digest?: string }; reset: () => void }) {
  return (
    <html lang="en">
      <body style={{ margin: 0, fontFamily: "system-ui, sans-serif", background: "#f9fafb", color: "#111827" }}>
        <main style={{ minHeight: "100vh", display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", padding: 16, textAlign: "center" }}>
          <h1 style={{ fontSize: 30, margin: "0 0 12px" }}>Something went wrong</h1>
          <p style={{ fontSize: 18, margin: "0 0 24px", color: "#4b5563" }}>EduForEveryone could not load. Please try again.</p>
          <button
            type="button"
            onClick={reset}
            style={{ background: "#0f766e", color: "#fff", border: 0, borderRadius: 12, padding: "16px 32px", fontSize: 16, fontWeight: 700, cursor: "pointer" }}
          >
            Try again
          </button>
        </main>
      </body>
    </html>
  );
}
