import usePlayer from "../hooks/usePlayer";

import { Controller } from "./Controller";
import { ProgressBar } from "./ProgressBar";
import { Ticker } from "./Ticker";
import { TopBar } from "./TopBar";

export const Player = () => {
  const { status } = usePlayer();

  return (
    <div className="relative w-full min-h-screen flex flex-col justify-between p-6 xs:p-8 lg:p-12 gap-6 lg:gap-10">
      <TopBar />

      <div className="flex-1 flex flex-col md:flex-row gap-6 lg:gap-12">
        <div className="relative w-full md:w-fit lg:max-w-120 xs:flex-1 md:flex-none lg:flex-1 flex flex-col items-start justify-end min-h-60 md:h-[calc(100vh-8rem)] lg:h-auto md:aspect-square lg:aspect-none">
          <div className="xs:absolute md:static lg:absolute inset-0 w-full h-full flex flex-col justify-center lg:justify-end items-center">
            <div className="rounded-xl overflow-hidden">
              <img
                src={status?.track_window.current_track.album.images[0].url}
                className="h-full w-full object-contain object-center lg:object-bottom"
              />
            </div>
          </div>
        </div>

        <div className="lg:min-w-96 w-full flex-1 xs:flex-none md:flex-1 flex flex-col justify-evenly xs:justify-end md:justify-evenly lg:justify-end items-start gap-6 lg:gap-8 py-8 text-center lg:text-left">
          <div className="w-full flex flex-col">
            <Ticker textStylingClass="text-3xl sm:text-4xl lg:text-5xl font-bold">
              {status?.track_window.current_track.name}
            </Ticker>
            <Ticker textStylingClass="text-base sm:text-xl lg:text-2xl opacity-60 font-medium">
              {status?.track_window.current_track.artists
                .map((artist) => artist.name)
                .join(", ")}
            </Ticker>
          </div>

          <ProgressBar />

          <Controller />

          {/* <div className="xs:hidden" /> */}
        </div>
      </div>
    </div>
  );
};
