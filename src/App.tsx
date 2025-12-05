import { useContext, useEffect, useState } from "react";
import { AuthContext } from "./context/AuthContext";
import { loginWithSpotify } from "./lib/auth";
import api from "./lib/api";
import { Player } from "./Components/Player";

function App() {
  const authContext = useContext(AuthContext)!;

  const [userData, setUserData] = useState<{
    display_name: string;
    email: string;
    image: string;
  } | null>(null);

  useEffect(() => {
    const fetchUserData = async () => {
      if (authContext.isAuthenticated) {
        api.get("/me").then((response) => {
          const data = response.data;
          setUserData({
            display_name: data.display_name,
            email: data.email,
            image: data.images[0]?.url || "",
          });
        });
      }
    };
    fetchUserData();
  }, [authContext.isAuthenticated]);

  return authContext.isAuthenticated ? (
    <>
      <div className="flex flex-col items-center justify-center min-h-screen w-full">
        <h1>Logged in</h1>

        {userData && (
          <div className="flex flex-col items-center mb-4">
            {userData.image && (
              <img
                src={userData.image}
                alt={userData.display_name}
                className="w-16 h-16 rounded-full mb-2"
              />
            )}
            <h2 className="text-xl font-bold">{userData.display_name}</h2>
            <p className="text-gray-600">{userData.email}</p>
          </div>
        )}

        <Player token={authContext.accessToken} />

        <button
          className="bg-white/50 px-5 py-2 rounded-2xl"
          onClick={() => {
            authContext.logout();
          }}
        >
          Logout
        </button>
      </div>
    </>
  ) : (
    <>
      <div className="flex flex-col items-center justify-center min-h-screen w-full">
        <button
          className="bg-white/50 px-5 py-2 rounded-2xl"
          onClick={async () => {
            loginWithSpotify();
          }}
        >
          Auth
        </button>
      </div>
    </>
  );
}

export default App;
