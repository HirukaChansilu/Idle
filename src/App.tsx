import useAuth from "./hooks/useAuth";

import { Player } from "./Components/Player";
import { Landing } from "./Components/Landing";
import { NoAccess } from "./Components/NoAccess";
import { Loader } from "./Components/Loader";

function App() {
  const { userData, isAuthenticated } = useAuth();

  return isAuthenticated ? (
    userData ? (
      userData.product !== "free" ? (
        <Player />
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
