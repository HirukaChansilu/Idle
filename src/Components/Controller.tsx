import usePlayer from "../hooks/usePlayer";

const PlayerButton = ({
  icon,
  icon_name,
  mini = false,
  onClick,
  small = false,
  active = true,
}: {
  icon?: string;
  icon_name?: string;
  mini?: boolean;
  onClick?: () => void;
  small?: boolean;
  active?: boolean;
}) => {
  return (
    <button
      className={`transition-opacity duration-300 flex items-center justify-center cursor-pointer ${
        active ? "opacity-100" : "opacity-40"
      } ${mini ? "w-6 h-6 xs:w-10 xs:h-10" : "w-20 h-20"}`}
      onClick={onClick}
    >
      {icon ?? (
        <div
          className={`material-symbols-rounded ${
            mini
              ? small
                ? "text-base! xs:text-xl!"
                : "text-2xl! xs:text-4xl!"
              : small
              ? "text-3xl!"
              : "text-6xl!"
          }`}
        >
          {icon_name}
        </div>
      )}
    </button>
  );
};

export const Controller = ({ mini = false }: { mini?: boolean }) => {
  const { player, status, showLyrics, toggleShowLyrics } = usePlayer();

  return (
    <div
      className={`flex justify-center items-center w-full ${
        mini ? "gap-4 xs:gap-2" : "gap-5"
      }`}
    >
      <PlayerButton
        icon_name="shuffle"
        small
        active={status?.shuffle}
        mini={mini}
      />

      <PlayerButton
        icon_name="skip_previous"
        onClick={() => {
          player?.previousTrack();
        }}
        mini={mini}
      />

      <PlayerButton
        icon_name={status?.paused ? "play_arrow" : "pause"}
        onClick={() => {
          player?.togglePlay();
        }}
        mini={mini}
      />

      <PlayerButton
        icon_name="skip_next"
        onClick={() => {
          player?.nextTrack();
        }}
        mini={mini}
      />

      <PlayerButton
        icon_name="text_ad"
        onClick={toggleShowLyrics}
        small
        active={showLyrics}
        mini={mini}
      />
    </div>
  );
};
