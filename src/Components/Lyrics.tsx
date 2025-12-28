import { useEffect, useRef, useState } from "react";
import usePlayer from "../hooks/usePlayer";
import { SyncedLyrics } from "./SyncedLyrics";

export const Lyrics = () => {
  const { showLyrics, lyrics } = usePlayer();

  const [scrolling, setScrolling] = useState<boolean>(false);
  const [scrollTimeout, setScrollTimeout] = useState<number | null>(null);

  const scrollableDivRef = useRef<HTMLDivElement | null>(null);

  // TODO: Fix not being false on top and bottom
  const handleUserScroll = () => {
    setScrolling(true);
    if (scrollTimeout !== null) {
      clearTimeout(scrollTimeout);
    }
    const timeout = setTimeout(() => {
      setScrolling(false);
    }, 2000);
    setScrollTimeout(timeout);
  };

  const handleInteractionStart = () => {
    setScrolling(true);
    if (scrollTimeout !== null) {
      clearTimeout(scrollTimeout);
    }
  };

  // TODO: cleanup
  useEffect(() => {
    setScrolling(false);
  }, [lyrics]);

  return (
    <div
      className={`relative w-full overflow-hidden flex-1 transition-all duration-500 ${
        showLyrics
          ? "opacity-100 max-h-300 lg:max-h-none"
          : "opacity-0 max-h-0 lg:max-h-none"
      }`}
    >
      <div
        className="absolute inset-0 w-full h-full whitespace-pre-wrap text-left overflow-y-scroll font-bold text-xl lg:text-3xl mask-[linear-gradient(to_bottom,transparent,black_5rem,black_calc(100%-5rem),transparent)] mask-no-repeat"
        ref={scrollableDivRef}
        onScroll={handleUserScroll}
        onWheel={handleInteractionStart}
        onTouchStart={handleInteractionStart}
      >
        {lyrics ? (
          lyrics.syncedLyrics ? (
            <>
              <div className="h-6" />
              <SyncedLyrics
                syncedLyrics={lyrics.syncedLyrics}
                scrollableDivRef={scrollableDivRef}
                scrolling={scrolling}
              />
            </>
          ) : lyrics.plainLyrics ? (
            <>
              <div className="h-12" />
              <div className="opacity-60">{lyrics.plainLyrics}</div>
            </>
          ) : (
            <>
              <div className="h-10" />
              <div className="opacity-60">No lyrics found for this track.</div>
            </>
          )
        ) : (
          <>
            <div className="h-10" />
            <div className="opacity-60">Loading</div>
          </>
        )}

        <div className="h-12" />
      </div>
    </div>
  );
};
