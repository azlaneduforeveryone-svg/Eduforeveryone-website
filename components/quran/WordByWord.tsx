// Quran Reader: one ayah as separate Arabic words with the English and/or Urdu
// meaning under each word. The Arabic letters are never changed.
import { Fragment } from "react";
import { splitIndopakWords, type WbwLang, type WbwSurah, type WbwUrduSurah } from "@/lib/quranTajweed";

export interface WbwMeanings { en: WbwSurah | null; ur: WbwUrduSurah | null }

// Grammar colours of the English meanings, same as the Tajweed page.
const CLASS_COLORS: Record<string, { color: string; dark: string }> = {
  n:     { color: "#0f766e", dark: "#5eead4" },
  v:     { color: "#be123c", dark: "#fda4af" },
  p:     { color: "#4b5563", dark: "#d1d5db" },
  pn:    { color: "#7c3aed", dark: "#c4b5fd" },
  paren: { color: "#6b7280", dark: "#9ca3af" },
  punc:  { color: "#6b7280", dark: "#9ca3af" },
};
export const URDU_FONT = "var(--font-indopak), 'Noto Naskh Arabic', serif";

// English pieces are stored separately, punctuation included: "any", "[", "one", "]".
const needsSpace = (prev: string, next: string) => !/^[\[(/]$/.test(prev) && !/^[\]),.!?:/]$/.test(next);

interface Word { text: string; q: number[] }

/** Uthmani: cut at spaces. `counts` says how many QUL words each piece covers when it is not simply one each. */
function uthmaniWords(text: string, counts?: number[]): Word[] {
  const pieces = text.split(/[ \u00A0]/);
  let next = 1;
  return pieces.map((piece, i) => {
    const n = counts ? counts[i] : i === pieces.length - 1 ? 0 : 1;
    const q = Array.from({ length: n }, () => next++);
    return { text: piece, q };
  });
}

/** Indo-Pak: same numbered words as the Tajweed page. The last item is the ayah-end sign. */
function indopakWords(text: string, surah: number, ayah: number): Word[] {
  return splitIndopakWords([[text]], surah, ayah)
    .map((runs, i, all) => ({ text: runs.map(r => r[0]).join(""), q: i === all.length - 1 ? [] : [i + 1] }));
}

export default function WordByWord({
  surah, ayah, text, counts, isUthmani, langs, meanings, fontClass, arabicSize, transSize, lineHeight, darkMode,
}: {
  surah: number; ayah: number; text: string; counts?: number[]; isUthmani: boolean;
  langs: WbwLang[]; meanings: WbwMeanings;
  fontClass: string; arabicSize: number; transSize: number; lineHeight: string; darkMode: boolean;
}) {
  const words = isUthmani ? uthmaniWords(text, counts) : indopakWords(text, surah, ayah);
  const en = langs.includes("en") ? meanings.en?.ayahs[String(ayah)] : undefined;
  const ur = langs.includes("ur") ? meanings.ur?.ayahs[String(ayah)] : undefined;

  return (
    <div className="flex flex-wrap gap-x-4 gap-y-3 mb-4" style={{ direction: "rtl" }}>
      {words.map((w, i) => (
        <div key={i} className="flex flex-col items-center text-center">
          <span className={fontClass} style={{ fontSize: `${arabicSize}px`, lineHeight, color: darkMode ? "#f0fdf4" : "#111827" }}>
            {w.text}
          </span>
          {ur && w.q.length > 0 && (
            <span lang="ur" className="max-w-[10rem]"
              style={{ direction: "rtl", fontFamily: URDU_FONT, fontSize: `${transSize + 2}px`, lineHeight: "1.9", color: darkMode ? "#d1d5db" : "#374151" }}>
              {w.q.map(n => ur[n - 1]).filter(Boolean).join(" ")}
            </span>
          )}
          {en && w.q.length > 0 && (
            <span lang="en" className="leading-snug max-w-[9rem]" style={{ direction: "ltr", fontSize: `${Math.max(11, transSize - 1)}px` }}>
              {w.q.map((n, k) => (
                <Fragment key={n}>
                  {k > 0 && " "}
                  {(en[n - 1] ?? []).map(([cls, piece], j, all) => (
                    <Fragment key={j}>
                      {j > 0 && needsSpace(all[j - 1][1], piece) && " "}
                      <span style={{ color: (CLASS_COLORS[cls] ?? CLASS_COLORS.p)[darkMode ? "dark" : "color"] }}>{piece}</span>
                    </Fragment>
                  ))}
                </Fragment>
              ))}
            </span>
          )}
        </div>
      ))}
    </div>
  );
}
