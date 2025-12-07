import { useEffect, useState } from "react";
import { logEvent } from "firebase/analytics";

import { loginWithSpotify } from "../lib/auth";
import { analytics } from "../lib/firebase";

import { Loader } from "./Loader";
import { BasePage } from "./BasePage";

import spotifyWhiteLogo from "../assets/Spotify_Primary_Logo_RGB_White.png";

export const Landing = () => {
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    logEvent(analytics, "screen_view", {
      firebase_screen: "Landing",
      firebase_screen_class: "Landing",
    });
  }, []);

  return (
    <BasePage>
      <div className="text-center">
        <h1 className="font-cabinet-grotesk font-bold text-8xl md:text-9xl leading-[0.8]">
          Idle
        </h1>
        <p className="md:text-lg opacity-80">
          Aesthetic idle music player for Spotify
        </p>
      </div>

      <button
        className="relative px-5 md:px-6 py-4 bg-[#121212]/60 rounded-full flex items-center gap-5 md:gap-8 cursor-pointer transition duration-500 hover:bg-[#121212]"
        onClick={() => {
          setLoading(true);
          loginWithSpotify();
        }}
      >
        <img
          src={spotifyWhiteLogo}
          alt="Spotify Logo"
          className="w-6 md:w-8 h-auto transition-opacity"
          style={{
            opacity: loading ? 0 : 1,
          }}
        />
        <div
          className="font-medium transition-opacity"
          style={{ opacity: loading ? 0 : 1 }}
        >
          Login with Spotify
        </div>
        <div />

        <div className="absolute w-full h-full inset-0 flex items-center justify-center">
          <Loader opacity={loading ? 1 : 0} />
        </div>
      </button>
    </BasePage>
  );
};
