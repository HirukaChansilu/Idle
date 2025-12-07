import { useEffect, useState, type ReactNode } from "react";

import useAuth from "../hooks/useAuth";
import useMesh from "../hooks/useMesh";
import {
  getColorPalette,
  getInitialMainColor,
  getMainColor,
} from "../lib/colors";
import { activateDevice, getAvailableDevices } from "../lib/api";

import PlayerContext from "./PlayerContext";
import type { Device } from "../lib/types";

const PlayerProvider = ({ children }: { children: ReactNode }) => {
  const [player, setPlayer] = useState<Spotify.Player | null>(null);
  const [devices, setDevices] = useState<Device[] | null>(null);
  const [isPlayerReady, setIsPlayerReady] = useState<boolean>(false);
  const [status, setStatus] = useState<Spotify.PlaybackState | null>(null);
  const [colorPalette, setColorPalette] = useState<string[] | null>(null);
  const [mainColor, setMainColor] = useState<string>(getInitialMainColor());

  const auth = useAuth();
  const mesh = useMesh();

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

    player.addListener("ready", async (data) => {
      console.log("Ready with Device ID", data.device_id);

      const devicesLocal = await getAvailableDevices();
      setDevices(devicesLocal);

      const idleId = devicesLocal.find(
        (device: { name: string }) => device.name === "Idle"
      )?.id;

      await activateDevice(idleId || data.device_id);
      setIsPlayerReady(true);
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
      value={{
        player,
        devices,
        status,
        colorPalette,
        mainColor,
        isPlayerReady,
      }}
    >
      {children}
    </PlayerContext.Provider>
  );
};

export default PlayerProvider;
