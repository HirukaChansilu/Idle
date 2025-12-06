import { createContext, useContext, useEffect, useState } from "react";
import AuthContext from "./AuthContext";
import api from "../lib/api";
import { getColorPlatte, getMainColor } from "../lib/func";

interface PlayerContextType {
  player: Spotify.Player | null;
  deviceId: string | null;
  status: Spotify.PlaybackState | null;
  colorPlatte: string[] | null;
  mainColor: string | null;
}

const PlayerContext = createContext<PlayerContextType | null>(null);

const PlayerProvider = ({ children }: { children: React.ReactNode }) => {
  const [player, setPlayer] = useState<Spotify.Player | null>(null);
  const [deviceId, setDeviceId] = useState<string | null>(null);
  const [status, setStatus] = useState<Spotify.PlaybackState | null>(null);
  const [colorPlatte, setColorPlatte] = useState<string[] | null>(null);
  const [mainColor, setMainColor] = useState<string | null>(null);

  const auth = useContext(AuthContext);

  useEffect(() => {
    if (player) return;

    const initializePlayer = () => {
      const newPlayer = new Spotify.Player({
        name: "Idle",
        getOAuthToken: async (cb) => {
          cb((await auth?.getValidToken()) || "");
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
  }, [auth, player]);

  useEffect(() => {
    if (!player) return;

    player.addListener("ready", (data) => {
      console.log("Ready with Device ID", data.device_id);

      api.get("/me/player/devices").then((response) => {
        const id = response.data.devices.find(
          (device: { name: string }) => device.name === "Idle"
        ).id;

        setDeviceId(id);

        api.put("/me/player", {
          device_ids: [id],
          play: false,
        });
      });
    });

    player.addListener("not_ready", ({ device_id }) => {
      console.log("Device ID has gone offline", device_id);
    });

    player.addListener("player_state_changed", (state) => {
      setStatus(state);
    });

    player.connect();

    return () => {
      player.disconnect();
    };
  }, [player]);

  useEffect(() => {
    if (status?.track_window.current_track.album.images[0].url) {
      getColorPlatte(
        status.track_window.current_track.album.images[0].url
      ).then((colors) => {
        setColorPlatte(colors);
      });
      getMainColor(status.track_window.current_track.album.images[0].url).then(
        (color) => {
          setMainColor(color);
        }
      );
    }
  }, [status?.track_window.current_track.album.images]);

  return (
    <PlayerContext.Provider
      value={{ player, deviceId, status, colorPlatte, mainColor }}
    >
      {children}
    </PlayerContext.Provider>
  );
};

export default PlayerContext;
export { PlayerProvider };
