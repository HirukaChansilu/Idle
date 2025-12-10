import useAuth from "../hooks/useAuth";
import usePlayer from "../hooks/usePlayer";
import { capitalizeFirstLetter } from "../lib/func";

import spotifyWhiteLogo from "../assets/Spotify_Primary_Logo_RGB_White.png";
import { Ticker } from "./Ticker";

export const TopBar = () => {
  const { userData } = useAuth();
  const { contextMetadata } = usePlayer();

  return (
    <div className="w-full flex items-center justify-between gap-5 md:gap-16">
      <div className="flex items-center gap-3 flex-1">
        <img
          src={spotifyWhiteLogo}
          alt="Spotify Logo"
          className="w-8 h-8 lg:w-12 lg:h-12 opacity-60"
        />

        <div className="h-fit w-full flex flex-col gap-0.5 lg:gap-1">
          <div className="font-medium opacity-60 leading-none text-xs lg:text-base">
            Playing from{" "}
            {contextMetadata?.type !== "search" &&
              capitalizeFirstLetter(contextMetadata?.type ?? "")}
          </div>

          <Ticker
            containerStylingClass="w-full"
            textStylingClass="font-semibold text-lg lg:text-2xl leading-none opacity-90"
          >
            {contextMetadata?.type === "search"
              ? "Recent Search"
              : contextMetadata?.context_description}
          </Ticker>
        </div>
      </div>

      <div className="w-8 h-8 lg:w-12 lg:h-12">
        {userData && userData.image ? (
          <img
            src={userData.image}
            className="w-8 h-8 lg:w-12 lg:h-12 rounded-full border border-white/10"
          />
        ) : (
          <div className="w-8 h-8 lg:w-12 lg:h-12 rounded-full border border-white/10 bg-white/10 flex items-center justify-center">
            <span className="material-symbols-rounded opacity-60">person</span>
          </div>
        )}
      </div>
    </div>
  );
};
