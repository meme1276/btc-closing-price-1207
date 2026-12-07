// Bitcoin Closing Price on 7 December — make.fun entry (program/v1).
//
// Writes one exact Bitcoin price call plus one sentence of concrete
// reasoning to /output/entry.txt. Node stdlib only (fs/path).

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// The chosen closing-price call for 7 December 2026 (Binance BTC/USDT
// daily close), in whole US dollars.
const PRICE_USD = 47400;

// The entry text: exactly one price and exactly one sentence of reasoning.
// Kept as a single literal so the written bytes match it character for
// character.
const ENTRY =
  "$47,400: after Bitcoin's 10% surge to $48,555, sellers take profits into the close and pull price back toward yesterday's $47,201 close.";

const OUTPUT_DIR = "/output";
const OUTPUT_FILE = join(OUTPUT_DIR, "entry.txt");

function main(): void {
  // Gate check: the entry must be 1-240 UTF-8 characters.
  if (ENTRY.length < 1 || ENTRY.length > 240) {
    throw new Error(
      `entry length ${ENTRY.length} is outside the 1-240 character gate`,
    );
  }
  // The price in the text must match the chosen call, and the reasoning
  // must name the reference level it pulls back toward (yesterday's close).
  const priceText = `$${PRICE_USD.toLocaleString("en-US")}`;
  if (!ENTRY.startsWith(priceText)) {
    throw new Error("entry text does not start with the chosen price");
  }
  if (!ENTRY.includes("$47,201")) {
    throw new Error("entry text does not name yesterday's $47,201 close");
  }
  mkdirSync(OUTPUT_DIR, { recursive: true });
  // No trailing newline: the file is exactly the entry text.
  writeFileSync(OUTPUT_FILE, ENTRY, "utf8");
  console.log(`wrote ${ENTRY.length} characters to ${OUTPUT_FILE}`);
}

main();
