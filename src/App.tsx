import useAuth from "./hooks/useAuth";

import { Player } from "./Components/Player";
import { Landing } from "./Components/Landing";
import { NoAccess } from "./Components/NoAccess";
import { Loader } from "./Components/Loader";

function App() {
  const { userData, isAuthenticated, logout } = useAuth();

  return isAuthenticated ? (
    userData ? (
      userData.product !== "free" ? (
        <>
          <div className="flex flex-col items-center justify-center min-h-screen w-full">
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

            <Player />

            <button
              className="bg-white/50 px-5 py-2 rounded-2xl"
              onClick={() => {
                logout();
              }}
            >
              Logout
            </button>
          </div>
        </>
      ) : (
        <NoAccess />
      )
    ) : (
      <div className="flex items-center justify-center w-full min-h-screen">
        <Loader />
      </div>
    )
  ) : (
    <>
      <Landing />
    </>
  );
}

export default App;
