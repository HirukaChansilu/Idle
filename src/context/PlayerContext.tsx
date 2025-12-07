import { createContext } from "react";

import type { Device, Lyrics } from "../lib/types";

interface PlayerContextType {
  player: Spotify.Player | null;
  devices: Device[] | null;
  status: Spotify.PlaybackState | null;
  lyrics: Lyrics | "TrackNotFound" | null;
  colorPalette: string[] | null;
  mainColor: string;
  isPlayerReady: boolean;
}

const PlayerContext = createContext<PlayerContextType | null>(null);

export default PlayerContext;
