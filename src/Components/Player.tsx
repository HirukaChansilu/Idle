import { useContext } from "react";

import PlayerContext from "../context/PlayerContext";

export const Player = () => {
  const { player, status, colorPalette, mainColor } =
    useContext(PlayerContext)!;

  return (
    <>
      <div className="p-4 rounded-lg text-white">
        <div
          className="w-full h-2"
          style={{ backgroundColor: mainColor ?? "" }}
        />
        <div className="flex items-center">
          {colorPalette?.map((color, index) => (
            <div
              key={index}
              style={{ backgroundColor: color }}
              className="w-full h-2"
            />
          ))}
        </div>

        {player ? <p></p> : <p>Loading Player...</p>}

        <p>Track: {status?.track_window.current_track.name}</p>
        <p>
          Artist:{" "}
          {status?.track_window.current_track.artists
            .map((artist) => artist.name)
            .join(", ")}
        </p>

        <p>
          {status?.position} / {status?.duration} ms
        </p>

        <img
          src={status?.track_window.current_track.album.images[0].url}
          alt="Album Art"
        />

        <button
          className="bg-white/20 hover:bg-white/30 hover:cursor-pointer text-black px-4 py-2 rounded-md mr-2 btn-spotify"
          onClick={() => {
            player?.previousTrack();
          }}
        >
          &lt;&lt;
        </button>

        <button
          className="bg-white/20 hover:bg-white/30 hover:cursor-pointer text-black px-4 py-2 rounded-md mr-2 btn-spotify"
          onClick={() => {
            player?.togglePlay();
          }}
        >
          {status?.paused ? "PLAY" : "PAUSE"}
        </button>

        <button
          className="bg-white/20 hover:bg-white/30 hover:cursor-pointer text-black px-4 py-2 rounded-md mr-2 btn-spotify"
          onClick={() => {
            player?.nextTrack();
          }}
        >
          &gt;&gt;
        </button>
      </div>
    </>
  );
};
