import { average, prominent } from "color.js";

export const getColorPlatte = async (image: string) => {
  return (await prominent(image, { amount: 5, format: "hex" })) as string[];
};

export const getMainColor = async (image: string) => {
  return (await average(image, { format: "hex" })) as string;
};
