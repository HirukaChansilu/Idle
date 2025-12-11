import { createContext } from "react";

import type { ContextMetadata, Device, Lyrics } from "../lib/types";

interface PlayerContextType {
  player: Spotify.Player | null;
  devices: Device[] | null;
  status: Spotify.PlaybackState | null;
  lyrics: Lyrics | "TrackNotFound" | null;
  showLyrics: boolean;
  toggleShowLyrics: () => void;
  progress: number;
  seek: (positionMs: number) => void;
  contextMetadata: ContextMetadata | null;
  colorPalette: string[] | null;
  mainColor: string;
  isPlayerReady: boolean;
}

const PlayerContext = createContext<PlayerContextType | null>(null);

export default PlayerContext;
