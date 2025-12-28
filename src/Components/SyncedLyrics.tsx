import { useEffect, useRef, useState, type RefObject } from "react";
import usePlayer from "../hooks/usePlayer";
import { getSyncedLyricLines } from "../lib/func";

export const SyncedLyrics = ({
  syncedLyrics,
  scrollableDivRef,
  scrolling,
}: {
  syncedLyrics: string;
  scrollableDivRef?: RefObject<HTMLDivElement | null>;
  scrolling: boolean;
}) => {
  const { progress, seek } = usePlayer();

  const [lines, setLines] = useState(() => getSyncedLyricLines(syncedLyrics));
  const [activeLineIndex, setActiveLineIndex] = useState<number>(0);

  const parentDivRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    const updateLines = () => {
      setLines(getSyncedLyricLines(syncedLyrics));
      setActiveLineIndex(0);
    };

    updateLines();
  }, [syncedLyrics]);

  useEffect(() => {
    const update = () => {
      const newActiveLineIndex = lines.findIndex((line, index) => {
        const nextLine = lines[index + 1];
        return (
          progress >= line.startTimeMs &&
          (!nextLine || progress < nextLine.startTimeMs)
        );
      });

      if (newActiveLineIndex !== -1 && newActiveLineIndex !== activeLineIndex) {
        setActiveLineIndex(newActiveLineIndex);
      }
    };

    update();
  }, [progress, lines, activeLineIndex]);

  useEffect(() => {
    if (scrollableDivRef?.current) {
      const scrollableDiv = scrollableDivRef.current;
      const activeLineElement = parentDivRef.current?.children[
        activeLineIndex
      ] as HTMLDivElement | undefined;

      if (activeLineElement && !scrolling) {
        const scrollTop =
          activeLineElement.offsetTop -
          (scrollableDiv.clientHeight / 3 + activeLineElement.clientHeight) / 2;

        scrollableDiv.scrollTo({ top: scrollTop, behavior: "smooth" });
      }
    }
  }, [activeLineIndex, scrollableDivRef, scrolling]);

  return (
    <div className="flex flex-col items-start gap-3" ref={parentDivRef}>
      {lines.map((line, index) => (
        <div
          key={index}
          className={`transition-all duration-300 origin-left cursor-pointer px-2 py-1 lg:py-2 ${
            index === activeLineIndex
              ? "opacity-100"
              : "opacity-40 translate-x-2 rounded-lg hover:bg-white/10 scale-95"
          }`}
          onClick={() => {
            seek(line.startTimeMs);
          }}
        >
          {line.words.length > 0 ? line.words : "\u00A0"}
        </div>
      ))}
    </div>
  );
};
