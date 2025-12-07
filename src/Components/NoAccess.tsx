import useAuth from "../hooks/useAuth";

import { BasePage } from "./BasePage";

export const NoAccess = () => {
  const { logout, userData } = useAuth();

  return (
    <BasePage>
      <div className="bg-black/10 rounded-2xl px-5 py-3 flex flex-col items-center gap-2">
        <div className="font-medium">Your Account</div>

        <hr className="w-full border-white/10" />

        <div className="flex items-center gap-4 h-12">
          {userData && userData.image && (
            <img
              src={userData.image}
              alt={userData.display_name}
              className="w-12 h-12 rounded-full"
            />
          )}

          <div className="h-fit text-center">
            <div className="font-medium leading-none">
              {userData?.display_name}
            </div>
            <div className="font-thin opacity-60 text-sm">
              {userData?.email}
            </div>
          </div>
        </div>
      </div>

      <div className="text-center flex flex-col gap-0.5 sm:gap-2">
        <h1 className="font-cabinet-grotesk font-bold text-2xl sm:text-3xl md:text-5xl">
          You Need Spotify Premium
        </h1>
        <p className="text-sm opacity-80 leading-none">
          This app requires a Spotify Premium <br />
          account to function.
        </p>
      </div>

      <div className="h-26 flex flex-col justify-start">
        <button
          className="relative px-10 py-3 bg-[#121212]/60 rounded-full flex items-center gap-5 md:gap-8 cursor-pointer transition duration-500 hover:bg-[#121212]"
          onClick={() => logout()}
        >
          <div className="font-medium transition-opacity">Logout</div>
        </button>
      </div>
    </BasePage>
  );
};
