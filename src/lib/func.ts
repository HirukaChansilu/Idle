import type { SyncedLyricLine } from "./types";

export function capitalizeFirstLetter(str: string): string {
  if (typeof str !== "string" || str.length === 0) {
    return str;
  }
  return str.charAt(0).toUpperCase() + str.slice(1);
}

export const convertMsToMinutesAndSeconds = (ms: number): string => {
  const totalSeconds = Math.floor(ms / 1000);
  const minutes = Math.floor(totalSeconds / 60);
  const seconds = totalSeconds % 60;

  return `${minutes.toString().padStart(2, "0")}:${seconds
    .toString()
    .padStart(2, "0")}`;
};

export const getSyncedLyricLines = (
  syncedLyrics: string
): SyncedLyricLine[] => {
  const lines = syncedLyrics.split("\n");
  const lyricLines: SyncedLyricLine[] = [];

  const timeTagRegex = /\[(\d{2}):(\d{2})\.(\d{2,3})\]/g;

  for (const line of lines) {
    let match;
    const timeTags: number[] = [];
    let lastIndex = 0;
    while ((match = timeTagRegex.exec(line)) !== null) {
      const minutes = parseInt(match[1], 10);
      const seconds = parseInt(match[2], 10);
      const milliseconds = parseInt(match[3].padEnd(3, "0"), 10);
      const totalMs = minutes * 60000 + seconds * 1000 + milliseconds;
      timeTags.push(totalMs);
      lastIndex = match.index + match[0].length;
    }
    const words = line.substring(lastIndex).trim();
    for (const startTimeMs of timeTags) {
      lyricLines.push({ startTimeMs, words });
    }
  }

  if (
    !(lyricLines[0].words === "" || lyricLines[0].words === " ") &&
    lyricLines[0].startTimeMs !== 0
  ) {
    lyricLines.unshift({ startTimeMs: 0, words: "\u00A0" });
  }

  return lyricLines;
};
