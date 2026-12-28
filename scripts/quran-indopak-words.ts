/**
 * Checks the Indo-Pak word split used by word by word on the Tajweed page
 * (splitIndopakWords in lib/quranTajweed.ts), for all 6,236 ayahs:
 *   1. joining the words gives back exactly the Indo-Pak text;
 *   2. the number of words is the number of QUL words;
 *   3. every word has the same consonants as the QPC Hafs word of the same number,
 *      so each meaning sits under the right word.
 *
 *   npx tsx scripts/quran-indopak-words.ts
 */
import { readFileSync } from "fs";
import { join } from "path";
import { splitIndopakWords, type TajweedRun } from "../lib/quranTajweed";

const ROOT = join(__dirname, "..");
function fail(msg: string): never { console.error(`quran-indopak-words: FAIL: ${msg}`); process.exit(1); }

const SAME: Record<string, string> = { "\u06A9": "\u0643", "\u06C1": "\u0647", "\u06C3": "\u0629" };
/** Consonants only: alif, waw, ya and hamza are spelled differently in the two scripts. */
const consonants = (s: string) =>
  [...s].map(c => SAME[c] ?? c).filter(c => c >= "\u0628" && c <= "\u0647" && c !== "\u0640").join("");

// Checked by hand: the word holds a private-use sign (no letters to compare), or
// QUL counts it differently in the two scripts.
const BY_HAND = new Set(["18:19:34", "37:130:3", "53:37:3", "65:4:1", "65:4:12", "72:16:1", "73:20:8", "80:3:4"]);
const UNTHA_SIGN = /[\uF664\uF665]/; // draws the end of "untha"

type TV = { surah: string; ayah: string; word: string; text: string };
const hafs = new Map<string, string[]>();
for (const v of Object.values(JSON.parse(readFileSync(join(ROOT, "data/quran/source/qul-qpc-hafs-tajweed-wbw.json"), "utf8")) as Record<string, TV>)) {
  const key = `${+v.surah}:${+v.ayah}`;
  if (!hafs.has(key)) hafs.set(key, []);
  hafs.get(key)![+v.word - 1] = v.text.replace(/<[^>]*>/g, "").replace(/&(gt|lt|amp);/g, "");
}

let ayahs = 0, words = 0;
for (let s = 1; s <= 114; s++) {
  const file = JSON.parse(readFileSync(join(ROOT, "data/quran/indopak", `${String(s).padStart(3, "0")}.json`), "utf8")) as
    { ayahs: { n: number; text: string; runs: TajweedRun[] }[] };
  for (const a of file.ayahs) {
    const key = `${s}:${a.n}`;
    const split = splitIndopakWords(a.runs, s, a.n).map(w => w.map(r => r[0]).join(""));
    const other = hafs.get(key) ?? fail(`${key}: missing from the QUL word file`);
    if (split.join(" ") !== a.text) fail(`${key}: words do not join back to the Indo-Pak text`);
    if (split.length !== other.length) fail(`${key}: ${split.length} words, QUL has ${other.length}`);
    split.slice(0, -1).forEach((w, i) => {
      const ref = `${key}:${i + 1}`;
      words++;
      if (BY_HAND.has(ref) || UNTHA_SIGN.test(w)) return;
      if (consonants(w) !== consonants(other[i])) fail(`${ref}: "${w}" is not "${other[i]}"`);
    });
    ayahs++;
  }
}
if (ayahs !== 6236) fail(`expected 6236 ayahs, got ${ayahs}`);
console.log(`quran-indopak-words: OK, ${words} Indo-Pak words in ${ayahs} ayahs match the QUL word numbers`);
