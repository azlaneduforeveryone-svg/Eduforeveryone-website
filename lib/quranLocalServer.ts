// lib/quranLocalServer.ts
// Server-only: reads one surah of the self-hosted Tanzil text at build time.
import { readFileSync } from "fs";
import { join } from "path";
import { getSurahMeta } from "@/lib/quranSurahMeta";
import { SURAH_MEANINGS, juzOf, globalAyahNumber } from "@/lib/quranLocal";

export interface LocalAyah {
  number: number; numberInSurah: number; juz: number;
  /** Tanzil Uthmani text (kept for reference). */
  text: string;
  /** KFGQPC QPC Hafs text, shown in the reader. Ends with its ayah number. */
  textQpc: string;
  /** QUL Indo-Pak Nastaleeq text (Indo-Pak view). Ends with its ayah-end circle and number. */
  textIndopak: string;
  /** Uthmani word by word: meanings per written word, only when it is not simply one each. */
  wordCounts?: number[];
}
export interface LocalSurah {
  number: number; name: string; englishName: string; englishNameTranslation: string;
  numberOfAyahs: number; revelationType: string; ayahs: LocalAyah[];
  /** QPC Bismillah for the header: 1:1 without its ayah number, unchanged. */
  bismillahQpc: string;
  /** Indo-Pak Bismillah for the header: 1:1 without its ayah-end circle, unchanged. */
  bismillahIndopak: string;
}

export interface IndopakAyahFile { n: number; text: string; runs: ([string] | [string, number])[] }
export function readIndopak(surah: number) {
  const file = join(process.cwd(), "data/quran/indopak", `${String(surah).padStart(3, "0")}.json`);
  return JSON.parse(readFileSync(file, "utf8")) as { surah: number; ayahs: IndopakAyahFile[] };
}

function readQpc(surah: number) {
  const file = join(process.cwd(), "data/quran/qpc", `${String(surah).padStart(3, "0")}.json`);
  return JSON.parse(readFileSync(file, "utf8")) as { surah: number; ayahs: { n: number; text: string }[] };
}

/** Checks the Uthmani word cuts against the Tajweed data, and returns the unusual ones. */
function readWordCounts(surah: number, texts: string[]): (number[] | undefined)[] {
  const file = join(process.cwd(), "data/quran/tajweed", `${String(surah).padStart(3, "0")}.json`);
  const data = JSON.parse(readFileSync(file, "utf8")) as { ayahs: { words: { r: [string, number?][]; q: number[] }[] }[] };
  return texts.map((text, i) => {
    const words = data.ayahs[i].words;
    if (words.map(w => w.r.map(r => r[0]).join("")).join(" ") !== text.split(/[ \u00A0]/).join(" ")
      || words.flatMap(w => w.q).some((n, k) => n !== k + 1))
      throw new Error(`Word numbers do not match the text in ${surah}:${i + 1}`);
    const counts = words.map(w => w.q.length);
    return counts.every((n, k) => n === (k === counts.length - 1 ? 0 : 1)) ? undefined : counts;
  });
}

export function loadLocalSurah(surah: number): LocalSurah {
  const file = join(process.cwd(), "data/quran/uthmani", `${String(surah).padStart(3, "0")}.json`);
  const data = JSON.parse(readFileSync(file, "utf8")) as { surah: number; ayahs: { n: number; text: string }[] };
  const qpc = readQpc(surah);
  if (qpc.ayahs.length !== data.ayahs.length) throw new Error(`QPC ayah count differs for surah ${surah}`);
  const indopak = readIndopak(surah);
  if (indopak.ayahs.length !== data.ayahs.length) throw new Error(`Indo-Pak ayah count differs for surah ${surah}`);
  const wordCounts = readWordCounts(surah, qpc.ayahs.map(a => a.text));
  const meta = getSurahMeta(surah);
  if (!meta || data.surah !== surah) throw new Error(`Quran data missing for surah ${surah}`);
  return {
    number: surah,
    name: meta.arabicName,
    englishName: meta.name,
    englishNameTranslation: SURAH_MEANINGS[surah - 1],
    numberOfAyahs: data.ayahs.length,
    revelationType: meta.revelation,
    ayahs: data.ayahs.map((a, i) => ({
      number: globalAyahNumber(surah, a.n),
      numberInSurah: a.n,
      juz: juzOf(surah, a.n),
      text: a.text,
      textQpc: qpc.ayahs[i].text,
      textIndopak: indopak.ayahs[i].text,
      ...(wordCounts[i] ? { wordCounts: wordCounts[i] } : {}),
    })),
    bismillahQpc: readQpc(1).ayahs[0].text.split("\u00A0")[0],
    // 1:1 is "بِسْمِ اللّٰهِ الرَّحْمٰنِ الرَّحِیْمِ ۟" + ayah-end circle: keep the words only.
    bismillahIndopak: readIndopak(1).ayahs[0].text.split(" ").slice(0, 4).join(" "),
  };
}
