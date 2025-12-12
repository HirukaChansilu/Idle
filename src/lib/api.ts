import axios from "axios";

import type { Device, UserData } from "./types";

import { getTokenCookie } from "./cookieManager";

const api = axios.create({
  baseURL: "https://api.spotify.com/v1",
});

api.interceptors.request.use(async (config) => {
  const tokens = getTokenCookie();

  if (!tokens) {
    return config;
  }

  config.headers.Authorization = `Bearer ${tokens.accessToken}`;

  return config;
});

export const getAvailableDevices = async (): Promise<Device[]> => {
  const response = await api.get("/me/player/devices");
  return response.data.devices;
};

export const activateDevice = async (deviceId: string) => {
  await api.put("/me/player", {
    device_ids: [deviceId],
    play: false,
  });
};

export const getUserData = async (): Promise<UserData> => {
  // const response = await api.get("/me");

  // return {
  //   display_name: response.data.display_name,
  //   email: response.data.email,
  //   image: response.data.images[0]?.url || "",
  //   product: response.data.product,
  // };

  return {
    display_name: "Test User",
    email: "",
    image: "",
    product: "premium",
  };
};

export default api;
