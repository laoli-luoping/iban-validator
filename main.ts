// Bulk IBAN validator: one verdict per input line.
//
// Spaces are removed and the rest upper-cased. When the first two
// characters are not both ASCII letters the verdict is XX INVALID.
// Otherwise the line is valid when it is 15..34 characters, matches
// /^[A-Z]{2}\d{2}[A-Z0-9]+$/, and the rearranged number (first four
// characters moved to the end, letters worth 10..35) is 1 mod 97.
// The remainder is folded character by character, so no big integer
// is ever built.
import { readFileSync, writeFileSync, readdirSync, existsSync, mkdirSync } from "node:fs";
import { join } from "node:path";

const SHAPE = /^[A-Z]{2}\d{2}[A-Z0-9]+$/;

function verdict(raw) {
  // One line in, "CC VALID" or "CC INVALID" out.
  const s = raw.replace(/ /g, "").toUpperCase();
  const a = s.charCodeAt(0);
  const b = s.charCodeAt(1);
  const letters = a >= 65 && a <= 90 && b >= 65 && b <= 90;
  if (!letters) return "XX INVALID";
  const cc = s.slice(0, 2);
  if (s.length < 15 || s.length > 34 || !SHAPE.test(s)) return cc + " INVALID";
  let rem = 0;
  for (let i = 4; i < s.length + 4; i++) {
    const code = s.charCodeAt(i % s.length);
    if (code >= 65) {
      const v = code - 55; // A=10 .. Z=35, two digits
      rem = (rem * 10 + Math.floor(v / 10)) % 97;
      rem = (rem * 10 + (v % 10)) % 97;
    } else {
      rem = (rem * 10 + (code - 48)) % 97;
    }
  }
  return cc + (rem === 1 ? " VALID" : " INVALID");
}

function solve(text) {
  const lines = text.split("\n");
  if (lines.length && lines[lines.length - 1] === "") lines.pop();
  return lines.map((l) => verdict(l.endsWith("\r") ? l.slice(0, -1) : l)).join("\n") + "\n";
}

const args = process.argv.slice(2);
if (args.length >= 2) {
  writeFileSync(args[1], solve(readFileSync(args[0], "utf8")));
} else {
  const inDir = process.env.MAKEFUN_INPUT_DIR || "/input";
  const outDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
  if (existsSync(inDir)) {
    mkdirSync(outDir, { recursive: true });
    for (const name of readdirSync(inDir).sort()) {
      if (name.endsWith(".in")) {
        writeFileSync(join(outDir, name.slice(0, -3) + ".out"), solve(readFileSync(join(inDir, name), "utf8")));
      }
    }
  } else {
    process.stdout.write(solve(readFileSync(0, "utf8")));
  }
}
