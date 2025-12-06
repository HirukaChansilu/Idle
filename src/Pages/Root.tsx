import { useContext } from "react";
import { Outlet } from "react-router";

import { getInitialMainColor } from "../lib/colors";

import MeshContext from "../context/MeshContext";
import PlayerContext from "../context/PlayerContext";

export default function Root() {
  const mesh = useContext(MeshContext);
  const player = useContext(PlayerContext);

  return (
    <div
      className="relative w-full h-full overflow-hidden"
      style={{
        background: player?.mainColor || getInitialMainColor(),
      }}
    >
      <canvas
        ref={mesh?.canvasRef}
        className="absolute inset-0 w-full h-full z-10 opacity-60"
      />

      <div className="absolute inset-0 w-full h-full bg-black/20 z-15" />

      <div className="relative z-20 w-screen h-full min-h-screen">
        <Outlet />
      </div>
    </div>
  );
}
