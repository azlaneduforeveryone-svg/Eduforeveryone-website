// lib/quranTajweed.ts
// Shared types for the colour-coded Tajweed data (data/quran/tajweed/*.json)
// and the English word-by-word data (public/quran/wbw-en/*.json).
// Built and verified by scripts/quran-tajweed-data.ts. Safe in client and server code.

// ORDER MATTERS: the data files store each rule as its index in this list.
// Rule names are the ones used by the Quranic Universal Library (QUL).
export const TAJWEED_RULE_IDS = [
  "ham_wasl", "laam_shamsiyah", "slnt", "madda_normal", "madda_permissible", "madda_necessary",
  "madda_obligatory_mottasel", "madda_obligatory_monfasel", "qalaqah", "ikhafa", "ikhafa_shafawi",
  "idgham_ghunnah", "idgham_wo_ghunnah", "idgham_shafawi", "idgham_mutajanisayn",
  "idgham_mutaqaribayn", "iqlab", "ghunnah",
] as const;
export type TajweedRuleId = (typeof TAJWEED_RULE_IDS)[number];

/** A piece of one word: [text] or [text, index into TAJWEED_RULE_IDS]. */
export type TajweedRun = [string] | [string, number];

export interface TajweedWord {
  /** The word's letters, exactly as in the Reader QPC Hafs text, split into coloured runs. */
  r: TajweedRun[];
  /** QUL word numbers this word covers (for the English word by word). Empty for ۞ and the ayah number. */
  q: number[];
}

export interface TajweedAyah {
  n: number;
  words: TajweedWord[];
  /** The space or no-break space after each word, so the text joins back exactly. */
  sep: string[];
}

/** English for one QUL word: [grammar class, text] pieces. Class: n, v, p, pn, paren, punc. */
export type WbwWord = [string, string][] | null;

export interface WbwSurah {
  surah: number;
  attribution: string;
  /** Ayah number to list of English words, index = QUL word number - 1. */
  ayahs: Record<string, WbwWord[]>;
}

// ── Indo-Pak words ───────────────────────────────────────────────────────────
// The Indo-Pak text is stored as whole ayahs. These rules cut it into the same
// numbered words as the QUL meanings. scripts/quran-indopak-words.ts checks every
// ayah on every build.

/** Whole words the Indo-Pak font draws as one private-use sign (18:19 and 73:20). */
const INDOPAK_SIGN_WORDS = ["\uF658", "\uF666"];
/** Two written words that QUL counts as one: ayah to word number. */
const INDOPAK_JOINED: Record<string, number> = { "37:130": 3, "72:16": 1 };

function startsIndopakWord(piece: string): boolean {
  if (INDOPAK_SIGN_WORDS.includes(piece)) return true;
  // Pieces with no letters are waqf signs: they stay with the word before them.
  return /[\u0621-\u064A\u0671-\u06D3]/.test(piece);
}

/**
 * Indo-Pak ayah cut into words, tajweed colours kept. Item i is QUL word i + 1;
 * the last item is the ayah-end sign. Joining the items with a space gives back
 * exactly the same text.
 */
export function splitIndopakWords(runs: TajweedRun[], surah: number, ayah: number): TajweedRun[][] {
  // Cut at every space first.
  const pieces: TajweedRun[][] = [[]];
  for (const run of runs) {
    run[0].split(" ").forEach((text, i) => {
      if (i > 0) pieces.push([]);
      if (text) pieces[pieces.length - 1].push(run.length === 1 ? [text] : [text, run[1]]);
    });
  }
  const joined = INDOPAK_JOINED[`${surah}:${ayah}`];
  const words: TajweedRun[][] = [];
  let joinNext = false;
  pieces.forEach((piece, i) => {
    const isEnd = i === pieces.length - 1;
    if (words.length && !isEnd && (joinNext || !startsIndopakWord(piece.map(r => r[0]).join("")))) {
      words[words.length - 1].push([" "], ...piece);
      joinNext = false;
    } else {
      words.push(piece);
      joinNext = words.length === joined;
    }
  });
  return words;
}

/** Language of the word-by-word meanings. */
export type WbwLang = "en" | "ur";

/** Urdu word by word (public/quran/wbw-ur/*.json), built by scripts/quran-wbw-ur-data.ts. */
export interface WbwUrduSurah {
  surah: number;
  attribution: string;
  /** Ayah number to list of Urdu meanings, index = QUL word number - 1. */
  ayahs: Record<string, (string | null)[]>;
}
