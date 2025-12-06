import { useEffect, useRef, useState } from "react";
import { useMeshGradient } from "@mesh-gradient/react";

import { generateInitialPalette, isSameColorPalette } from "../lib/colors";

import MeshContext from "./MeshContext";

const MeshProvider = ({ children }: { children: React.ReactNode }) => {
  const { instance } = useMeshGradient();

  const [colorPaletteLocal, setColorPaletteLocal] = useState<string[]>(
    generateInitialPalette()
  );

  const updateColors = (colorPalette: string[]) => {
    if (isSameColorPalette(colorPalette, colorPaletteLocal)) return;

    instance?.update({
      colors: colorPalette as [string, string, string, string],
      transition: true,
      transitionDuration: 500,
      frequency: 0.0001,
      animationSpeed: 0.5,
    });

    setColorPaletteLocal(colorPalette);
  };

  const clearColors = () => {
    const initialPalette = generateInitialPalette();
    updateColors(initialPalette);
  };

  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    if (!instance || !canvasRef.current || instance.isInitialized) return;

    instance.init(canvasRef.current, {
      colors: colorPaletteLocal as [string, string, string, string],
      animationSpeed: 0.5,
      frequency: 0.0001,
    });
  }, [instance, canvasRef, colorPaletteLocal]);

  return (
    <MeshContext.Provider
      value={{
        canvasRef,
        updateColors,
        clearColors,
      }}
    >
      {children}
    </MeshContext.Provider>
  );
};

export default MeshProvider;
