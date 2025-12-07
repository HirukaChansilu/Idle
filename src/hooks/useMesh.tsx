import { useContext } from "react";
import MeshContext from "../context/MeshContext";

const useMesh = () => {
  const meshContext = useContext(MeshContext)!;

  if (!meshContext) {
    throw new Error("useMesh must be used within a MeshProvider");
  }

  return meshContext;
};

export default useMesh;
