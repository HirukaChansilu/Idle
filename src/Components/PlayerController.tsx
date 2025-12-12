import usePlayer from "../hooks/usePlayer";
import { Controller } from "./Controller";
import { ProgressBar } from "./ProgressBar";
import { Ticker } from "./Ticker";

export const PlayerController = ({ mini = false }: { mini?: boolean }) => {
  const { status } = usePlayer();

  return (
    <>
      <div className={`w-full flex flex-col ${mini ? "" : "lg:gap-1"}`}>
        <Ticker
          textStylingClass={`${
            mini ? "text-lg xs:text-2xl" : "text-3xl sm:text-4xl lg:text-5xl"
          } font-bold`}
        >
          {status?.track_window.current_track.name}
        </Ticker>

        <Ticker
          textStylingClass={`${
            mini ? "text-xs xs:text-sm" : "text-base sm:text-xl lg:text-2xl"
          } opacity-60 font-medium`}
        >
          {status?.track_window.current_track.artists
            .map((artist) => artist.name)
            .join(", ")}
        </Ticker>
      </div>

      <ProgressBar mini={mini} />

      <Controller mini={mini} />
    </>
  );
};
