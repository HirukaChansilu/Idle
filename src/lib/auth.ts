import axios from "axios";

import type { TokenResponse } from "./types";
import { clearTokenCookie, setTokenCookie } from "./cookieManager";

const generateRandomString = (length: number) => {
  const possible =
    "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789";
  const values = crypto.getRandomValues(new Uint8Array(length));
  return values.reduce((acc, x) => acc + possible[x % possible.length], "");
};
const sha256 = async (plain: string) => {
  const encoder = new TextEncoder();
  const data = encoder.encode(plain);
  return window.crypto.subtle.digest("SHA-256", data);
};

const base64encode = (input: ArrayBuffer) => {
  return btoa(String.fromCharCode(...new Uint8Array(input)))
    .replace(/=/g, "")
    .replace(/\+/g, "-")
    .replace(/\//g, "_");
};

const getAuthUrl = async () => {
  const codeVerifier = generateRandomString(64);

  const hashed = await sha256(codeVerifier);
  const codeChallenge = base64encode(hashed);

  const clientId = import.meta.env.VITE_CLIENT_ID;
  const redirectUri = import.meta.env.VITE_REDIRECT_URI;

  const scope =
    "user-read-private user-read-email streaming user-modify-playback-state user-read-playback-state";
  const authUrl = new URL("https://accounts.spotify.com/authorize");

  window.localStorage.setItem("code_verifier", codeVerifier);

  const params = {
    response_type: "code",
    client_id: clientId,
    scope,
    code_challenge_method: "S256",
    code_challenge: codeChallenge,
    redirect_uri: redirectUri,
  };

  authUrl.search = new URLSearchParams(params).toString();

  return authUrl.toString();
};

export const loginWithSpotify = async () => {
  const authUrl = await getAuthUrl();
  window.location.href = authUrl;
};

export const getTokensWithCode = async (
  code: string
): Promise<TokenResponse> => {
  const codeVerifier = localStorage.getItem("code_verifier");

  const url = "https://accounts.spotify.com/api/token";
  const payload = {
    method: "POST",
    headers: {
      "Content-Type": "application/x-www-form-urlencoded",
    },
    body: {
      client_id: import.meta.env.VITE_CLIENT_ID,
      grant_type: "authorization_code",
      code,
      redirect_uri: import.meta.env.VITE_REDIRECT_URI,
      code_verifier: codeVerifier,
    },
  };

  const response = await axios
    .post(url, payload.body, {
      headers: payload.headers,
    })
    .catch((err) => {
      console.error("Error getting tokens:", err.response.data);
      throw err;
    });

  return {
    accessToken: response.data.access_token,
    refreshToken: response.data.refresh_token,
    expiresAt: Date.now() + response.data.expires_in * 1000,
  };
};

export const refreshTokens = async (
  refreshToken: string
): Promise<TokenResponse> => {
  const url = "https://accounts.spotify.com/api/token";

  const payload = {
    method: "POST",
    headers: {
      "Content-Type": "application/x-www-form-urlencoded",
    },
    body: {
      grant_type: "refresh_token",
      refresh_token: refreshToken,
      client_id: import.meta.env.VITE_CLIENT_ID,
    },
  };

  const response = await axios
    .post(url, payload.body, {
      headers: payload.headers,
    })
    .catch((err) => {
      console.error("Error refreshing tokens:", err.response.data);
      throw err;
    });

  return {
    accessToken: response.data.access_token,
    refreshToken: response.data.refresh_token,
    expiresAt: Date.now() + response.data.expires_in * 1000,
  };
};

export const checkAndRefreshTokens = async (
  tokens: TokenResponse
): Promise<TokenResponse> => {
  if (new Date().getTime() > tokens.expiresAt - 10000 && tokens.refreshToken) {
    const newTokens = await refreshTokens(tokens.refreshToken).catch((err) => {
      console.error("Error refreshing tokens:", err.response.data);
      clearTokenCookie();
      throw err;
    });

    setTokenCookie(newTokens);
    return newTokens;
  }

  return tokens;
};
