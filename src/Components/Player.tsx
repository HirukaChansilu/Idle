import { useEffect, useState } from "react";
import usePlayer from "../hooks/usePlayer";

import { Lyrics } from "./Lyrics";
import { PlayerController } from "./PlayerController";
import { TopBar } from "./TopBar";

export const Player = () => {
  const { status, showLyrics } = usePlayer();
  const [renderControllers, setRenderControllers] = useState(true);
  const [renderMiniControllers, setRenderMiniControllers] = useState(false);

  useEffect(() => {
    const handleRenderControllers = () => {
      if (showLyrics) {
        setRenderMiniControllers(true);

        return setTimeout(() => {
          setRenderControllers(false);
        }, 600);
      } else {
        setRenderControllers(true);

        return setTimeout(() => {
          setRenderMiniControllers(false);
        }, 600);
      }
    };

    const timeout = handleRenderControllers();

    return () => clearTimeout(timeout);
  }, [showLyrics]);

  return (
    <div className="relative w-full min-h-screen flex flex-col justify-between p-6 xs:p-8 lg:p-12 gap-6 lg:gap-10">
      <TopBar />

      <div className="flex-1 flex flex-col md:flex-row gap-6 lg:gap-12">
        <div
          className={`relative w-full md:w-fit lg:max-w-120 md:flex-none lg:flex-1 flex flex-col items-start justify-end md:min-h-60 md:h-[calc(100vh-7.5rem)] lg:h-auto md:aspect-square lg:aspect-none transition-all duration-500 ${
            showLyrics ? "xs:flex-none" : "xs:flex-1"
          }`}
        >
          <div
            className={`lg:absolute flex-1 md:flex-none inset-0 w-full h-full flex md:flex-col justify-center md:justify-end xs:items-center lg:items-stretch md:gap-0 transition-all duration-500 ${
              showLyrics ? "gap-2 xs:gap-5" : "gap-0"
            }`}
          >
            <div
              className={`overflow-hidden aspect-square md:h-full lg:h-auto lg:w-full transition-all duration-500 ${
                showLyrics
                  ? "w-28 xs:h-48 xs:w-auto"
                  : "w-[calc(100vw-2rem)] xs:w-auto xs:h-[calc(100vh-27.5rem)] delay-600 md:delay-0"
              }`}
            >
              <img
                src={status?.track_window.current_track.album.images[0].url}
                alt="Album Art"
                className="w-full h-full object-contain object-center rounded-xl"
              />
            </div>

            <div
              className={`w-full flex-1 md:flex-none flex flex-col gap-2 xs:gap-3 text-center transition-all duration-500 ${
                showLyrics
                  ? "opacity-100 xs:pt-5 max-w-180 md:max-w-none md:max-h-100 delay-600 md:delay-0"
                  : "opacity-0 pt-0 max-w-0 md:max-w-none md:max-h-0"
              }`}
            >
              {renderMiniControllers && <PlayerController mini />}
            </div>
          </div>
        </div>

        <div
          className={`lg:min-w-96 w-full md:h-[calc(100vh-8rem)] lg:h-auto flex flex-col xs:justify-end md:justify-evenly lg:justify-end items-start text-center lg:text-left transition-all duration-500 ${
            showLyrics ? "flex-1 lg:flex-3" : "flex-1 xs:flex-none md:flex-1"
          }`}
        >
          <Lyrics />

          <div
            className={`w-full flex-1 flex flex-col justify-center gap-8 transition-all duration-500 ${
              showLyrics
                ? "opacity-0 py-0 max-h-0"
                : "opacity-100 py-8 max-h-120"
            }`}
          >
            {renderControllers && <PlayerController />}
          </div>
        </div>
      </div>
    </div>
  );
};
