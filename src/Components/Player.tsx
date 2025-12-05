import { useEffect, useState } from "react";
import api from "../lib/api";

export const Player = ({ token }: { token: string }) => {
  const [player, setPlayer] = useState<Spotify.Player | undefined>(undefined);
  const [status, setStatus] = useState<Spotify.PlaybackState | null>(null);

  useEffect(() => {
    const initializePlayer = () => {
      const newPlayer = new Spotify.Player({
        name: "Idle",
        getOAuthToken: (cb) => {
          cb(token);
        },
        volume: 0.8,
      });

      setPlayer(newPlayer);
    };

    if (window.Spotify) {
      initializePlayer();
    } else {
      window.onSpotifyWebPlaybackSDKReady = initializePlayer;

      if (!document.getElementById("spotify-web-playback-sdk")) {
        const script = document.createElement("script");
        script.src = "https://sdk.scdn.co/spotify-player.js";
        script.async = true;
        script.id = "spotify-web-playback-sdk";
        document.body.appendChild(script);
      }
    }
  }, [token]);

  useEffect(() => {
    if (!player) return;

    player.addListener("ready", (data) => {
      api.put("/me/player", {
        device_ids: [data.device_id],
        play: false,
      });

      console.log("Ready with Device ID", data.device_id);
    });

    player.addListener("not_ready", (data) => {
      console.log("Device ID has gone offline", data.device_id);
    });

    player.addListener("player_state_changed", (state) => {
      setStatus(state);
    });

    player.connect();

    return () => {
      player.disconnect();
    };
  }, [player]);

  return (
    <>
      <div>
        <h1>Spotify Player</h1>

        {player ? <p>Player is ready</p> : <p>Loading Player...</p>}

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
