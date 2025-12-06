import { useContext, useEffect, useState } from "react";

import { getColorPalette, getMainColor } from "../lib/colors";
import api from "../lib/api";

import AuthContext from "./AuthContext";
import PlayerContext from "./PlayerContext";
import MeshContext from "./MeshContext";

const PlayerProvider = ({ children }: { children: React.ReactNode }) => {
  const [player, setPlayer] = useState<Spotify.Player | null>(null);
  const [deviceId, setDeviceId] = useState<string | null>(null);
  const [status, setStatus] = useState<Spotify.PlaybackState | null>(null);
  const [colorPalette, setColorPalette] = useState<string[] | null>(null);
  const [mainColor, setMainColor] = useState<string | null>(null);

  const auth = useContext(AuthContext)!;
  const mesh = useContext(MeshContext)!;

  useEffect(() => {
    if (player || !auth?.isAuthenticated) return;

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
    if (!player || !auth?.isAuthenticated) return;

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
  }, [auth?.isAuthenticated, player]);

  useEffect(() => {
    if (!auth?.isAuthenticated) return;

    if (status?.track_window.current_track.album.images[0].url) {
      getColorPalette(
        status.track_window.current_track.album.images[0].url
      ).then((colors) => {
        setColorPalette(colors);
      });
      getMainColor(status.track_window.current_track.album.images[0].url).then(
        (color) => {
          setMainColor(color);
        }
      );
    }
  }, [auth?.isAuthenticated, status?.track_window.current_track.album.images]);

  useEffect(() => {
    if (mesh && colorPalette) {
      mesh.updateColors(colorPalette);
    }
  }, [mesh, colorPalette]);

  return (
    <PlayerContext.Provider
      value={{ player, deviceId, status, colorPalette, mainColor }}
    >
      {children}
    </PlayerContext.Provider>
  );
};

export default PlayerProvider;
