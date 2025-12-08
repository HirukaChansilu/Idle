import usePlayer from "../hooks/usePlayer";

import { Controller } from "./Controller";
import { ProgressBar } from "./ProgressBar";
import { TopBar } from "./TopBar";

export const Player = () => {
  const { status } = usePlayer();

  return (
    <div className="relative w-full min-h-screen flex flex-col justify-between p-12 gap-10">
      <TopBar />

      <div className="flex-1 flex gap-12">
        <div className="w-fit max-w-120 flex-1 flex flex-col items-start justify-end">
          <img
            src={status?.track_window.current_track.album.images[0].url}
            className="rounded-xl w-full"
          />
        </div>

        <div className="min-w-96 flex-1 flex flex-col justify-end items-start gap-8 py-8">
          <div>
            <div className="text-5xl font-bold">
              {status?.track_window.current_track.name}
            </div>
            <div className="text-2xl opacity-60 font-medium">
              {status?.track_window.current_track.artists
                .map((artist) => artist.name)
                .join(", ")}
            </div>
          </div>

          <ProgressBar />

          <Controller />
        </div>
      </div>
    </div>
  );
};
