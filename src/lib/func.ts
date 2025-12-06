import { average, prominent } from "color.js";

export const getColorPlatte = async (image: string) => {
  return (await prominent(image, { amount: 4, format: "hex" })) as string[];
};

export const getMainColor = async (image: string) => {
  return (await average(image, { format: "hex" })) as string;
};

export const isSameColorPlatte = (a: string[], b: string[]) => {
  if (a.length !== b.length) return false;
  for (let i = 0; i < a.length; i++) {
    if (a[i] !== b[i]) return false;
  }
  return true;
};
