/**
 * Build and verify the Urdu word-by-word data for the Tajweed page.
 *
 * Urdu: "Urdu wbw translation", Quranic Universal Library (QUL)
 * (qul.tarteel.ai/resources/translation/urdu-wbw-translation). The same source
 * file the Quran Word Meanings game uses. The wording is never changed, only
 * repeated spaces are collapsed and ten ayahs with misplaced meanings are corrected,
 * and 15 empty words take the meaning of the same Arabic word in another ayah
 * (scripts/quran-wbw-fixes.ts).
 *
 * Keyed by the same QUL word numbers as the tajweed file, so word N of the
 * Urdu always sits under word N of the Arabic.
 *
 * A null means no Urdu under that word: QUL left it empty (usually because the
 * meaning is given with a neighbouring word), it is left out as wrong, or it is the ayah number.
 *
 *   npx tsx scripts/quran-wbw-ur-data.ts build
 *   npx tsx scripts/quran-wbw-ur-data.ts verify
 */
import { createHash } from "crypto";
import { readFileSync, writeFileSync, mkdirSync, readdirSync } from "fs";
import { join } from "path";
import { correctUrduWbw, fillSameUrduWords } from "./quran-wbw-fixes";

const ROOT = join(__dirname, "..");
const TAJWEED_SRC = join(ROOT, "data/quran/source/qul-qpc-hafs-tajweed-wbw.json");
const UR_SRC = join(ROOT, "data/quran/source/qul-wbw-ur.json");
const OUT = join(ROOT, "public/quran/wbw-ur");

const TAJWEED_SHA256 = "cd0b16e25cd69dbfddad11c5d2fb509c1f252bb6ccb249cf74f224a6d10908b7";
const UR_SHA256 = "005f2ad0cdcb0bb18ed1e368c4d622162569e62ca78d17e0434a95f0848f4ace";

const ATTRIBUTION =
  "Urdu word by word: \"Urdu wbw translation\", Quranic Universal Library " +
  "(qul.tarteel.ai/resources/translation/urdu-wbw-translation).";

// The only words QUL has no Urdu entry for. In all three the word is "ma",
// and its meaning is given with the word before or after it.
const NO_ENTRY = new Set(["2:181:4", "8:6:5", "13:37:9"]);
const AYAH_NUMBER = /^\([\u06F0-\u06F9\u0660-\u0669]+\)$/;

const sha = (p: string) => createHash("sha256").update(readFileSync(p)).digest("hex");
function fail(msg: string): never { console.error(`quran-wbw-ur: FAIL: ${msg}`); process.exit(1); }

function buildAll() {
  if (sha(TAJWEED_SRC) !== TAJWEED_SHA256) fail("QUL tajweed source changed.");
  if (sha(UR_SRC) !== UR_SHA256) fail("QUL Urdu word-by-word source changed. It must not be edited.");

  type TV = { surah: string; ayah: string; word: string; text: string };
  const arabic = Object.values(JSON.parse(readFileSync(TAJWEED_SRC, "utf8")) as Record<string, TV>);
  const arabicOf = new Map(arabic.map(v => [`${+v.surah}:${+v.ayah}:${+v.word}`, v.text] as [string, string]));
  const urdu = fillSameUrduWords(
    correctUrduWbw(JSON.parse(readFileSync(UR_SRC, "utf8")) as Record<string, string>),
    ref => arabicOf.get(ref));

  const lengths = new Map<string, number>();
  const refs = new Set<string>();
  for (const v of arabic) {
    const ayah = `${+v.surah}:${+v.ayah}`;
    refs.add(`${ayah}:${+v.word}`);
    lengths.set(ayah, Math.max(lengths.get(ayah) ?? 0, +v.word));
  }
  if (lengths.size !== 6236) fail(`Arabic source has ${lengths.size} ayahs`);
  for (const ref of Object.keys(urdu)) if (!refs.has(ref)) fail(`${ref}: Urdu for a word that does not exist`);

  const files = new Map<number, string>();
  const stats = { words: 0, empty: 0 };
  for (let s = 1; s <= 114; s++) {
    const ayahs: Record<string, (string | null)[]> = {};
    for (let a = 1; lengths.has(`${s}:${a}`); a++) {
      const n = lengths.get(`${s}:${a}`)!;
      const list: (string | null)[] = [];
      for (let w = 1; w <= n; w++) {
        const ref = `${s}:${a}:${w}`;
        const raw = urdu[ref];
        if (raw === undefined && !NO_ENTRY.has(ref)) fail(`${ref}: no Urdu entry`);
        const text = (raw ?? "").replace(/\s+/g, " ").trim();
        // Every ayah's last entry is its number. A number anywhere else means the words have shifted.
        if (AYAH_NUMBER.test(text) !== (w === n)) fail(`${ref}: ayah number out of place`);
        if (w === n) { list.push(null); continue; }
        if (text) stats.words++; else stats.empty++;
        list.push(text || null);
      }
      ayahs[String(a)] = list;
    }
    files.set(s, JSON.stringify({ surah: s, attribution: ATTRIBUTION, ayahs }) + "\n");
  }
  return { files, stats };
}

const mode = process.argv[2];
const { files, stats } = buildAll();

if (mode === "build") {
  mkdirSync(OUT, { recursive: true });
  for (const [s, f] of files) writeFileSync(join(OUT, `${s}.json`), f);
  console.log("quran-wbw-ur: wrote 114 files", stats);
} else if (mode === "verify") {
  const found = readdirSync(OUT).filter(f => f.endsWith(".json")).length;
  if (found !== 114) fail(`expected 114 files, found ${found}`);
  for (const [s, f] of files)
    if (readFileSync(join(OUT, `${s}.json`), "utf8") !== f) fail(`public/quran/wbw-ur/${s}.json differs from the build`);
  console.log(`quran-wbw-ur: OK, ${stats.words} Urdu meanings match the QUL source and the Arabic word numbers`);
} else {
  fail("usage: tsx scripts/quran-wbw-ur-data.ts build|verify");
}
