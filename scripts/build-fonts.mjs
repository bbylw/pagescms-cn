#!/usr/bin/env node
/**
 * Builds the self-hosted Chinese serif subsets used by the site.
 *
 * The site's Chinese copy is finite, so the font is subset to the characters
 * that actually appear in src/. Re-run `pnpm fonts` after adding a page; the
 * generated .woff2 files are committed so a clone builds without the source
 * fonts installed.
 *
 * Requires Python 3 with fonttools + brotli (for `pyftsubset`) and the Noto
 * Serif CJK collection, which ships with most Linux distributions.
 */
import { execFileSync } from "node:child_process";
import { mkdirSync, readdirSync, readFileSync, statSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const root = new URL("..", import.meta.url).pathname;
const outDir = join(root, "public/fonts");
mkdirSync(outDir, { recursive: true });

const extensions = new Set([".astro", ".md", ".mdx", ".ts", ".js", ".json", ".txt"]);
const chars = new Set();

function walk(dir) {
  for (const entry of readdirSync(dir)) {
    if (entry === "node_modules" || entry.startsWith(".")) continue;
    const path = join(dir, entry);
    const stat = statSync(path);
    if (stat.isDirectory()) walk(path);
    else if (extensions.has(entry.slice(entry.lastIndexOf(".")))) {
      for (const char of readFileSync(path, "utf8")) chars.add(char);
    }
  }
}

walk(join(root, "src"));

// Latin, punctuation and the marks the copy leans on. The serif carries
// Latin too (brand line, numerals), so keep printable ASCII.
for (let code = 0x20; code <= 0x7e; code += 1) chars.add(String.fromCodePoint(code));
for (const char of "·—…“”‘’「」『』《》〈〉【】、，。；：！？（）") chars.add(char);

const text = [...chars].join("");
const charsetFile = "/tmp/pagescms-cn-charset.txt";
writeFileSync(charsetFile, text);

const faces = [
  { weight: 400, file: "NotoSerifCJK-Regular.ttc" },
  { weight: 700, file: "NotoSerifCJK-Bold.ttc" },
  { weight: 900, file: "NotoSerifCJK-Black.ttc" },
];

for (const face of faces) {
  const source = `/usr/share/fonts/opentype/noto/${face.file}`;
  const target = join(outDir, `noto-serif-sc-${face.weight}.woff2`);
  execFileSync("pyftsubset", [
    source,
    "--font-number=2",
    `--text-file=${charsetFile}`,
    "--flavor=woff2",
    "--layout-features=*",
    "--no-hinting",
    "--desubroutinize",
    `--output-file=${target}`,
  ]);
  console.log(`noto-serif-sc-${face.weight}.woff2`, `${Math.round(statSync(target).size / 1024)} KB`);
}

console.log(`charset: ${chars.size} characters`);