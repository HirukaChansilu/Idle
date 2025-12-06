import { useEffect } from "react";
import { logEvent } from "firebase/analytics";

import { loginWithSpotify } from "../lib/auth";
import { analytics } from "../lib/firebase";

import spotifyWhiteLogo from "../assets/Spotify_Primary_Logo_RGB_White.png";

export const Landing = () => {
  useEffect(() => {
    logEvent(analytics, "screen_view", {
      firebase_screen: "Landing",
      firebase_screen_class: "Landing",
    });
  }, []);

  return (
    <div className="relative w-full min-h-screen flex flex-col items-center justify-center gap-10">
      <div className="text-center">
        <h1 className="font-cabinet-grotesk font-bold text-8xl md:text-9xl leading-[0.8]">
          Idle
        </h1>
        <p className="md:text-lg opacity-80">
          Aesthetic idle music player for Spotify
        </p>
      </div>

      <button
        className="px-5 md:px-6 py-4 bg-[#121212]/60 rounded-full flex items-center gap-5 md:gap-8 cursor-pointer transition duration-500 hover:bg-[#121212]"
        onClick={() => {
          loginWithSpotify();
        }}
      >
        <img
          src={spotifyWhiteLogo}
          alt="Spotify Logo"
          className="w-6 md:w-8 h-auto"
        />
        <div className="font-medium">Login with Spotify</div>
        <div />
      </button>

      <div className="absolute bottom-0 left-0 right-0 w-full flex justify-between px-6 py-4 md:px-8 md:py-5 font-medium text-xs md:text-sm">
        <div className="opacity-60">2025 | Hiruka Chansilu</div>
        <a
          className="opacity-60 hover:opacity-80 transition-opacity"
          href="https://github.com/HirukaChansilu/Idle"
        >
          Github
        </a>
      </div>
    </div>
  );
};
