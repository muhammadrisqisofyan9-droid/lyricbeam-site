export type LyricLine = {
  t: number;
  text: string;
};

/**
 * Lagu demo untuk section "Coba langsung".
 * Lirik tersinkron diambil dari LRCLIB (sumber yang sama dipakai app),
 * lalu disimpan lokal supaya player nggak perlu request saat runtime.
 */
export const DEMO_TRACK = {
  src: "/audio/end-of-beginning.mp3",
  title: "End of Beginning",
  artist: "Djo",
  duration: 159,
  /** Mulai sedikit sebelum baris pertama supaya lirik langsung muncul. */
  startAt: 2.5,
  lyrics: [
    { t: 4.03, text: "Just one more tear to cry, one teardrop from my eye" },
    { t: 12.37, text: "You better save it for" },
    { t: 16.16, text: "The middle of the night when things aren't black and white" },
    { t: 24.75, text: "Enter, Troubadour" },
    { t: 28.83, text: '"Remember 24?"' },
    { t: 37.75, text: "And when I'm back in Chicago, I feel it" },
    { t: 43.84, text: "Another version of me, I was in it" },
    { t: 49.8, text: "I wave goodbye to the end of beginning" },
    { t: 61.16, text: "This song has started now, and you're just finding out" },
    { t: 69.37, text: "Now isn't that a laugh?" },
    { t: 73.11, text: "A major sacrifice, but clueless at the time" },
    { t: 81.79, text: "Enter, Caroline" },
    { t: 85.85, text: '"Just trust me, you\'ll be fine"' },
    { t: 90.31, text: "And when I'm back in Chicago, I feel it" },
    { t: 96.33, text: "Another version of me, I was in it" },
    { t: 102.31, text: "I wave goodbye to the end of beginning" },
    { t: 106.77, text: "(Goodbye, goodbye, goodbye, goodbye)" },
    { t: 112.79, text: "You take the man out of the city, not the city out the man" },
    { t: 118.79, text: "You take the man out of the city, not the city out the man" },
    { t: 124.89, text: "You take the man out of the city, not the city out the man" },
    { t: 130.82, text: "You take the man out of the-" },
    { t: 135.33, text: "And when I'm back in Chicago, I feel it" },
    { t: 141.38, text: "Another version of me, I was in it" },
    { t: 146.65, text: "Oh, I wave goodbye to the end of beginning" },
    { t: 151.65, text: "(Goodbye, goodbye)" },
  ] satisfies LyricLine[],
} as const;

/** Binary search baris lirik yang sedang aktif (sama seperti `findIdx` di app). */
export function findLyricIndex(lines: readonly LyricLine[], time: number) {
  let lo = 0;
  let hi = lines.length - 1;
  let result = 0;

  while (lo <= hi) {
    const mid = (lo + hi) >> 1;
    if (lines[mid].t <= time) {
      result = mid;
      lo = mid + 1;
    } else {
      hi = mid - 1;
    }
  }

  return result;
}
