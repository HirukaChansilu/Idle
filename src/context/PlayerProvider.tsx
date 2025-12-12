import { useEffect, useState, type ReactNode } from "react";

import useAuth from "../hooks/useAuth";
import useMesh from "../hooks/useMesh";
import {
  getColorPalette,
  getInitialMainColor,
  getMainColor,
} from "../lib/colors";
import { activateDevice, getAvailableDevices } from "../lib/api";
import type { ContextMetadata, Device, Lyrics } from "../lib/types";
import { getLyrics } from "../lib/lrclib";

import PlayerContext from "./PlayerContext";
import { getTokenCookie } from "../lib/cookieManager";

const PlayerProvider = ({ children }: { children: ReactNode }) => {
  const [player, setPlayer] = useState<Spotify.Player | null>(null);
  const [devices, setDevices] = useState<Device[] | null>(null);
  const [isPlayerReady, setIsPlayerReady] = useState<boolean>(false);
  const [status, setStatus] = useState<Spotify.PlaybackState | null>(null);
  const [contextMetadata, setContextMetadata] =
    useState<ContextMetadata | null>(null);
  const [progress, setProgress] = useState<number>(0);
  const [lyrics, setLyrics] = useState<Lyrics | "TrackNotFound" | null>(null);
  const [showLyrics, setShowLyrics] = useState<boolean>(false);
  const [colorPalette, setColorPalette] = useState<string[] | null>(null);
  const [mainColor, setMainColor] = useState<string>(getInitialMainColor());

  const [playbackInterval, setPlaybackInterval] = useState<number>(0);

  const auth = useAuth();
  const mesh = useMesh();

  useEffect(() => {
    if (player || !auth?.isAuthenticated) return;

    const initializePlayer = async () => {
      const newPlayer = new Spotify.Player({
        name: "Idle",
        getOAuthToken: async (cb) => {
          const authToken = await auth.getValidToken();
          const localStorageToken = getTokenCookie();

          console.log("Got auth token for cb: ", authToken);
          console.log("Stuff in local storage: ", localStorageToken);
          console.log(
            "local storage one will expire at: ",
            new Date(localStorageToken?.expiresAt || "")
          );

          cb(authToken!);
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

    player.addListener("initialization_error", ({ message }) => {
      console.error("Initialization Error:", message);
    });

    player.addListener("authentication_error", ({ message }) => {
      console.error("Authentication Error:", message);
    });

    player.addListener("account_error", ({ message }) => {
      console.error("Account Error:", message);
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

  // TODO: Don't fetch lyrics if the current track is the same as before (handle track not found also)
  // useEffect(() => {
  //   const getLyricsForCurrentTrack = async () => {
  //     console.log("Getting lyrics");
  //     setLyrics(null);

  //     if (!status?.track_window.current_track) {
  //       setLyrics(null);
  //       return;
  //     }

  //     const lyricsLocal = await getLyrics(status.track_window.current_track);
  //     setLyrics(lyricsLocal);
  //   };

  //   const currentTrackId = status?.track_window.current_track.id;

  //   if (!currentTrackId || !showLyrics) {
  //     return;
  //   }

  //   getLyricsForCurrentTrack();
  //   // eslint-disable-next-line react-hooks/exhaustive-deps
  // }, [status?.track_window.current_track.id, showLyrics]);

  useEffect(() => {
    if (!status?.context.uri) {
      setContextMetadata(null);
      return;
    }

    const type = status.context.uri.split(":")[1] as ContextMetadata["type"];

    setContextMetadata({
      context_description:
        (
          status.context.metadata as unknown as {
            context_description: string;
          }
        ).context_description || "",
      type: type || null,
    });
  }, [status?.context]);

  useEffect(() => {
    if (status?.position === undefined) return;

    setProgress(status.position);

    if (status.paused || status.position === 0) {
      return;
    }

    const interval = setInterval(() => {
      setProgress((p) => p + 200);
    }, 200);

    setPlaybackInterval(interval);

    return () => {
      clearInterval(interval);
    };
  }, [status?.position, setProgress, status?.paused]);

  const seek = (positionMs: number) => {
    if (!player) return;
    clearInterval(playbackInterval);
    player.seek(positionMs);
    setProgress(positionMs);
  };

  const toggleShowLyrics = () => {
    setShowLyrics((prev) => !prev);
  };

  return (
    <PlayerContext.Provider
      value={{
        player,
        devices,
        status,
        lyrics,
        showLyrics,
        toggleShowLyrics,
        progress,
        seek,
        contextMetadata,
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
