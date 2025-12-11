import { Outlet } from "react-router";

import useMesh from "../hooks/useMesh";
import usePlayer from "../hooks/usePlayer";

export default function Root() {
  const mesh = useMesh();
  const player = usePlayer();

  return (
    <div
      className="relative w-full h-full overflow-hidden transition-colors duration-1000"
      style={{
        background: player.mainColor,
      }}
    >
      {/* <canvas
        ref={mesh?.canvasRef}
        className="absolute inset-0 w-full h-full z-10 opacity-60"
      /> */}

      <div className="absolute inset-0 w-full h-full bg-black/20 z-15" />

      <div className="relative z-20 w-screen h-full min-h-screen">
        <Outlet />
      </div>
    </div>
  );
}
