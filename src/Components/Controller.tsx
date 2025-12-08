import usePlayer from "../hooks/usePlayer";

const PlayerButton = ({
  icon,
  icon_name,
  onClick,
}: {
  icon?: string;
  icon_name?: string;
  onClick?: () => void;
}) => {
  return (
    <button
      className="w-20 h-20 hover:opacity-60 transition-opacity duration-300 flex items-center justify-center cursor-pointer"
      onClick={onClick}
    >
      {icon ?? (
        <span className="material-symbols-rounded text-7xl!">{icon_name}</span>
      )}
    </button>
  );
};

export const Controller = () => {
  const { player, status } = usePlayer();

  return (
    <div className="flex justify-center items-center gap-5 w-full">
      <PlayerButton
        icon_name="skip_previous"
        onClick={() => {
          player?.previousTrack();
        }}
      />
      <PlayerButton
        icon_name={status?.paused ? "play_arrow" : "pause"}
        onClick={() => {
          player?.togglePlay();
        }}
      />
      <PlayerButton
        icon_name="skip_next"
        onClick={() => {
          player?.nextTrack();
        }}
      />
    </div>
  );
};
