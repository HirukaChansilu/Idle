import axios from "axios";

import { getTokenCookie } from "./cookieManager";
import { checkAndRefreshTokens } from "./auth";

const api = axios.create({
  baseURL: "https://api.spotify.com/v1",
});

api.interceptors.request.use(async (config) => {
  const tokens = getTokenCookie();

  if (!tokens) {
    return config;
  }

  await checkAndRefreshTokens(tokens).then((newTokens) => {
    config.headers.Authorization = `Bearer ${newTokens.accessToken}`;
  });

  return config;
});

export default api;
