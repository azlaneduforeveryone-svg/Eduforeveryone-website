"use client";
// Announcement banner for Online Tajweed Classes (design 2b, "Light, Urdu-first").
// Used on /quran and /quran/tajweed.

// 1. Imports
import { useEffect, useState } from "react";
import { Cormorant, Noto_Nastaliq_Urdu } from "next/font/google";

// 2. Fonts (loaded only on pages that render this banner)
const cormorant = Cormorant({ subsets: ["latin"], weight: ["600"], display: "swap" });
const nastaliq = Noto_Nastaliq_Urdu({ subsets: ["arabic"], weight: ["400", "700"], display: "swap" });

// 3. Constants
const WHATSAPP_URL = "https://wa.me/966566368055";
const WHATSAPP_DISPLAY = "+966 56 636 8055";
// Start-date lines hide from this moment (6 Jan 2027, 00:00 KSA)
const START_DATE_HIDE_AT = new Date("2027-01-06T00:00:00+03:00").getTime();

const C = {
  bg: "#f7f3ea",
  border: "#e2d8c2",
  ink: "#16382e",
  body: "#3c4a44",
  gold: "#a87a2c",
};

// Al-Muzzammil 73:4, Madinah Mushaf (QPC Hafs) spelling, from data/quran/qpc/073.json.
// Drawn with the local KFGQPC Hafs woff2 font loaded in app/layout.tsx, Amiri as fallback.
const AYAH_TEXT = "وَرَتِّلِ ٱلۡقُرۡءَانَ تَرۡتِيلًا";

const AYAH_STYLE = {
  fontFamily: "var(--font-quran-qpc-hafs), var(--font-arabic), 'Amiri', serif",
  direction: "rtl" as const,
  lineHeight: 2.2,
  color: C.gold,
};

// 4. Component
export default function TajweedClassesBanner() {
  // a. State
  const [showStartDate, setShowStartDate] = useState(true);

  // c. Effects: checked in the browser, so the line hides on time even on a page built earlier
  useEffect(() => {
    if (Date.now() >= START_DATE_HIDE_AT) setShowStartDate(false);
  }, []);

  const urdu = nastaliq.style.fontFamily;

  // f. Return JSX
  return (
    <section
      aria-label="Announcement: Online Tajweed Classes"
      className="relative rounded-2xl overflow-hidden border"
      style={{ background: C.bg, borderColor: C.border, color: C.ink }}
    >
      {/* Announcement label */}
      <span
        className="absolute top-3 left-3 z-10 text-[11px] font-bold uppercase tracking-wider px-2.5 py-1 rounded-full border"
        style={{ background: "#fff", borderColor: C.border, color: C.gold }}
      >
        Announcement
      </span>

      {/* ── Mobile: compact (below md) ── */}
      <div className="md:hidden flex flex-col items-center text-center px-4 pt-10 pb-5 gap-1">
        <p lang="ar" dir="rtl" className="text-lg" style={AYAH_STYLE}>{AYAH_TEXT}</p>
        <p lang="ur" dir="rtl" className="text-[28px] font-bold" style={{ fontFamily: urdu, lineHeight: 2 }}>
          آن لائن تجوید کلاسز
        </p>
        <p className={`${cormorant.className} text-2xl leading-tight`} style={{ fontWeight: 600 }}>
          Online Tajweed Classes
        </p>
        <p className="text-[13px] mt-1" style={{ color: C.body }}>
          For children and women · Teacher: Anila Azlan
          <br />
          In Urdu, live on Zoom
        </p>
        <p className="text-sm font-bold">Wed and Thu · 12 to 1 PM (KSA time)</p>
        {showStartDate && <p className="text-sm font-bold">Starts 6 January 2027</p>}
        <a
          href={WHATSAPP_URL}
          target="_blank"
          rel="noopener noreferrer"
          aria-label={`Message on WhatsApp, ${WHATSAPP_DISPLAY}`}
          className="mt-3 w-full rounded-full px-5 py-3 font-bold text-sm transition-opacity hover:opacity-90"
          style={{ background: C.ink, color: C.bg }}
        >
          WhatsApp {WHATSAPP_DISPLAY}
        </a>
      </div>

      {/* ── Tablet and desktop: two columns (md and up) ── */}
      <div className="hidden md:grid md:grid-cols-[300px_1fr] lg:grid-cols-[400px_1fr]">
        {/* English column */}
        <div
          className="flex flex-col justify-center gap-3 px-8 lg:px-10 pt-12 pb-8 border-r"
          style={{ borderColor: C.border }}
        >
          <h2 className={`${cormorant.className} text-3xl lg:text-[38px] leading-[1.05]`} style={{ fontWeight: 600 }}>
            Online Tajweed Classes
          </h2>
          <p className="text-[15px] lg:text-base leading-relaxed" style={{ color: C.body }}>
            For children and women. Taught by Anila Azlan in Urdu, live on Zoom. Every Wed and Thu,
            12:00 to 1:00 PM (KSA time).
            {showStartDate && <b style={{ color: C.ink }}> Starts 6 January 2027.</b>}
            <br />
            <b style={{ color: C.gold }}>Timings as per KSA Standard Time</b>
          </p>
          <a
            href={WHATSAPP_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="mt-2 flex flex-col gap-1 group w-fit"
            aria-label={`Message on WhatsApp, ${WHATSAPP_DISPLAY}`}
          >
            <span className="text-xs font-bold uppercase tracking-[0.2em]" style={{ color: C.gold }}>WhatsApp</span>
            <span className="text-2xl lg:text-[28px] font-bold tracking-wide group-hover:underline">{WHATSAPP_DISPLAY}</span>
          </a>
        </div>

        {/* Urdu column */}
        <div lang="ur" dir="rtl" className="flex flex-col justify-center items-start text-right px-8 lg:px-14 py-6">
          <p lang="ar" className="text-xl lg:text-2xl" style={AYAH_STYLE}>{AYAH_TEXT}</p>
          <p className="text-[38px] lg:text-[50px] font-bold" style={{ fontFamily: urdu, lineHeight: 1.95 }}>
            آن لائن تجوید کلاسز
          </p>
          <p className="text-lg lg:text-xl" style={{ fontFamily: urdu, lineHeight: 1.9, color: C.body }}>
            معلمہ: انیلہ ازلان
          </p>
          <p className="text-base lg:text-lg" style={{ fontFamily: urdu, lineHeight: 1.9, color: C.body }}>
            ہر بدھ اور جمعرات، دوپہر 12 سے 1 بجے (سعودی وقت)
            {showStartDate && " · آغاز: 6 جنوری 2027"}
          </p>
          <p className="text-sm lg:text-base font-bold" style={{ fontFamily: urdu, lineHeight: 1.9, color: C.gold }}>
            اوقات سعودی معیاری وقت کے مطابق
          </p>
          <a
            href={WHATSAPP_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="mt-2 rounded-full px-6 text-base lg:text-lg font-bold transition-opacity hover:opacity-90"
            style={{ fontFamily: urdu, lineHeight: 2.2, background: C.ink, color: C.bg }}
          >
            واٹس ایپ پر رابطہ کریں
          </a>
        </div>
      </div>
    </section>
  );
}
