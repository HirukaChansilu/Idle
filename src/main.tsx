import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import { BrowserRouter, Route, Routes } from "react-router";
import "./index.css";
import App from "./App.tsx";
import Root from "./Pages/Root.tsx";
import Auth from "./Pages/Auth.tsx";
import { PlayerProvider } from "./context/PlayerContext.tsx";
import { MeshProvider } from "./context/MeshContext.tsx";
import AuthProvider from "./context/AuthContext.tsx";

createRoot(document.getElementById("root")!).render(
  <StrictMode>
    <AuthProvider>
      <MeshProvider>
        <PlayerProvider>
          <BrowserRouter>
            <Routes>
              <Route path="/" element={<Root />}>
                <Route index element={<App />} />
                <Route path="auth" element={<Auth />} />
              </Route>
            </Routes>
          </BrowserRouter>
        </PlayerProvider>
      </MeshProvider>
    </AuthProvider>
  </StrictMode>
);
