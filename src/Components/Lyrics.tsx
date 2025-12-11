import usePlayer from "../hooks/usePlayer";

export const Lyrics = () => {
  const { showLyrics, lyrics } = usePlayer();

  return (
    <div
      className={`bg-red-400 relative w-full h-full overflow-hidden flex-1 transition-opacity duration-500 ${
        showLyrics ? "opacity-100" : "opacity-0"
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
