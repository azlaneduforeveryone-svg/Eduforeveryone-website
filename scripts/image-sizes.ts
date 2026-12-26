// Records the width and height of every course diagram, so pages can keep space
// for it while it loads. Run after adding or changing diagrams:
//   npm run images:sizes
import fs from "fs";
import path from "path";

const ROOT = path.join(process.cwd(), "public", "images");
const OUT = path.join(process.cwd(), "lib", "courses", "imageSizes.json");

const sizes: Record<string, [number, number]> = {};
const missing: string[] = [];

function walk(dir: string) {
  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    const full = path.join(dir, entry.name);
    if (entry.isDirectory()) walk(full);
    else if (entry.name.endsWith(".svg")) {
      const key = "/images/" + path.relative(ROOT, full).split(path.sep).join("/");
      const viewBox = /<svg[^>]*\sviewBox="([^"]+)"/.exec(fs.readFileSync(full, "utf8"));
      const [, , w, h] = viewBox ? viewBox[1].trim().split(/[\s,]+/).map(Number) : [];
      if (w > 0 && h > 0) sizes[key] = [Math.round(w), Math.round(h)];
      else missing.push(key);
    }
  }
}

walk(ROOT);
const sorted = Object.keys(sizes).sort();
fs.writeFileSync(OUT, "{\n" + sorted.map((k) => `  ${JSON.stringify(k)}: [${sizes[k].join(", ")}]`).join(",\n") + "\n}\n");
console.log(`Saved ${sorted.length} diagram sizes.`);
if (missing.length) console.warn("No size found for:", missing.join(", "));
