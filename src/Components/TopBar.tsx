import useAuth from "../hooks/useAuth";
import usePlayer from "../hooks/usePlayer";
import { capitalizeFirstLetter } from "../lib/func";

import spotifyWhiteLogo from "../assets/Spotify_Primary_Logo_RGB_White.png";

export const TopBar = () => {
  const { userData } = useAuth();
  const { contextMetadata } = usePlayer();

  return (
    <div className="w-full flex items-center justify-between">
      <div className="flex items-center gap-3">
        <img
          src={spotifyWhiteLogo}
          alt="Spotify Logo"
          className="w-12 h-12 opacity-60"
        />

        <div className="h-fit">
          <div className="font-medium opacity-60 leading-none">
            Playing from{" "}
            {contextMetadata?.type !== "search" &&
              capitalizeFirstLetter(contextMetadata?.type ?? "")}
          </div>
          <div className="font-semibold text-2xl opacity-90">
            {contextMetadata?.type === "search"
              ? "Recent Search"
              : contextMetadata?.context_description}
          </div>
        </div>
      </div>

      <div>
        {userData && userData.image ? (
          <img
            src={userData.image}
            className="w-12 h-12 rounded-full border border-white/10"
          />
        ) : (
          <div className="w-12 h-12 rounded-full border border-white/10 bg-white/10 flex items-center justify-center">
            <span className="material-symbols-rounded opacity-60">person</span>
          </div>
        )}
      </div>
    </div>
  );
};
