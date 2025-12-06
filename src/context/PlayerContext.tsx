import { createContext } from "react";

interface PlayerContextType {
  player: Spotify.Player | null;
  deviceId: string | null;
  status: Spotify.PlaybackState | null;
  colorPalette: string[] | null;
  mainColor: string | null;
}

const PlayerContext = createContext<PlayerContextType | null>(null);

export default PlayerContext;
