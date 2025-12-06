import { Outlet } from "react-router";
import MeshContext from "../context/MeshContext";
import { useContext } from "react";
import PlayerContext from "../context/PlayerContext";

export default function Root() {
  const mesh = useContext(MeshContext);
  const player = useContext(PlayerContext);

  return (
    <div
      className="relative w-full h-full overflow-hidden"
      style={{
        background: player?.mainColor || "transparent",
      }}
    >
      <canvas
        ref={mesh?.canvasRef}
        className="absolute top-0 left-0 w-full h-full z-10 opacity-60 blur-3xl scale-110"
      />

      <div className="relative z-20 w-full h-full">
        <Outlet />
      </div>
    </div>
  );
}
