import { ImageResponse } from "next/og";

export const runtime = "edge";

export async function GET(req: Request) {
  const { searchParams } = new URL(req.url);
  const subject = (searchParams.get("subject") || "EduForEveryone").slice(0, 40);
  const code = (searchParams.get("code") || "").slice(0, 40);
  const topic = (searchParams.get("topic") || "").slice(0, 20);
  const title = (searchParams.get("title") || subject).slice(0, 110);

  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          padding: "64px 72px",
          background: "linear-gradient(135deg, #0f766e 0%, #115e59 100%)",
          color: "#ffffff",
          fontFamily: "sans-serif",
        }}
      >
        <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between" }}>
          <div
            style={{
              display: "flex",
              alignItems: "center",
              gap: "14px",
              fontSize: "26px",
              fontWeight: 700,
              color: "#ccfbf1",
            }}
          >
            <span>{subject}</span>
            {code ? <span>{code}</span> : null}
          </div>
          {topic ? (
            <div
              style={{
                background: "rgba(255,255,255,0.16)",
                border: "1px solid rgba(255,255,255,0.28)",
                borderRadius: "9999px",
                padding: "8px 22px",
                fontSize: "24px",
                fontWeight: 700,
              }}
            >
              {`Topic ${topic}`}
            </div>
          ) : null}
        </div>

        <div
          style={{
            fontSize: title.length > 55 ? "46px" : "56px",
            fontWeight: 800,
            lineHeight: 1.15,
            letterSpacing: "-0.02em",
            maxWidth: "1000px",
          }}
        >
          {title}
        </div>

        <div
          style={{
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            borderTop: "1px solid rgba(255,255,255,0.22)",
            paddingTop: "24px",
          }}
        >
          <div style={{ fontSize: "30px", fontWeight: 800, letterSpacing: "-0.01em" }}>
            EduForEveryone
          </div>
          <div style={{ fontSize: "22px", color: "#ccfbf1" }}>
            Free notes, flashcards and practice
          </div>
        </div>
      </div>
    ),
    { width: 1200, height: 630 }
  );
}
