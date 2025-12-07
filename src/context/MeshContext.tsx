import { createContext, type RefObject } from "react";

interface MeshContextType {
  mainColor: string;
  colorPalette: string[] | null;
  canvasRef: RefObject<HTMLCanvasElement | null>;
  updateColors: (colorPalette: string[]) => void;
  clearColors: () => void;
}

const MeshContext = createContext<MeshContextType | null>(null);

export default MeshContext;
