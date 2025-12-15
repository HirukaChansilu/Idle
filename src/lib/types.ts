export interface TokenResponse {
  accessToken: string;
  refreshToken: string;
  expiresAt: number;
}

export interface UserData {
  display_name: string;
  email: string;
  image: string;
  product: string;
}

export interface Device {
  id: string;
  is_active: boolean;
  is_restricted: boolean;
  name: string;
  type: string;
  volume_percent: number | null;
}

export interface Lyrics {
  spotify_track_id: string;
  instrumental: boolean | null;
  plainLyrics: string | null;
  syncedLyrics: string | null;
}

export interface ContextMetadata {
  context_description: string;
  type:
    | "playlist"
    | "album"
    | "artist"
    | "podcast"
    | "show"
    | "audiobook"
    | "station"
    | "user"
    | "search"
    | null;
}

export interface SyncedLyricLine {
  startTimeMs: number;
  words: string;
}
