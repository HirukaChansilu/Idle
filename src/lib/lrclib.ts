import axios, { type AxiosResponse } from "axios";
import type { Lyrics } from "./types";

function parameterSafe(value: string): string {
  return value.replace(/ /g, "+");
}

const lrclib = axios.create({
  baseURL: "https://lrclib.net/api",
});

const getLyricsByTrackSignature = async (
  track: Spotify.Track
): Promise<Lyrics> => {
  const response = await lrclib
    .get("/get", {
      params: {
        track_name: parameterSafe(track.name),
        artist_name: parameterSafe(track.artists[0].name),
        album_name: parameterSafe(track.album.name),
        duration: Math.floor(track.duration_ms / 1000),
      },
    })
    .catch((err) => {
      if (err.response.data.name === "TrackNotFound") {
        return "TrackNotFound";
      } else {
        console.error(
          "Error fetching lyrics from lrclib:",
          err.response?.data || err.message
        );
        throw err;
      }
    });

  if (response === "TrackNotFound") {
    return {
      spotify_track_id: track.id ?? "",
      instrumental: null,
      plainLyrics: null,
      syncedLyrics: null,
    };
  } else {
    const data = (response as AxiosResponse).data;

    return {
      spotify_track_id: track.id ?? "",
      instrumental: data.instrumental,
      plainLyrics: data.plainLyrics,
      syncedLyrics: data.syncedLyrics,
    };
  }
};

const searchTrackLyrics = async (track: Spotify.Track): Promise<Lyrics> => {
  const response = await lrclib.get("/search", {
    params: {
      track_name: parameterSafe(track.name),
      artist_name: parameterSafe(track.artists[0].name),
      album_name: parameterSafe(track.album.name),
    },
  });

  if (response.data.length === 0) {
    return {
      spotify_track_id: track.id ?? "",
      instrumental: null,
      plainLyrics: null,
      syncedLyrics: null,
    };
  }

  const data = response.data[0];

  return {
    spotify_track_id: track.id ?? "",
    instrumental: data.instrumental,
    plainLyrics: data.plainLyrics,
    syncedLyrics: data.syncedLyrics,
  };
};

export const getLyrics = async (track: Spotify.Track): Promise<Lyrics> => {
  let lyrics = await getLyricsByTrackSignature(track);
  if (!lyrics.plainLyrics && !lyrics.syncedLyrics) {
    lyrics = await searchTrackLyrics(track);
  }
  return lyrics;
};

export default lrclib;
