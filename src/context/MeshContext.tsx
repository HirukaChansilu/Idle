import { createContext, useEffect, useRef, useState } from "react";
import { useMeshGradient } from "@mesh-gradient/react";
import { isSameColorPlatte } from "../lib/func";

interface MeshContextType {
  canvasRef: React.RefObject<HTMLCanvasElement | null>;
  updateColors: (colorPlatte: string[]) => void;
}

const MeshContext = createContext<MeshContextType | null>(null);

const MeshProvider = ({ children }: { children: React.ReactNode }) => {
  const { instance } = useMeshGradient();

  const [colorPlatteLocal, setColorPlatteLocal] = useState<string[]>([
    "#ff0080",
    "#0080ff",
    "#ff0080",
    "#0080ff",
  ]);

  const updateColors = (colorPlatte: string[]) => {
    if (isSameColorPlatte(colorPlatte, colorPlatteLocal)) return;

    instance?.update({
      colors: colorPlatte as [string, string, string, string],
      transition: true,
      transitionDuration: 500,
    });

    setColorPlatteLocal(colorPlatte);
  };

  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    if (!instance || !canvasRef.current || instance.isInitialized) return;

    instance.init(canvasRef.current, {
      colors: colorPlatteLocal as [string, string, string, string],
      animationSpeed: 0.1,
    });
  }, [instance, canvasRef, colorPlatteLocal]);

  return (
    <MeshContext.Provider
      value={{
        canvasRef,
        updateColors,
      }}
    >
      {children}
    </MeshContext.Provider>
  );
};

export default MeshContext;
export { MeshProvider };
