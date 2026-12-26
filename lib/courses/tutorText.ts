// Tidies AI tutor answers before they are shown.

const isBullet = (line: string) => /^\s*-\s+/.test(line);

/** Puts a blank line between text and a bullet list, which NotesContent needs to show the list. */
export function separateLists(text: string): string {
  const out: string[] = [];
  for (const line of text.replace(/\r\n/g, "\n").split("\n")) {
    const prev = out[out.length - 1];
    if (prev?.trim() && line.trim() && isBullet(prev) !== isBullet(line)) out.push("");
    out.push(line);
  }
  return out.join("\n");
}

/** Ends an answer that hit the length limit at its last full sentence or line, and says so. */
export function closeCutAnswer(text: string): string {
  const ends = [...text.matchAll(/[.!?۔؟](?=\s|\*|$)|\n/g)].map((m) => m.index! + 1);
  // A number like "2." at the start of a line is not the end of a sentence.
  const end = ends.filter((i) => !/(^|\n)\s*\d+\.$/.test(text.slice(0, i))).pop() ?? 0;
  let kept = (end > text.length / 2 ? text.slice(0, end) : text).trimEnd();
  if ((kept.match(/\*\*/g) ?? []).length % 2 === 1) {
    kept = text.startsWith("**", kept.length) ? `${kept}**` : kept.replace(/\*\*(?![\s\S]*\*\*)/, "");
  }
  return `${kept.trimEnd()}\n\nThis answer was too long to finish. Ask about one part at a time to get the rest.`;
}
