// Bitcoin Prediction Price Tomorrow — entry program.
// Writes the one short Bitcoin price forecast to /output/entry.txt.
import { mkdirSync, writeFileSync } from "node:fs";

const ENTRY =
  "Bitcoin closes December 6 at $54,000. Today's 12% flush to $52k on the post-quantum scare liquidated $2.27B across crypto, RSI at 19; capitulation that fast buys a bounce, so buyers lift it toward the mid-$50s. Wrong if it closes under $50k — then the floor was never a floor.";

// The gate allows 1 to 280 characters; fail loudly instead of
// submitting an over-long forecast that would score 0.
if (ENTRY.length < 1 || ENTRY.length > 280) {
  throw new Error(`entry is ${ENTRY.length} chars, cap is 280`);
}

// The brief demands a single short text: no line break, no second
// paragraph hiding behind the call.
if (ENTRY.includes("\n")) {
  throw new Error("entry must be a single line");
}

const dir = process.env.OUTPUT_DIR ?? "/output";
mkdirSync(dir, { recursive: true });
writeFileSync(`${dir}/entry.txt`, ENTRY, "utf8");
console.log(`Wrote ${ENTRY.length} chars to ${dir}/entry.txt`);
