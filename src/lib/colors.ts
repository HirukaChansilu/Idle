import ColorThief from "colorthief";

const colorGroups = {
  morning: [
    "#FFE5B4",
    "#FFD700",
    "#FFC300",
    "#FDEE00",
    "#FFEFD5",
    "#fffc00",
    "#D3CCE3",
    "#db36a4",
    "#FFAFBD",
    "#ffc3a0",
    "#FFF1C1",
    "#FFD8A8",
    "#F6D365",
    "#F9D976",
    "#FFE39F",
    "#FFD1BA",
  ],
  midday: [
    "#FFA500",
    "#FF4500",
    "#FFD700",
    "#1E90FF",
    "#00BFFF",
    "#7FFF00",
    "#FF8C00",
    "#DAA520",
    "#00CED1",
    "#20B2AA",
    "#32CD32",
    "#00FA9A",
    "#87CEFA",
    "#5F9EA0",
    "#66CDAA",
    "#48D1CC",
  ],
  evening: [
    "#FF4500",
    "#FF8C00",
    "#9932CC",
    "#8A2BE2",
    "#483D8B",
    "#800080",
    "#C71585",
    "#FA8072",
    "#FF6F61",
    "#E066FF",
    "#BA55D3",
    "#DA70D6",
    "#D87093",
    "#CD5C5C",
    "#C46210",
    "#B22222",
  ],
  night: [
    "#0B132B",
    "#1B2430",
    "#0F3460",
    "#16213E",
    "#1E1E2E",
    "#2C3E50",
    "#22313F",
    "#112D4E",
    "#0A0A23",
    "#1F1B24",
    "#2E1A47",
    "#191970",
    "#2F4F4F",
    "#000022",
    "#2D2A32",
    "#1A1A2E",
  ],
};

const colorThief = new ColorThief();

const loadImage = (url: string): Promise<HTMLImageElement> => {
  return new Promise((resolve, reject) => {
    const img = new Image();
    img.crossOrigin = "Anonymous";
    img.onload = () => resolve(img);
    img.onerror = (e) => reject(e);
    img.src = url;
  });
};

const getColorHex = (color: number[]) => {
  const r = color[0].toString(16).padStart(2, "0");
  const g = color[1].toString(16).padStart(2, "0");
  const b = color[2].toString(16).padStart(2, "0");
  return `#${r}${g}${b}`;
};

export const getMainColor = async (imageUrl: string) => {
  const img = await loadImage(imageUrl);
  const color = colorThief.getColor(img);
  return getColorHex(color);
};

export const getColorPalette = async (imageUrl: string) => {
  const img = await loadImage(imageUrl);
  const colors = colorThief.getPalette(img, 4);
  return colors.map((color) => getColorHex(color));
};

export const isSameColorPalette = (a: string[], b: string[]) => {
  if (a.length !== b.length) return false;
  for (let i = 0; i < a.length; i++) {
    if (a[i] !== b[i]) return false;
  }
  return true;
};

const getPaletteSelectionsBasedOnHour = (): string[] => {
  const hour = new Date().getHours();

  let groupKey: keyof typeof colorGroups;

  if (hour >= 5 && hour < 11) {
    groupKey = "morning";
  } else if (hour >= 11 && hour < 17) {
    groupKey = "midday";
  } else if (hour >= 17 && hour < 21) {
    groupKey = "evening";
  } else {
    groupKey = "night";
  }

  return [...colorGroups[groupKey]];
};

export const generateInitialPalette = () => {
  const availableColors = getPaletteSelectionsBasedOnHour();
  const palette = ["", "", "", ""];

  for (let i = 0; i < 4; i++) {
    const randomIndex = Math.floor(Math.random() * availableColors.length);
    palette[i] = availableColors[randomIndex];
    availableColors.splice(randomIndex, 1);
  }

  return palette;
};

export const getInitialMainColor = () => {
  const colors = getPaletteSelectionsBasedOnHour();
  return colors[Math.floor(Math.random() * colors.length)];
};
