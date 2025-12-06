import { createContext, type RefObject } from "react";

interface MeshContextType {
  canvasRef: RefObject<HTMLCanvasElement | null>;
  updateColors: (colorPalette: string[]) => void;
  clearColors: () => void;
}

const MeshContext = createContext<MeshContextType | null>(null);

export default MeshContext;
