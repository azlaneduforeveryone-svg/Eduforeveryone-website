/**
 * Corrections to the QUL word-by-word meanings, shared by the Tajweed page and search.
 *
 * English: corrects three ayahs of the English word-by-word source (QUL 564) at build time.
 * The source file itself is never edited.
 *
 * In 2:181, 8:6 and 13:37 the source gives "after what" for the word before "ma"
 * and then has no entry for "ma" itself, so every later meaning is numbered one
 * word too early (in 2:181 "Allah" fell under "inna"). Here "ma" is left blank and
 * the later meanings move to their own words.
 */
const MA_WITHOUT_ENTRY: Record<string, number> = { "2:181": 4, "8:6": 5, "13:37": 9 };

export function correctEnglishWbw(source: Record<string, string>): Record<string, string> {
  const out = { ...source };
  for (const [ayah, ma] of Object.entries(MA_WITHOUT_ENTRY)) {
    let last = ma;
    while (`${ayah}:${last + 1}` in source) last++;
    for (let w = last + 1; w > ma; w--) out[`${ayah}:${w}`] = source[`${ayah}:${w - 1}`];
    out[`${ayah}:${ma}`] = "";
  }
  return out;
}

/**
 * Corrects the Urdu word-by-word source (QUL 93) at build time. The source file
 * itself is never edited and no Urdu is written here: QUL's own meanings are only
 * moved to the word they belong to, or left blank.
 *
 * Each ayah: [word the meaning is filed under, word it belongs to].
 * Belongs to 0 = left out. A word nothing is moved to becomes blank.
 */
const URDU_MOVES: Record<string, [number, number][]> = {
  // One word early after a word QUL left out; the last one repeats the next meaning.
  "2:181": [[5, 6], [6, 7], [7, 8], [8, 9], [9, 10], [10, 0]],
  "2:275": [[15, 16], [16, 17], [17, 18], [18, 19], [19, 20], [20, 0]],
  // The first meaning covers words 1 and 2.
  "29:56": [[2, 3], [3, 4], [4, 5], [5, 6], [6, 7], [7, 8]],
  // Meanings of whole phrases, filed one after another from word 1.
  "38:3": [[2, 4], [3, 6], [4, 7], [5, 8], [6, 10]],
  // The meaning at word 6 covers words 6 and 7.
  "38:70": [[7, 8]],
  // Two neighbouring meanings the wrong way round.
  "28:69": [[4, 5], [5, 4]],
  "37:48": [[3, 4], [4, 3]],
  // Wrong meaning: "god" for the name Allah, "Torah" for the Injil, and a repeat of word 8.
  // The first two are then filled from the same word elsewhere (URDU_SAME_WORD).
  "5:116": [[3, 0]],
  "7:157": [[12, 0]],
  "12:6": [[6, 0]],
};

export function correctUrduWbw(source: Record<string, string>): Record<string, string> {
  const out = { ...source };
  for (const [ayah, moves] of Object.entries(URDU_MOVES)) {
    for (const [from] of moves) out[`${ayah}:${from}`] = "";
    for (const [from, to] of moves) if (to) out[`${ayah}:${to}`] = source[`${ayah}:${from}`];
  }
  return out;
}

/**
 * Urdu words QUL left empty where the meaning is really missing (no neighbouring
 * word gives it), and the exact same Arabic word has a QUL meaning in another ayah.
 * Each entry: [empty word, word its meaning is copied from]. No Urdu is written here.
 *
 * Most empty words are not listed on purpose: their meaning is already given with
 * the word before or after them, so filling them would say it twice.
 */
const URDU_SAME_WORD: [string, string][] = [
  ["2:275:15", "47:26:2"],   // because they: the same phrase
  ["4:108:15", "21:110:4"],  // of
  ["4:108:16", "21:110:5"],  // the speech
  ["4:108:17", "4:104:19"],  // and is
  ["4:108:18", "4:104:20"],  // Allah
  ["4:108:19", "3:120:19"],  // of what (they do)
  ["5:103:18", "10:60:7"],   // the lie
  ["5:110:32", "3:49:17"],   // (of) the bird
  ["5:112:7", "6:50:23"],    // is ...?
  ["5:116:3", "5:110:3"],    // Allah
  ["6:71:17", "7:43:23"],    // Allah
  ["7:157:12", "9:111:22"],  // and the Injil
  ["12:53:12", "12:100:38"], // indeed
  ["17:42:5", "21:22:4"],    // gods
  ["18:51:1", "28:46:13"],   // not
];

/** Same word means same letters and vowels. Only pause, hizb and spacing marks are ignored. */
const plainWord = (s: string) =>
  s.replace(/<[^>]*>/g, "").replace(/&(gt|lt|amp);/g, "").replace(/[\u06D6-\u06DC\u06DE\u0640\u200C\u200D\s]/g, "");

/** Fills the words above. `arabic` gives the Arabic of a word, to prove both words are identical. */
export function fillSameUrduWords(urdu: Record<string, string>, arabic: (ref: string) => string | undefined): Record<string, string> {
  const out = { ...urdu };
  for (const [empty, from] of URDU_SAME_WORD) {
    const a = plainWord(arabic(empty) ?? ""), b = plainWord(arabic(from) ?? "");
    if (!a || a !== b) throw new Error(`${empty} and ${from} are not the same Arabic word (${a} / ${b})`);
    if ((urdu[empty] ?? "").trim()) throw new Error(`${empty} already has a meaning: remove it from URDU_SAME_WORD`);
    if (!(urdu[from] ?? "").trim()) throw new Error(`${from} has no meaning to copy`);
    out[empty] = urdu[from];
  }
  return out;
}
