import usePlayer from "../hooks/usePlayer";

export const Lyrics = () => {
  const { showLyrics, lyrics } = usePlayer();

  return (
    <div
      className={`bg-red-400 relative w-full overflow-hidden flex-1 transition-all duration-500 ${
        showLyrics
          ? "opacgity-100 max-h-300 lg:max-h-none"
          : "opgacity-0 max-h-0 lg:max-h-none"
      }`}
    >
      <div className="absolute inset-0 w-full h-full">
        {lyrics
          ? lyrics === "TrackNotFound"
            ? "Lyrics not found for this track."
            : lyrics.syncedLyrics || lyrics.plainLyrics
          : "loading"}
      </div>
    </div>
  );
};
