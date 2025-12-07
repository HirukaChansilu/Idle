import { useContext } from "react";
import PlayerContext from "../context/PlayerContext";

const usePlayer = () => {
    const playerContext = useContext(PlayerContext)!;

    if (!playerContext) {
        throw new Error("usePlayer must be used within a PlayerProvider");
    }

    return playerContext;
}

export default usePlayer;