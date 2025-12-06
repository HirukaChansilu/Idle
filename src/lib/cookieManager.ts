import type { TokenResponse } from "./types";

export const setTokenCookie = (tokens: TokenResponse) => {
  localStorage.setItem("access_token", tokens.accessToken);
  localStorage.setItem("refresh_token", tokens.refreshToken);
  localStorage.setItem("expires_at", tokens.expiresAt.toString());
};

export const clearTokenCookie = () => {
  console.log("Clear local");

  localStorage.clear();
};

export const getTokenCookie = () => {
  const accessToken = localStorage.getItem("access_token");
  const refreshToken = localStorage.getItem("refresh_token");
  const expiresAt = localStorage.getItem("expires_at");

  if (!accessToken || !refreshToken) {
    return null;
  }

  return {
    accessToken,
    refreshToken,
    expiresAt: expiresAt ? parseInt(expiresAt) : 0,
  } as TokenResponse;
};
