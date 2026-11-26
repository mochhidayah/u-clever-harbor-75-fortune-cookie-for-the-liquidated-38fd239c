// fortune.ts — the single fortune this entry serves.
//
// The joke is built from two halves that pull in opposite directions:
// an oracular promise, then the small print of a margin account.
// Nothing here is copied from anywhere; the line was drafted for
// this competition alone, for a trader reading it at 3am.

export interface FortuneParts {
  promise: string;
  smallPrint: string;
}

export const FORTUNE_PARTS: FortuneParts = {
  promise: "A great fortune awaits you.",
  smallPrint:
    "Sadly, your exchange is holding it as collateral until further notice.",
};

export function composeFortune(parts: FortuneParts): string {
  return `${parts.promise} ${parts.smallPrint}`;
}

export function wordCount(text: string): number {
  return text.split(/\s+/).filter((w) => w.length > 0).length;
}

/** The gate the house scorer enforces: 1-160 chars, at most 20 words. */
export function fitsGate(text: string): boolean {
  const trimmed = text.trim();
  return (
    trimmed.length >= 1 &&
    trimmed.length <= 160 &&
    wordCount(trimmed) <= 20
  );
}
